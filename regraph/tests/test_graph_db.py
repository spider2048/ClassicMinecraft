import json

import pytest

from regraph.graph import GraphDB, NodeNotFound, WriteQueryRejected


@pytest.fixture()
def graph():
    db = GraphDB(":memory:", in_memory=True)
    db.initialize()
    return db


def test_add_node_uses_final_schema_and_defaults(graph):
    graph.add_node(
        codepath_id="minecraft/appjs",
        kind="project",
        name="Minecraft Classic JS bundle",
        source_ref="repo:classic_minecraft",
        depth=0,
    )

    node = graph.get_node("minecraft/appjs")
    assert node is not None
    assert node["codepath_id"] == "minecraft/appjs"
    assert node["kind"] == "project"
    assert node["name"] == "Minecraft Classic JS bundle"
    assert node["source_ref"] == "repo:classic_minecraft"
    assert node["decompile_status"] == "todo"
    assert node["source_attrs"] is None
    assert node["status_event"] is None
    assert node["note"] is None
    assert node["attrs"] is None


def test_source_attrs_and_status_event_are_json_strings_attrs_is_map(graph):
    graph.add_node(
        codepath_id="minecraft/appjs/dist/7",
        kind="artifact",
        name="7.js",
        source_node_id="minecraft/appjs/dist",
        source_ref="assets/js/dist/7.js",
        source_attrs={"webpack_id": 7, "role": "module"},
        source_hash="sha256:abc",
        note="first entry dependency",
        attrs={"language": "javascript", "size": "1234"},
    )

    node = graph.get_node("minecraft/appjs/dist/7")
    assert json.loads(node["source_attrs"]) == {"webpack_id": 7, "role": "module"}
    assert node["attrs"] == {"language": "javascript", "size": "1234"}
    assert node["source_hash"] == "sha256:abc"


def test_contains_and_depends_on_edges_and_neighbors(graph):
    graph.add_node(codepath_id="p", kind="project", name="Project")
    graph.add_node(codepath_id="sp", kind="subproject", name="Subproject")
    graph.add_node(codepath_id="a", kind="artifact", name="A")
    graph.add_node(codepath_id="b", kind="artifact", name="B")

    graph.add_edge(id="e1", src_id="p", dst_id="sp", kind="contains", confidence=1.0)
    graph.add_edge(id="e2", src_id="sp", dst_id="a", kind="contains", confidence=1.0)
    graph.add_edge(id="e3", src_id="a", dst_id="b", kind="depends_on", confidence=0.9)

    out = graph.neighbors("a", kind="depends_on", direction="out")
    assert [node["codepath_id"] for node in out] == ["b"]

    incoming = graph.neighbors("b", kind="depends_on", direction="in")
    assert [node["codepath_id"] for node in incoming] == ["a"]


def test_set_decompile_status_records_json_event(graph):
    graph.add_node(codepath_id="a", kind="artifact", name="A")

    updated = graph.set_decompile_status(
        "a", "done", reason="verified by import edge", actor="pi"
    )
    assert updated["decompile_status"] == "done"
    event = json.loads(updated["status_event"])
    assert event["from"] == "todo"
    assert event["to"] == "done"
    assert event["reason"] == "verified by import edge"
    assert event["actor"] == "pi"
    assert "at" in event


def test_set_note(graph):
    graph.add_node(codepath_id="a", kind="artifact", name="A")
    updated = graph.set_note("a", "looks like a wrapper")
    assert updated["note"] == "looks like a wrapper"


def test_cypher_read_rejects_writes(graph):
    with pytest.raises(WriteQueryRejected):
        graph.cypher_read("CREATE (n:Node {codepath_id: 'x'})")
    with pytest.raises(WriteQueryRejected):
        graph.cypher_read("MATCH (n:Node) DELETE n")


def test_cypher_read_returns_rows(graph):
    graph.add_node(codepath_id="a", kind="artifact", name="A")
    result = graph.cypher_read(
        "MATCH (n:Node) WHERE n.kind = $kind RETURN n.codepath_id AS id",
        parameters={"kind": "artifact"},
    )
    assert result["rows"] == [{"id": "a"}]


def test_stats_counts_nodes_and_edges(graph):
    graph.add_node(codepath_id="a", kind="artifact", name="A")
    graph.add_node(codepath_id="b", kind="artifact", name="B")
    graph.add_edge(id="e1", src_id="a", dst_id="b", kind="depends_on")

    stats = graph.stats()
    assert stats["node_count"] == 2
    assert stats["edge_count"] == 1
    assert stats["nodes_by_kind"] == {"artifact": 2}
    assert stats["edges_by_kind"] == {"depends_on": 1}


def test_get_missing_node_raises(graph):
    with pytest.raises(NodeNotFound):
        graph.get_node("missing")


def test_add_node_accepts_short_description(graph):
    graph.add_node(
        codepath_id="a",
        kind="artifact",
        name="A",
        description="Recovered loader stub that forwards into module 7",
    )
    node = graph.get_node("a")
    assert node["description"] == "Recovered loader stub that forwards into module 7"


def test_default_description_is_none(graph):
    graph.add_node(codepath_id="a", kind="artifact", name="A")
    assert graph.get_node("a")["description"] is None


def test_set_description(graph):
    graph.add_node(codepath_id="a", kind="artifact", name="A")
    updated = graph.set_description("a", "Entry wrapper around the webpack runtime")
    assert updated["description"] == "Entry wrapper around the webpack runtime"


def test_cypher_allows_writes(graph):
    result = graph.cypher(
        "CREATE (n:Node {codepath_id: $id, kind: $kind, name: $name}) RETURN n.codepath_id AS id",
        parameters={"id": "via-cypher", "kind": "artifact", "name": "Via Cypher"},
    )
    assert result["rows"] == [{"id": "via-cypher"}]
    assert graph.get_node("via-cypher")["name"] == "Via Cypher"


def test_cypher_can_update_description(graph):
    graph.add_node(codepath_id="a", kind="artifact", name="A")
    graph.cypher(
        "MATCH (n:Node {codepath_id: $id}) SET n.description = $description",
        parameters={"id": "a", "description": "Decompiled by hand"},
    )
    assert graph.get_node("a")["description"] == "Decompiled by hand"
