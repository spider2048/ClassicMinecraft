# regraph tooling improvements

Status: draft for user review. Do not implement until this plan is approved.

Created: 2026-11-30T16:56:41+05:30

## 1. Goal

Make regraph the low-token, high-assurance control surface for reverse-engineering refactors. The SCC rename task exposed four repeated costs:

1. Whole-graph data was pulled into the agent context to compute structure.
2. Every node operation keyed on `codepath_id`, while the project decision is that `source_ref` is the lookup path.
3. A file rename required a long, hand-written multi-step graph mutation sequence.
4. Cypher result and dialect quirks were rediscovered through trial and error.

This plan adds server-side graph algorithms, first-class `source_ref` selectors, atomic rename primitives driven by a reviewable map file, batch mutations, and a better Cypher result contract.

## 2. Non-goals

- No source-code editing inside regraph. Disk renames and import-specifier patching stay in external scripts or agents.
- No visualization schema or layout data.
- No inside-file AST or identifier storage in the graph.
- No change to the current node payload scheme, `kind` values, or status vocabulary without a separate decision.
- No direct database access outside the MCP tools.

## 3. Evidence from the current workflow

- The SCC analysis fetched 1,647 `depends_on` edges and 591 node rows through `cypher_read`. The edge JSON was 312,050 characters and exceeded `codemode.store()`'s limit, forcing in-context Tarjan.
- Tarjan in codemode found six SCCs with sizes `13, 8, 3, 3, 3, 2`. The condensation had 565 nodes, 1,565 edges, was acyclic, and had only two inter-SCC links: `S1 -> S4` and `S1 -> S5`.
- `element_at(attrs, key)` returns a one-element list, so comparison must be `= ['module']`, not `= 'module'`.
- This LadybugDB dialect rejected `GROUP BY`, rejected a parameter named `$desc`, has no `src_id` or `dst_id` edge columns, and does not support the expected `CONTAINS` operator form.
- JSON object parameters arrive as STRUCTs and cannot be assigned directly to `MAP(STRING, STRING)`. Current writes use parallel key/value lists plus `map($keys, $values)`.
- `cypher` currently returns `{rows, row_count}` where `row_count` is the truncated returned count, not the matched count. The caller cannot tell that truncation happened.
- The rename protocol had to be restated in two long subagent prompts. A reviewable map file plus a planner would replace most of that text.

## 4. Design principles

- Additive APIs first. Keep existing tools working while new aliases and tools are introduced.
- One canonical home per fact. The rename map owns rename intent and evidence; the graph owns current state.
- Query by `source_ref`. Accept `codepath_id` for compatibility, but never require agents to translate refs manually.
- Compute structure server-side. Agents receive compact summaries, not raw edge dumps.
- Dry-run before mutation. Every bulk graph change has a plan artifact that can be reviewed.
- Deterministic outputs. Sort refs and ids lexically unless the caller requests another order.
- Typed inputs and outputs. Every new tool gets a Pydantic input model and a documented output shape.
- Consistent errors. Use one error envelope for not found, conflict, validation failure, and partial batch failure.

## 5. Common error envelope

Use this shape for new tools and eventually for aliases:

```json
{
  "error": {
    "code": "REF_NOT_FOUND | REF_CONFLICT | VALIDATION_FAILED | PARTIAL_FAILURE | UNSUPPORTED",
    "message": "short human-readable explanation",
    "details": {
      "source_ref": "assets/js/dist/219.js",
      "index": 3
    }
  }
}
```

Existing tools may keep their current behavior until a compatibility pass.

## 6. Proposed tool contracts

### 6.1 Cypher contract improvements

Files: `regraph/graph.py`, `regraph/mcp_server.py`, `regraph/models.py`, tests.

Current problem: `cypher(query, params_json, limit)` returns full row dictionaries and silently truncates.

New optional arguments, all additive:

```text
cypher(
  query: str,
  params_json: str | None = None,
  params: dict[str, Any] | None = None,
  limit: int = 200,
  format: "objects" | "arrays" = "objects",
  flatten_lists: bool = false
) -> {
  rows: list[object] | list[list[Any]],
  returned_count: int,
  matched_count: int,
  truncated: bool
}
```

Rules:

- `params` and `params_json` are mutually exclusive. `params_json` remains for compatibility.
- `matched_count` is the row count before `limit`.
- `truncated` is `matched_count > returned_count`.
- `format="arrays"` returns column values without field names. This is for large read queries where the caller already knows the projection.
- `flatten_lists` unwraps one-element lists returned by map access functions, so `['module']` becomes `'module'`. Empty lists become `None`. Multi-element lists remain unchanged.
- `cypher_read` inherits the same output contract.

Optional follow-up: improve `_strip_comments` so the write-token check ignores string literals, preventing false rejections when a literal contains a token such as `set`.

