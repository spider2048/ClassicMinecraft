# regraph tools

Use these MCP tools to build and query the regraph graph. The graph models projects, subprojects, artifacts, and their relationships.

## Scope boundaries

- Use MCP tools only. Do not run CLI commands, shell commands, or ad hoc scripts.
- Visualization is deferred. These tools create and query graph data; they do not render diagrams or UI views.
- Inside-file analysis is not part of these tools. Do not use them to parse function bodies or decompile code. Results from other tools can be recorded as descriptions, notes, statuses, and attributes.
- If the MCP tools are unavailable, report the blocker. Do not switch to another access path.
- `source_ref` is the logical identity and the only lookup key the agent uses. The tools below that take `codepath_id` are schema-level APIs; resolve `source_ref` with `cypher_read` first when you need one of those ids. Never treat `codepath_id` as the node identity.
- Wrap multi-step graph writes in a transaction or an explicit journal with compensating rollback. Do not claim DB atomicity: the installed LadybugDB Python driver has no public begin/commit/rollback API. See [Cypher dialect quirks](workflow.md#cypher-dialect-quirks).

## Tool availability

The canonical MCP tool names are:

- `init_graph`
- `add_node`
- `add_edge`
- `get_node`
- `list_nodes`
- `neighbors`
- `set_decompile_status`
- `set_description`
- `set_note`
- `cypher`
- `cypher_read`
- `graph_stats`

If the host prefixes tool names, use the exposed names with the same canonical suffixes.

## Controlled values

`kind` for nodes:

- `project`
- `subproject`
- `artifact`

These are **defaults, not a closed set**. `kind` is stored as a free string, and `NodeInput.kind` accepts any string, so a target may use its own kinds (for example `js-file`). Ask the user which kinds the target needs before creating nodes.

`kind` for edges:

- `contains`
- `depends_on`
- `references`
- `derives_from`

`decompile_status`:

- `todo`
- `active`
- `analysed`
- `done`
- `blocked`
- `skipped`

`direction` for `neighbors`:

- `out`
- `in`
- `both`

## Tool contracts

### `init_graph`

Ensures the `Node` and `Edge` schema exists on the active graph. The database is selected by FastMCP server lifespan configuration, not by this tool. Do not delete existing data.

Prefer no arguments:

```json
{}
```

Optional `db_path` and `in_memory` arguments only validate that the caller expects the active lifespan graph. If they disagree with the startup configuration, the tool returns an error.

Returns:

```json
{"path": "./regraph.lbdb", "in_memory": false, "initialized": true}
```

Call this after startup if you want an explicit schema check.

### `add_node`

Creates or updates one node keyed by `codepath_id`.

Argument object fields:

```json
{
  "codepath_id": "project:core",
  "kind": "project",
  "name": "core",
  "description": "Top-level project under investigation",
  "source_node_id": "src/core",
  "source_ref": "repo/core/",
  "source_attrs": "{\"path\":\"core\"}",
  "source_hash": "sha256:...",
  "decompile_status": "todo",
  "status_event": "{\"from\":null,\"to\":\"todo\",\"actor\":\"agent\"}",
  "note": "Top-level project",
  "rank": 0,
  "depth": 0,
  "attrs": {"language": "c"}
}
```

Required: `codepath_id`.  
Defaults: `kind="artifact"`, `decompile_status="todo"`.  
`source_attrs` and `status_event` are JSON strings. `attrs` is a string-to-string map.  
Returns the full node object.

### `add_edge`

Creates or updates one directed edge between two existing nodes keyed by `codepath_id`.

Argument object fields:

```json
{
  "id": "e1",
  "src_id": "project:core",
  "dst_id": "subproject:core:audio",
  "kind": "contains",
  "name": "contains",
  "confidence": 1.0,
  "source_ref": "repo/core/CMakeLists.txt",
  "source_attrs": "{\"line\":12}",
  "note": "Project contains the audio subproject",
  "attrs": {}
}
```

Required: `id`, `src_id`, `dst_id`, `kind`.  
`confidence` is between `0.0` and `1.0`. Both endpoint nodes must already exist.  
Returns the full edge object.

### `get_node`

Reads one node by `codepath_id`.

Arguments:

```json
{"codepath_id": "artifact:core:audio:sound"}
```

Returns the full node object, or `null` if missing.

### `list_nodes`

Lists nodes with optional filters.

Arguments:

```json
{
  "kind": "artifact",
  "decompile_status": "todo",
  "name": "sound",
  "limit": 100
}
```

All fields are optional. `limit` is between `1` and `1000`.  
Returns a list of node objects.

### `neighbors`

Returns nodes adjacent to one node through `Edge` rows.

Arguments:

```json
{
  "codepath_id": "subproject:core:audio",
  "kind": "contains",
  "direction": "out",
  "limit": 100
}
```

Only `codepath_id` is required. `limit` is between `1` and `1000`.  
Returns a list of node objects.

### `set_decompile_status`

Sets `decompile_status` and embeds a JSON `status_event` on the node.

Arguments:

```json
{
  "codepath_id": "artifact:core:audio:sound",
  "decompile_status": "done",
  "reason": "verified",
  "actor": "agent"
}
```

`reason` and `actor` are optional. Returns the updated node.

### `set_description`

Sets the short process/source `description` recovered after decompilation.

Arguments:

```json
{
  "codepath_id": "artifact:core:audio:sound",
  "description": "Sound loader recovered from the import graph"
}
```

Returns the updated node.

### `set_note`

Sets or replaces the freeform `note` on a node.

Arguments:

```json
{
  "codepath_id": "artifact:core:audio:sound",
  "note": "Needs caller trace"
}
```

Returns the updated node.

### `cypher`

Runs a Cypher query. Reads and writes are both allowed.

Arguments:

```json
{
  "query": "MATCH (n:Node {source_ref: $ref}) SET n.description = $description RETURN n.source_ref AS ref, n.description AS description",
  "params_json": "{\"ref\":\"assets/js/core/audio/sound.js\",\"description\":\"Loader stub\"}",
  "limit": 200
}
```

`params_json` is optional but strongly recommended for every value. Never interpolate user or discovered values into the query string. `limit` is between `1` and `5000`.  
Returns:

```json
{"rows": [{"ref": "assets/js/core/audio/sound.js", "description": "Loader stub"}], "row_count": 1}
```

### `cypher_read`

Runs a read-only Cypher query. Write and DDL queries are rejected. Arguments and return shape match `cypher`.

Use `cypher_read` when a hard read-only guarantee is wanted.

### `graph_stats`

Takes no arguments. Returns node and edge counts grouped by kind and status:

```json
{
  "node_count": 2,
  "edge_count": 1,
  "nodes_by_kind": {"project": 1, "artifact": 1},
  "nodes_by_decompile_status": {"todo": 2},
  "edges_by_kind": {"depends_on": 1}
}
```

## Example MCP tool-call sequence

Build a small graph, mark an artifact done, describe it, write through Cypher, and read back:

```json
[
  {"name": "init_graph", "arguments": {}},
  {"name": "add_node", "arguments": {"codepath_id": "project:core", "kind": "project", "name": "core", "decompile_status": "todo", "depth": 0}},
  {"name": "add_node", "arguments": {"codepath_id": "subproject:core:audio", "kind": "subproject", "name": "audio", "decompile_status": "todo", "depth": 1}},
  {"name": "add_node", "arguments": {"codepath_id": "artifact:core:audio:sound", "kind": "artifact", "name": "sound", "decompile_status": "todo", "depth": 2}},
  {"name": "add_edge", "arguments": {"id": "e1", "src_id": "project:core", "dst_id": "subproject:core:audio", "kind": "contains", "confidence": 1.0}},
  {"name": "add_edge", "arguments": {"id": "e2", "src_id": "subproject:core:audio", "dst_id": "artifact:core:audio:sound", "kind": "contains", "confidence": 1.0}},
  {"name": "set_decompile_status", "arguments": {"codepath_id": "artifact:core:audio:sound", "decompile_status": "done", "reason": "verified"}},
  {"name": "set_description", "arguments": {"codepath_id": "artifact:core:audio:sound", "description": "Sound loader recovered from the import graph"}},
  {"name": "neighbors", "arguments": {"codepath_id": "subproject:core:audio", "kind": "contains", "direction": "out"}},
  {"name": "cypher", "arguments": {"query": "MATCH (n:Node {source_ref: $ref}) SET n.note = $note RETURN n.source_ref AS ref", "params_json": "{\"ref\":\"assets/js/core/audio/sound.js\",\"note\":\"reviewed\"}"}},
  {"name": "cypher_read", "arguments": {"query": "MATCH (n:Node) WHERE n.decompile_status = $status RETURN n.source_ref AS ref", "params_json": "{\"status\":\"done\"}"}},
  {"name": "graph_stats", "arguments": {}}
]
```
