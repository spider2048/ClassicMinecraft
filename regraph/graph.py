"""Graph storage operations backed by LadybugDB."""

from __future__ import annotations

import json
import re
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

import ladybug as lb

from .schema import CREATE_EDGE_TABLE, CREATE_NODE_TABLE, NODE_FIELDS


class NodeNotFound(KeyError):
    """Raised when a node id does not exist."""


class WriteQueryRejected(ValueError):
    """Raised when a read-only query contains write or DDL syntax."""


_WRITE_TOKENS = {
    "ALTER",
    "CALL",
    "COPY",
    "CREATE",
    "DELETE",
    "DETACH",
    "DROP",
    "INSTALL",
    "LOAD",
    "MERGE",
    "REMOVE",
    "SET",
}


def _json_string(value: str | dict[str, Any] | list[Any] | None) -> str | None:
    if value is None:
        return None
    if isinstance(value, str):
        try:
            json.loads(value)
        except json.JSONDecodeError as exc:
            raise ValueError("expected a JSON string or object") from exc
        return value
    return json.dumps(value, sort_keys=True, separators=(",", ":"))


def _map_clause(attrs: dict[str, str] | None) -> tuple[str, dict[str, Any]]:
    if not attrs:
        return "NULL", {}
    keys = list(attrs.keys())
    values = [str(attrs[key]) for key in keys]
    return "map($attr_keys, $attr_values)", {
        "attr_keys": keys,
        "attr_values": values,
    }


def _strip_comments(query: str) -> str:
    query = re.sub(r"/\*.*?\*/", " ", query, flags=re.DOTALL)
    query = re.sub(r"//[^\n]*", " ", query)
    return query