### 6.2 `source_ref` as a first-class selector

Files: `regraph/models.py`, `regraph/graph.py`, `regraph/mcp_server.py`, tests.

Introduce a selector model:

```python
class NodeSelector(BaseModel):
    codepath_id: str | None = None
    source_ref: str | None = None
    # validator: exactly one must be set
```

Apply it to:

```text
get_node(selector)
neighbors(selector, kind?, direction?, limit?)
set_decompile_status(selector, status, reason?, actor?)
set_description(selector, description)
set_note(selector, note)
```

For edges:

```text
add_edge(
  id,
  kind,
  src_id? | src_ref?,
  dst_id? | dst_ref?,
  ...
)
```

Rules:

- Exactly one of `codepath_id` or `source_ref` is required for node selectors.
- Exactly one of `src_id` or `src_ref`, and one of `dst_id` or `dst_ref`, is required for edges.
- Resolution is parameterized Cypher: `MATCH (n:Node {source_ref: $ref})`.
- If the engine supports an index on STRING columns, add an index on `Node.source_ref`. Verify support before promising it. If not, keep the tool contract and document that lookup is a scan.
- Keep old positional signatures as compatibility wrappers where practical.

### 6.3 Server-side graph algorithms

Files: `regraph/graph.py`, `regraph/mcp_server.py`, tests.

Implement algorithms in Python over a minimal Cypher-fetched adjacency list. Do not depend on advanced Cypher features that this dialect may not support.

```text
find_leaves(
  kind?: str,
  edge_kind: str = "depends_on",
  direction: "out" | "in" = "out",
  refs?: list[str],
  include_nodes: bool = false
) -> {
  count: int,
  refs: list[str],
  nodes?: list[dict],
  truncated: bool
}
```

```text
strong_components(
  kind?: str,
  edge_kind: str = "depends_on",
  min_size: int = 2,
  include_members: bool = true
) -> {
  component_count: int,
  sizes: list[int],
  components: [
    {
      id: "scc:0",
      size: int,
      refs: list[str],
      internal_edge_count: int,
      self_loop: bool
    }
  ]
}
```

```text
condensation(
  edge_kind: str = "depends_on",
  component_ids?: list[str],
  include_topo_order: bool = true
) -> {
  node_count: int,
  edge_count: int,
  is_dag: bool,
  topo_order?: list[str],
  inter_component_edges: [{"from": str, "to": str, "count": int}]
}
```

```text
component_boundary(
  component_id: str,
  edge_kind: str = "depends_on"
) -> {
  in_edges: [{"src_ref": str, "dst_ref": str, "count": int}],
  out_edges: [{"src_ref": str, "dst_ref": str, "count": int}],
  external_refs: list[str],
  internal_edge_count: int
}
```

Determinism rules:

- Component ids are assigned after sorting members by `source_ref`.
- `sizes` are sorted descending.
- Neighbor lists are sorted by ref, then by count descending.
- `min_size=1` includes singleton self-loops, not ordinary isolated nodes.

Acceptance baseline for the current graph:

```text
find_leaves: 139 refs
strong_components: sizes 13, 8, 3, 3, 3, 2
condensation: 565 nodes, 1565 edges, is_dag true
inter_component_edges: S1 -> S4 (1), S1 -> S5 (1)
```

### 6.4 Rename map file

Files: new directory `regraph/rename_maps/` for checked-in maps. Tooling reads them; tooling does not write them.

Proposed filename pattern: `<track-or-slice>.json`, for example `regraph/rename_maps/asn1-buffer-track.json`.

Schema v1:

```json
{
  "version": 1,
  "project": "classic-minecraft",
  "owner": "asn1-buffer-track",
  "source_root": "assets/js/dist",
  "id_prefix": "art:classic-minecraft:dist:",
  "renames": [
    {
      "old_ref": "assets/js/dist/219.js",
      "new_ref": "assets/js/dist/asn1-tag-classes.js",
      "new_name": "asn1-tag-classes.js",
      "status": "analysed",
      "description": "ASN.1 tag class constants and reverse lookup table",
      "evidence": ["576.js defines tagClass", "219.js is a reverse lookup table"],
      "note": null
    }
  ]
}
```

Rules:

- `old_ref` and `new_ref` are `source_ref` strings, not `codepath_id`.
- `new_name` must equal the basename of `new_ref`.
- `status` must be in the controlled status set. If omitted, preserve the old status.
- `evidence` lives in the map file. Graph `description` carries the short recovered identity, not the full evidence list.
- `note` is optional and written only when supplied.
- `owner` is used to prevent two concurrent workers from touching the same map or same refs.
- Derived fields such as node ids, edge ids, counts, and hashes are not stored in the map.

### 6.5 Planner and atomic rename tools

