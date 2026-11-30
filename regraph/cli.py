"""Command-line interface for regraph."""

from __future__ import annotations

import argparse
import json
import os
from typing import Any

from .graph import GraphDB
from .models import EdgeInput, NodeInput


def _print(value: Any) -> None:
    print(json.dumps(value, indent=2, sort_keys=True))


def _db(args: argparse.Namespace) -> GraphDB:
    db = GraphDB(args.db, in_memory=args.in_memory)
    db.initialize()
    return db


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(prog="regraph")
    parser.add_argument("--db", default=os.environ.get("REGRAPH_DB", "regraph.lbdb"))
    parser.add_argument("--in-memory", action="store_true")
    sub = parser.add_subparsers(dest="command", required=True)

    sub.add_parser("init", help="Create or open the graph and ensure schema exists")
    sub.add_parser("stats", help="Show graph counts")

    add_node = sub.add_parser("add-node", help="Create or update a node")
    add_node.add_argument("--json", required=True, help="NodeInput as JSON")

    add_edge = sub.add_parser("add-edge", help="Create or update an edge")
    add_edge.add_argument("--json", required=True, help="EdgeInput as JSON")

    get_node = sub.add_parser("get-node", help="Read one node")
    get_node.add_argument("codepath_id")

    list_nodes = sub.add_parser("list-nodes", help="List nodes")
    list_nodes.add_argument("--kind")
    list_nodes.add_argument("--decompile-status")
    list_nodes.add_argument("--name")
    list_nodes.add_argument("--limit", type=int, default=100)

    neighbors = sub.add_parser("neighbors", help="List adjacent nodes")
    neighbors.add_argument("codepath_id")
    neighbors.add_argument("--kind")
    neighbors.add_argument("--direction", choices=["out", "in", "both"], default="out")
    neighbors.add_argument("--limit", type=int, default=100)

    set_status = sub.add_parser("set-status", help="Set decompile_status")
    set_status.add_argument("codepath_id")
    set_status.add_argument("decompile_status")
    set_status.add_argument("--reason")
    set_status.add_argument("--actor")

    set_description = sub.add_parser("set-description", help="Set a node description")
    set_description.add_argument("codepath_id")
    set_description.add_argument("description")

    set_note = sub.add_parser("set-note", help="Set a node note")
    set_note.add_argument("codepath_id")
    set_note.add_argument("note")

    cypher_cmd = sub.add_parser("cypher", help="Run a read/write Cypher query")
    cypher_cmd.add_argument("cypher")
    cypher_cmd.add_argument("--params-json", default=None)
    cypher_cmd.add_argument("--limit", type=int, default=200)

    query = sub.add_parser("query", help="Run a read-only Cypher query")
    query.add_argument("cypher")
    query.add_argument("--params-json", default=None)
    query.add_argument("--limit", type=int, default=200)

    return parser


def main() -> None:
    args = build_parser().parse_args()
    db = _db(args)

    if args.command == "init":
        _print(db.initialize())
    elif args.command == "stats":
        _print(db.stats())
    elif args.command == "add-node":
        payload = NodeInput.model_validate_json(args.json)
        _print(db.add_node(**payload.model_dump()))
    elif args.command == "add-edge":
        payload = EdgeInput.model_validate_json(args.json)
        _print(db.add_edge(**payload.model_dump()))
    elif args.command == "get-node":
        _print(db.get_node(args.codepath_id))
    elif args.command == "list-nodes":
        _print(
            db.list_nodes(
                kind=args.kind,
                decompile_status=args.decompile_status,
                name=args.name,
                limit=args.limit,
            )
        )
    elif args.command == "neighbors":
        _print(
            db.neighbors(
                args.codepath_id,
                kind=args.kind,
                direction=args.direction,
                limit=args.limit,
            )
        )
    elif args.command == "set-status":
        _print(
            db.set_decompile_status(
                args.codepath_id, args.decompile_status, args.reason, args.actor
            )
        )
    elif args.command == "set-description":
        _print(db.set_description(args.codepath_id, args.description))
    elif args.command == "set-note":
        _print(db.set_note(args.codepath_id, args.note))
    elif args.command == "cypher":
        parameters = json.loads(args.params_json) if args.params_json else None
        _print(db.cypher(args.cypher, parameters=parameters, limit=args.limit))
    elif args.command == "query":
        parameters = json.loads(args.params_json) if args.params_json else None
        _print(db.cypher_read(args.cypher, parameters=parameters, limit=args.limit))


if __name__ == "__main__":
    main()