class GraphDB:
    """A thin, agent-facing wrapper over one LadybugDB database."""

    def __init__(self, path: str = "regraph.lbdb", in_memory: bool = False) -> None:
        db_path = ":memory:" if in_memory else str(Path(path).expanduser())
        if not in_memory:
            Path(db_path).parent.mkdir(parents=True, exist_ok=True)
        self.path = db_path
        self.in_memory = in_memory
        self._db = lb.Database(db_path, read_only=False)
        self._conn = lb.Connection(self._db)

    def initialize(self) -> dict[str, Any]:
        self._conn.execute(CREATE_NODE_TABLE)
        self._conn.execute(CREATE_EDGE_TABLE)
        return {"path": self.path, "in_memory": self.in_memory, "initialized": True}

    def _execute(self, query: str, parameters: dict[str, Any] | None = None):
        return self._conn.execute(query, parameters=parameters or {})

    def _node_row(self, alias: str = "n") -> str:
        fields = ", ".join(
            f"{alias}.{field} AS {field}" for field in NODE_FIELDS
        )
        return fields

    def add_node(
        self,
        *,
        codepath_id: str,
        kind: str,
        name: str | None = None,
        description: str | None = None,
        source_node_id: str | None = None,
        source_ref: str | None = None,
        source_attrs: str | dict[str, Any] | None = None,
        source_hash: str | None = None,
        decompile_status: str = "todo",
        status_event: str | dict[str, Any] | None = None,
        note: str | None = None,
        rank: int | None = None,
        depth: int | None = None,
        attrs: dict[str, str] | None = None,
    ) -> dict[str, Any]:
        map_expr, map_params = _map_clause(attrs)
        params: dict[str, Any] = {
            "codepath_id": codepath_id,
            "kind": kind,
            "name": name or codepath_id,
            "description": description,
            "source_node_id": source_node_id,
            "source_ref": source_ref,
            "source_attrs": _json_string(source_attrs),
            "source_hash": source_hash,
            "decompile_status": decompile_status,
            "status_event": _json_string(status_event),
            "note": note,
            "rank": rank,
            "depth": depth,
            **map_params,
        }
        self._execute(
            f"""
            MERGE (n:Node {{codepath_id: $codepath_id}})
            SET n.kind = $kind,
                n.name = $name,
                n.description = $description,
                n.source_node_id = $source_node_id,
                n.source_ref = $source_ref,
                n.source_attrs = $source_attrs,
                n.source_hash = $source_hash,
                n.decompile_status = $decompile_status,
                n.status_event = $status_event,
                n.note = $note,
                n.rank = $rank,
                n.depth = $depth,
                n.attrs = {map_expr}
            """,
            params,
        )
        return self.get_node(codepath_id)

    def add_edge(
        self,
        *,
        id: str,
        src_id: str,
        dst_id: str,
        kind: str,
        name: str | None = None,
        confidence: float = 1.0,
        source_ref: str | None = None,
        source_attrs: str | dict[str, Any] | None = None,
        note: str | None = None,
        attrs: dict[str, str] | None = None,
    ) -> dict[str, Any]:
        self.get_node(src_id)
        self.get_node(dst_id)
        map_expr, map_params = _map_clause(attrs)
        params: dict[str, Any] = {
            "id": id,
            "src_id": src_id,
            "dst_id": dst_id,
            "kind": kind,
            "name": name or kind,
            "confidence": confidence,
            "source_ref": source_ref,
            "source_attrs": _json_string(source_attrs),
            "note": note,
            **map_params,
        }
        self._execute(
            f"""
            MATCH (src:Node {{codepath_id: $src_id}}), (dst:Node {{codepath_id: $dst_id}})
            MERGE (src)-[e:Edge {{id: $id}}]->(dst)
            SET e.kind = $kind,
                e.name = $name,
                e.confidence = $confidence,
                e.source_ref = $source_ref,
                e.source_attrs = $source_attrs,
                e.note = $note,
                e.attrs = {map_expr}
            """,
            params,
        )
        return {
            "id": id,
            "src_id": src_id,
            "dst_id": dst_id,
            "kind": kind,
            "name": name or kind,
            "confidence": confidence,
            "source_ref": source_ref,
            "source_attrs": _json_string(source_attrs),
            "note": note,
            "attrs": attrs or {},
        }

    def get_node(self, codepath_id: str) -> dict[str, Any]:
        result = self._execute(
            f"MATCH (n:Node {{codepath_id: $codepath_id}}) RETURN {self._node_row()}",
            {"codepath_id": codepath_id},
        )
        rows = result.rows_as_dict().get_all()
        if not rows:
            raise NodeNotFound(codepath_id)
        return rows[0]

    def list_nodes(
        self,
        kind: str | None = None,
        decompile_status: str | None = None,
        name: str | None = None,
        limit: int = 100,
    ) -> list[dict[str, Any]]:
        conditions = []
        params: dict[str, Any] = {"limit": limit}
        if kind is not None:
            conditions.append("n.kind = $kind")
            params["kind"] = kind
        if decompile_status is not None:
            conditions.append("n.decompile_status = $decompile_status")
            params["decompile_status"] = decompile_status
        if name is not None:
            conditions.append("n.name = $name")
            params["name"] = name
        where = f"WHERE {' AND '.join(conditions)}" if conditions else ""
        result = self._execute(
            f"MATCH (n:Node) {where} RETURN {self._node_row()} ORDER BY n.codepath_id LIMIT $limit",
            params,
        )
        return result.rows_as_dict().get_all()

    def neighbors(
        self,
        codepath_id: str,
        kind: str | None = None,
        direction: str = "out",
        limit: int = 100,
    ) -> list[dict[str, Any]]:
        if direction not in {"out", "in", "both"}:
            raise ValueError("direction must be out, in, or both")
        self.get_node(codepath_id)
        pattern = {
            "out": "-[e:Edge]->",
            "in": "<-[e:Edge]-",
            "both": "-[e:Edge]-",
        }[direction]
        edge_filter = "AND e.kind = $edge_kind" if kind is not None else ""
        params: dict[str, Any] = {"codepath_id": codepath_id, "limit": limit}
        if kind is not None:
            params["edge_kind"] = kind
        result = self._execute(
            f"""
            MATCH (n:Node {{codepath_id: $codepath_id}}){pattern}(m:Node)
            WHERE true {edge_filter}
            RETURN {self._node_row('m')}
            ORDER BY m.codepath_id
            LIMIT $limit
            """,
            params,
        )
        return result.rows_as_dict().get_all()

    def set_decompile_status(
        self,
        codepath_id: str,
        decompile_status: str,
        reason: str | None = None,
        actor: str | None = None,
    ) -> dict[str, Any]:
        current = self.get_node(codepath_id)
        event = {
            "from": current["decompile_status"],
            "to": decompile_status,
            "reason": reason,
            "actor": actor,
            "at": datetime.now(timezone.utc).isoformat(),
        }
        self._execute(
            """
            MATCH (n:Node {codepath_id: $codepath_id})
            SET n.decompile_status = $decompile_status,
                n.status_event = $status_event
            """,
            {
                "codepath_id": codepath_id,
                "decompile_status": decompile_status,
                "status_event": json.dumps(event, sort_keys=True, separators=(",", ":")),
            },
        )
        return self.get_node(codepath_id)

    def set_description(self, codepath_id: str, description: str) -> dict[str, Any]:
        self.get_node(codepath_id)
        self._execute(
            "MATCH (n:Node {codepath_id: $codepath_id}) SET n.description = $description",
            {"codepath_id": codepath_id, "description": description},
        )
        return self.get_node(codepath_id)

    def set_note(self, codepath_id: str, note: str) -> dict[str, Any]:
        self.get_node(codepath_id)
        self._execute(
            "MATCH (n:Node {codepath_id: $codepath_id}) SET n.note = $note",
            {"codepath_id": codepath_id, "note": note},
        )
        return self.get_node(codepath_id)

    def cypher(
        self,
        query: str,
        parameters: dict[str, Any] | None = None,
        limit: int = 200,
    ) -> dict[str, Any]:
        """Run a Cypher query. Reads and writes are both allowed."""
        result = self._execute(query, parameters)
        try:
            rows = result.rows_as_dict().get_all()[:limit]
        except (AttributeError, RuntimeError):
            rows = []
        return {"rows": rows, "row_count": len(rows)}

    def cypher_read(
        self,
        query: str,
        parameters: dict[str, Any] | None = None,
        limit: int = 200,
    ) -> dict[str, Any]:
        clean = _strip_comments(query)
        tokens = {token.upper() for token in re.findall(r"[A-Za-z]+", clean)}
        forbidden = tokens & _WRITE_TOKENS
        if forbidden:
            raise WriteQueryRejected(
                "read-only query contains forbidden token(s): "
                + ", ".join(sorted(forbidden))
            )
        return self.cypher(query, parameters=parameters, limit=limit)

    def stats(self) -> dict[str, Any]:
        node_count = self._execute(
            "MATCH (n:Node) RETURN count(n) AS count"
        ).rows_as_dict().get_all()[0]["count"]
        edge_count = self._execute(
            "MATCH ()-[e:Edge]->() RETURN count(e) AS count"
        ).rows_as_dict().get_all()[0]["count"]

        def grouped(label: str, field: str) -> dict[str, int]:
            rows = self._execute(
                f"MATCH (n:{label}) RETURN n.{field} AS key, count(n) AS count"
            ).rows_as_dict().get_all()
            return {str(row["key"]): int(row["count"]) for row in rows if row["key"]}

        return {
            "node_count": int(node_count),
            "edge_count": int(edge_count),
            "nodes_by_kind": grouped("Node", "kind"),
            "nodes_by_decompile_status": grouped("Node", "decompile_status"),
            "edges_by_kind": self._edge_kinds(),
        }

    def _edge_kinds(self) -> dict[str, int]:
        rows = self._execute(
            "MATCH ()-[e:Edge]->() RETURN e.kind AS key, count(e) AS count"
        ).rows_as_dict().get_all()
        return {str(row["key"]): int(row["count"]) for row in rows if row["key"]}
