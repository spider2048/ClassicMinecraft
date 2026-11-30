import asyncio

from fastmcp import Client

from regraph.graph import GraphDB
from regraph.mcp_server import (
    ServerConfig,
    create_server,
    add_edge,
    add_node,
    cypher,
    cypher_read,
    get_node,
    graph_stats,
    init_graph,
    list_nodes,
    mcp,
    neighbors,
    set_decompile_status,
    set_description,
    set_note,
)
from regraph.models import EdgeInput, NodeInput


def test_mcp_exposes_the_expected_tools():
    tools = asyncio.run(mcp.list_tools())
    assert {tool.name for tool in tools} == {
        "init_graph",
        "add_node",
        "add_edge",
        "get_node",
        "list_nodes",
        "neighbors",
        "set_decompile_status",
        "set_description",
        "set_note",
        "cypher",
        "cypher_read",
        "graph_stats",
    }


def test_lifespan_dependency_injection_end_to_end():
    server = create_server(ServerConfig(in_memory=True))

    async def call_stats():
        async with Client(server) as client:
            return await client.call_tool("graph_stats", {})

    result = asyncio.run(call_stats())
    assert result.is_error is False


def test_injected_graph_is_not_exposed_to_clients():
    tools = asyncio.run(mcp.list_tools())
    for tool in tools:
        assert "graph" not in tool.parameters.get("properties", {})


def test_mcp_tool_workflow(tmp_path):
    graph = GraphDB(str(tmp_path / "graph.lbdb"))
    graph.initialize()

    assert init_graph(graph)["initialized"] is True

    add_node(
        graph,
        NodeInput(
            codepath_id="project:demo",
            kind="project",
            name="Demo",
            source_attrs={"domain": "demo"},
        ),
    )
    add_node(
        graph,
        NodeInput(
            codepath_id="artifact:one",
            kind="artifact",
            name="One",
            source_node_id="project:demo",
        ),
    )
    add_node(graph, NodeInput(codepath_id="artifact:two", kind="artifact", name="Two"))

    add_edge(
        graph,
        EdgeInput(
            id="e1",
            src_id="project:demo",
            dst_id="artifact:one",
            kind="contains",
        ),
    )
    add_edge(
        graph,
        EdgeInput(
            id="e2",
            src_id="artifact:one",
            dst_id="artifact:two",
            kind="depends_on",
            confidence=0.8,
        ),
    )

    assert get_node(graph, "artifact:one")["name"] == "One"
    assert [
        node["codepath_id"]
        for node in neighbors(graph, "artifact:one", kind="depends_on")
    ] == ["artifact:two"]
    assert len(list_nodes(graph, kind="artifact")) == 2

    updated = set_decompile_status(graph, "artifact:one", "done", reason="checked")
    assert updated["decompile_status"] == "done"
    assert set_note(graph, "artifact:one", "annotated")["note"] == "annotated"

    rows = cypher_read(
        graph,
        "MATCH (n:Node) WHERE n.decompile_status = $status RETURN n.codepath_id AS id",
        params_json='{"status": "done"}',
    )
    assert rows["rows"] == [{"id": "artifact:one"}]
    assert graph_stats(graph)["edge_count"] == 2

    described = set_description(
        graph, "artifact:one", "Loader stub recovered from import graph"
    )
    assert described["description"] == "Loader stub recovered from import graph"

    written = cypher(
        graph,
        "MATCH (n:Node {codepath_id: $id}) SET n.note = $note RETURN n.codepath_id AS id",
        params_json='{"id":"artifact:two","note":"written via cypher"}',
    )
    assert written["rows"] == [{"id": "artifact:two"}]
    assert get_node(graph, "artifact:two")["note"] == "written via cypher"
