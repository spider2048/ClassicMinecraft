"""FastMCP server exposing the regraph graph store."""

from __future__ import annotations

import argparse
import json
import os
from contextlib import asynccontextmanager
from dataclasses import dataclass
from typing import Annotated, Any

from fastmcp import Context, FastMCP
from fastmcp.dependencies import CurrentContext, Depends
from pydantic import Field

from .graph import GraphDB
from .models import EdgeInput, NodeInput


@dataclass(frozen=True)
class ServerConfig:
    db_path: str = "regraph.lbdb"
    in_memory: bool = False
    transport: str = "stdio"
    host: str = "127.0.0.1"
    port: int = 8000
    show_banner: bool = False


def make_lifespan(config: ServerConfig):
    @asynccontextmanager
    async def regraph_lifespan(server: FastMCP):
        graph = GraphDB(config.db_path, in_memory=config.in_memory)
        graph.initialize()
        try:
            yield {"graph": graph, "config": config}
        finally:
            # LadybugDB releases the embedded handle when the object is gone.
            del graph

    return regraph_lifespan


def get_graph(ctx: Context = CurrentContext()) -> GraphDB:
    """Inject the graph created by the server lifespan."""
    return ctx.lifespan_context["graph"]


Graph = Annotated[GraphDB, Depends(get_graph)]


def init_graph(
    graph: Graph,
    db_path: str | None = None,
    in_memory: bool | None = None,
) -> dict[str, Any]:
    """Ensure the active lifespan-owned graph schema exists."""
    if db_path is not None and db_path != graph.path:
        raise ValueError(
            f"startup db is {graph.path!r}; use --db to select a different database"
        )
    if in_memory is not None and in_memory != graph.in_memory:
        raise ValueError(
            f"startup in_memory is {graph.in_memory!r}; use --in-memory at startup"
        )
    return graph.initialize()


def add_node(graph: Graph, node: NodeInput) -> dict[str, Any]:
    """Create or update one project, subproject, or artifact node."""
    return graph.add_node(**node.model_dump())


def add_edge(graph: Graph, edge: EdgeInput) -> dict[str, Any]:
    """Create or update one directed edge between two existing nodes."""
    return graph.add_edge(**edge.model_dump())


def get_node(graph: Graph, codepath_id: str) -> dict[str, Any] | None:
    """Read one node by its stable codepath id."""
    try:
        return graph.get_node(codepath_id)
    except KeyError:
        return None


def list_nodes(
    graph: Graph,
    kind: str | None = None,
    decompile_status: str | None = None,
    name: str | None = None,
    limit: Annotated[int, Field(ge=1, le=1000)] = 100,
) -> list[dict[str, Any]]:
    """List nodes with optional kind, decompile status, and name filters."""
    return graph.list_nodes(
        kind=kind, decompile_status=decompile_status, name=name, limit=limit
    )


def neighbors(
    graph: Graph,
    codepath_id: str,
    kind: str | None = None,
    direction: str = "out",
    limit: Annotated[int, Field(ge=1, le=1000)] = 100,
) -> list[dict[str, Any]]:
    """Return adjacent nodes through Edge rows, filtered by direction and edge kind."""
    return graph.neighbors(codepath_id, kind=kind, direction=direction, limit=limit)


def set_decompile_status(
    graph: Graph,
    codepath_id: str,
    decompile_status: str,
    reason: str | None = None,
    actor: str | None = None,
) -> dict[str, Any]:
    """Set a node's decompile_status and embed a JSON status_event on the node."""
    return graph.set_decompile_status(codepath_id, decompile_status, reason, actor)


def set_description(
    graph: Graph,
    codepath_id: str,
    description: str,
) -> dict[str, Any]:
    """Set the short process/source description embedded on a node."""
    return graph.set_description(codepath_id, description)


def set_note(
    graph: Graph,
    codepath_id: str,
    note: str,
) -> dict[str, Any]:
    """Set or replace the note embedded on a node."""
    return graph.set_note(codepath_id, note)


def cypher(
    graph: Graph,
    query: str,
    params_json: str | None = None,
    limit: Annotated[int, Field(ge=1, le=5000)] = 200,
) -> dict[str, Any]:
    """Run a Cypher query. Reads and writes are both allowed; pass values via params_json."""
    parameters = json.loads(params_json) if params_json else None
    return graph.cypher(query, parameters=parameters, limit=limit)


def cypher_read(
    graph: Graph,
    query: str,
    params_json: str | None = None,
    limit: Annotated[int, Field(ge=1, le=5000)] = 200,
) -> dict[str, Any]:
    """Run a read-only Cypher query. Write and DDL statements are rejected."""
    parameters = json.loads(params_json) if params_json else None
    return graph.cypher_read(query, parameters=parameters, limit=limit)


def graph_stats(graph: Graph) -> dict[str, Any]:
    """Return node and edge counts grouped by kind and decompile status."""
    return graph.stats()


_TOOLS = (
    init_graph,
    add_node,
    add_edge,
    get_node,
    list_nodes,
    neighbors,
    set_decompile_status,
    set_description,
    set_note,
    cypher,
    cypher_read,
    graph_stats,
)


def create_server(config: ServerConfig) -> FastMCP:
    server = FastMCP("regraph", lifespan=make_lifespan(config))
    for tool in _TOOLS:
        server.add_tool(tool)
    return server


mcp = create_server(ServerConfig())


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        prog="regraph-mcp",
        description="Start the regraph MCP server over stdio or HTTP.",
    )
    parser.add_argument(
        "--db",
        default=os.environ.get("REGRAPH_DB", "regraph.lbdb"),
        help="Graph database path. Ignored when --in-memory is set.",
    )
    parser.add_argument(
        "--in-memory",
        action="store_true",
        help="Use an in-memory graph instead of a database file.",
    )
    parser.add_argument(
        "--transport",
        choices=["stdio", "http", "sse", "streamable-http"],
        default="stdio",
        help="MCP transport. Default: stdio.",
    )
    parser.add_argument("--host", default="127.0.0.1", help="HTTP host.")
    parser.add_argument("--port", type=int, default=8000, help="HTTP port.")
    parser.add_argument(
        "--show-banner",
        action=argparse.BooleanOptionalAction,
        default=False,
        help="Show the FastMCP startup banner.",
    )
    return parser


def main(argv: list[str] | None = None) -> None:
    args = build_parser().parse_args(argv)
    config = ServerConfig(
        db_path=args.db,
        in_memory=args.in_memory,
        transport=args.transport,
        host=args.host,
        port=args.port,
        show_banner=args.show_banner,
    )
    server = create_server(config)
    if config.transport == "stdio":
        server.run(transport="stdio", show_banner=config.show_banner)
    else:
        server.run(
            transport=config.transport,
            host=config.host,
            port=config.port,
            show_banner=config.show_banner,
        )


if __name__ == "__main__":
    main()