Files: `regraph/graph.py`, `regraph/mcp_server.py`, `regraph/models.py`, tests.

```text
plan_rename(
  old_ref: str,
  new_ref: str,
  new_name?: str,
  status?: str,
  description?: str,
  note?: str,
  regenerate_edge_ids: bool = true
) -> {
  old_node: dict,
  new_node: dict,
  generated_node_id: str,
  edges_to_create: [dict],
  edges_to_delete: [dict],
  status_update?: dict,
  warnings: list[str]
}
```

```text
plan_rename_map(map_path: str) -> {
  valid: bool,
  warnings: list[str],
  old_ref_checks: [{"ref": str, "found": bool, "count": int}],
  new_ref_conflicts: [{"ref": str, "count": int}],
  generated_node_ids: list[str],
  edges_to_delete: list[dict],
  edges_to_create: list[dict],
  status_updates: list[dict],
  specifier_replacements: [
    {"file": str, "from": str, "to": str, "line": int | null}
  ],
  verification_plan: dict
}
```

```text
apply_rename(
  old_ref: str,
  new_ref: str,
  ...same fields as plan_rename...,
  dry_run: bool = false
) -> rename_result
```

```text
apply_rename_map(
  map_path: str,
  dry_run: bool = false,
  transactional: bool = true,
  chunk_size: int = 16
) -> {
  applied: list[dict],
  already_applied: list[dict],
  skipped: list[dict],
  errors: list[dict],
  graph_stats_before: dict,
  graph_stats_after: dict,
  verification: dict
}
```

Rename sequence, enforced inside the tool:

1. Resolve old node by `source_ref`.
2. Refuse if `new_ref` exists on a different node.
3. Create the new node with copied fields, new `codepath_id`, new `name`, new `source_ref`.
4. Recreate all incident edges by matching endpoints through `source_ref`.
5. Regenerate edge ids with a central policy function, preserving current conventions:
   - `e:dep:<newsrc>-><newdst>`
   - `e:contains:dist-><new>`
6. Delete old incident edges, then old node.
7. Apply status, description, and note from the map via the existing semantics.
8. Verify old ref absent, new ref unique, no dangling edges, and expected node/edge counts.

Idempotency rule:

- If `old_ref` is absent and `new_ref` exists with the same `source_hash` and expected `codepath_id`, report `already_applied` and do not rewrite.
- If hashes differ, fail as `REF_CONFLICT`.

Transaction rule:

- First verify whether the installed LadybugDB Python driver supports explicit transactions. If it does, wrap each chunk in one transaction.
- If it does not, implement a journal of planned operations and a compensating rollback, then document that atomicity is application-level.
- Do not claim transactional behavior until the driver check is done.

`specifier_replacements` is emitted as data for external source patching. regraph must not edit source files.

### 6.6 Batch mutation tools

Files: `regraph/graph.py`, `regraph/mcp_server.py`, tests.

```text
batch_set_status(
  refs?: list[str],
  codepath_ids?: list[str],
  status: str,
  reason?: str,
  actor?: str
) -> {"updated": list[str], "not_found": list[str], "events": list[dict]}
```

```text
batch_set_fields(
  updates: [{"ref": str, "description"?: str, "note"?: str, "status"?: str}]
) -> {"updated": list[str], "not_found": list[str], "errors": list[dict]}
```

```text
batch_upsert_nodes(rows: list[dict], preserve?: list[str]) -> summary
batch_upsert_edges(rows: list[dict], preserve?: list[str]) -> summary
```

Rules:

- All rows go through parameterized `UNWIND`.
- `attrs` maps are built from parallel key/value lists internally, as already proven necessary.
- `preserve` names fields that must not be overwritten, for example `decompile_status`, `status_event`, `description`, `note`.
- Chunk large inputs and report per-chunk success.
- Never silently swallow an error. Return it in `errors` with the row index.

### 6.7 Dialect notes and agent packaging

Files: `.pi/skills/regraph/SKILL.md` and `references/*.md`, possibly a new `regraph/dialect.py`.

Add a compact `dialect_notes()` tool or MCP resource containing:

- `element_at` and `map_extract` return one-element lists.
- `GROUP BY` is not available in the tested form.
- `DESC` is reserved, so avoid `$desc`.
- Edge endpoints are structural, not `src_id`/`dst_id` columns.
- JSON object params arrive as STRUCTs and are not assignable to `MAP(STRING, STRING)`.
- `cypher_read` uses a token blacklist, so string literals containing write tokens may need care.

Also document the preferred patterns:

- `MATCH (n:Node {source_ref: $ref})`
- `WHERE element_at(n.attrs, 'role') = ['module']`
- `map($attr_keys, $attr_values)` for attrs maps

Update the regraph skill so agents do not need to rediscover these rules.

## 7. Implementation order

### Phase 0: Freeze current behavior

- Record current `graph_stats`.
- Record current leaf and SCC baselines from section 6.3.
- Add regression tests that assert these baselines before changing APIs.

### Phase 1: Cypher result contract

- Add native `params`, `format`, `flatten_lists`, `matched_count`, and `truncated`.
- Keep `row_count` for compatibility.
- Add tests for truncation, arrays format, and list flattening.

### Phase 2: `source_ref` selectors

- Add `NodeSelector` and edge ref selectors.
- Add compatibility wrappers.
- Update skill docs.
- Add tests for exact-one validation and not-found/conflict errors.

### Phase 3: Server-side graph algorithms

- Implement `find_leaves`, `strong_components`, `condensation`, and `component_boundary`.
- Verify against the section 6.3 baseline.
- Add a test graph with known SCCs independent of the Minecraft graph.

### Phase 4: Rename maps and atomic rename

- Define and validate map schema v1.
- Implement `plan_rename` and `plan_rename_map` first, with no writes.
- Implement `apply_rename` and `apply_rename_map` after planner output is stable.
- Verify driver transaction support before claiming atomicity.
- Add idempotency and conflict tests.

### Phase 5: Batch mutations

- Implement batch status, field, node, and edge tools.
- Add preserve-field tests to ensure progress is not reset.
- Add partial-failure tests.

### Phase 6: Dialect notes and agent workflow

- Publish `dialect_notes()` or resource.
- Update skill references.
- Convert subagent prompts to reference rename map files instead of embedding mappings.

## 8. Tests

Target files: `regraph/tests/test_graph_db.py`, `regraph/tests/test_mcp_server.py`, plus new focused test modules if needed.

Minimum coverage:

1. Cypher contract
   - `truncated` true when `limit` is below matched rows.
   - `matched_count` is correct.
   - `format="arrays"` returns arrays.
   - `flatten_lists` only unwraps one-element lists.
   - `params` and `params_json` conflict is rejected.

2. Selectors
   - Lookup by `source_ref` finds the same node as lookup by `codepath_id`.
   - Both selectors or neither selector is rejected.
   - Missing ref returns the common not-found error.
   - `add_edge` accepts `src_ref` and `dst_ref`.

3. Algorithms
   - Known fixture with one SCC of size 3 and two leaves.
   - Current graph baseline: 139 leaves, SCC sizes `13, 8, 3, 3, 3, 2`, condensation 565/1565, DAG true.
   - Inter-SCC links are only `S1 -> S4` and `S1 -> S5`.
   - Deterministic ordering.

4. Rename
   - New node copies all intended fields.
   - `source_hash` is preserved.
   - All incident edges are recreated with correct ids and refs.
   - Old node and old edges are gone.
   - Status and description come from the map.
   - Conflict on existing `new_ref` is rejected.
   - `already_applied` is reported on a replay.
   - `dry_run` makes no writes.
   - Failure partway through does not leave a half-renamed node if transactions are available; otherwise rollback behavior is documented and tested.

5. Batch tools
   - `preserve` protects status and description during node reload.
   - Partial failures include row indices.
   - Large input is chunked correctly.

6. MCP surface
   - All new tools are registered.
   - Input schemas reject unknown fields.
   - Error envelope is consistent.

## 9. Verification after implementation

Run:

```bash
conda run -n python312 python -m pytest regraph/tests -q
```

Then compare live graph output against the frozen baseline:

```text
graph_stats: 593 nodes, 2239 edges
find_leaves: 139
strong_components: 13, 8, 3, 3, 3, 2
condensation: 565 nodes, 1565 edges, is_dag true
```

For a rename map, run `plan_rename_map`, save its output, run `apply_rename_map` with `dry_run=true`, compare, then apply for real.

## 10. Risks and open decisions

1. `codepath_id` currently encodes the filename. This plan preserves that choice. Moving to opaque ids is a separate migration.
2. Transaction support in the installed LadybugDB driver is unverified. Do not assume it.
3. An index on `Node.source_ref` may or may not be supported. Verify before adding it.
4. `status_event` remains a single JSON string. Turning it into an event log is a separate schema decision.
5. Rename map location is proposed as `regraph/rename_maps/`. Confirm before creating maps.
6. Evidence belongs in the map file. Graph `description` should stay short. If the user wants evidence searchable in the graph, that is a new canonical-home decision.
7. The rename worker workflow is still running at the time this plan was written. This plan does not depend on its result, but final acceptance of that workflow must be separate.

## 11. Out of scope

- Visualization.
- Source-code renaming or import patching inside regraph.
- AST-level facts in the graph.
- Changing the node attribute scheme from entry 118 of `PROCEDURE.md`.
- Automatic naming of obfuscated modules. Agents still supply evidence-backed names.
