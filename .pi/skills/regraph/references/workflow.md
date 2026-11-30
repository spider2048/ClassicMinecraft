# regraph agent workflow

Use this skill whenever an agent needs to inspect or change a regraph graph.

## Hard rule

Use **Cypher and codemode only**, properly, for all graph work.

That means:

- Call regraph MCP tools through `codemode` when batching or chaining calls.
- Use `cypher` for graph reads and writes.
- Use `cypher_read` only when a hard read-only guarantee is wanted.
- Use dedicated tools such as `add_node`, `add_edge`, `set_decompile_status`, `set_description`, and `set_note` when you want validation and embedded event handling.
- Do not edit `.lbdb` files directly.
- Do not run ad hoc scripts against the database.
- Do not hand-edit files under `regraph/` during normal graph work.
- Do not bypass the MCP tools by importing `GraphDB` directly.
- The server creates one `GraphDB` in its FastMCP lifespan and injects it into tools with `Depends(...)`. Do not try to pass a `graph` argument; clients never see it.

If a required MCP tool is unavailable, report the blocker. Do not look for another access path.

## Tool names

Use these canonical MCP tool names through codemode:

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

If the host prefixes tool names, use the exposed name that ends with the canonical name. Do not guess names outside this set.

## Parameterize every Cypher query

Always pass values through `params_json`, never by string interpolation.

Good:

```json
{
  "name": "cypher",
  "arguments": {
    "query": "MATCH (n:Node {source_ref: $ref}) SET n.description = $description RETURN n.source_ref AS ref",
    "params_json": "{\"ref\":\"assets/js/dist/7.js\",\"description\":\"Loader stub recovered from import graph\"}"
  }
}
```

Bad:

```text
MATCH (n:Node {source_ref: 'assets/js/dist/7.js'}) SET n.description = '...'
```

Parameterization prevents Cypher injection and keeps values with quotes or backslashes safe.

## Cypher dialect quirks

These are engine/dialect facts, not workflow failures. Document them here and work around them in codemode scripts.

- `source_ref` is the logical identity and the only lookup key the agent uses. `codepath_id` is an internal primary key; it cannot be updated and is touched only when a rename forces create/delete. Built-in tools keyed by `codepath_id` are schema-level APIs, so resolve `source_ref` first with `cypher_read` when one of those tools is needed.
- A `cypher` write without `RETURN` may not persist. Include `RETURN`, then verify with a separate `cypher_read`.
- A MAP passed as a Cypher parameter can arrive as STRUCT. For node `attrs`, pass parallel key/value lists and build the map in Cypher with `map($ak, $av)`.
- `n.attrs['key']` and `n.attrs.key` are not usable for filtering. `element_at(n.attrs,'key')` and `map_extract(n.attrs,'key')` return a one-element list, and indexing that list raises `index out of range` when the map is NULL. Filter by list equality instead, for example `WHERE element_at(n.attrs,'role') = ['bundle-rebuild']`.
- `CONTAINS` is not usable as an operator here. Use the functions `contains(n.source_attrs, '...')` and `starts_with(n.source_attrs, '...')`.
- A parameter named `$desc` is rejected because `DESC` is a keyword. Use `$descr` or another name.
- `Edge` has no `src_id` or `dst_id` columns. Match endpoints through the endpoint nodes: `MATCH (a:Node)-[e:Edge]->(b:Node) WHERE a.source_ref = $ref RETURN b.source_ref`.
- When remapping numeric module names in scripts, use digit-boundary regexes such as `(?<![0-9A-Za-z])20\.js(?![0-9])`; a plain `.replace('0.js', ...)` corrupts `20.js`.
- Multi-step graph writes must be transactional or journaled. The installed LadybugDB Python driver (`ladybug.Connection`) exposes no public `begin`, `commit`, or `rollback` method, so do not claim DB atomicity. Preflight all old and new `source_ref` values, write a journal of planned node/edge create and delete operations, apply the batch in one codemode script, verify the result with `cypher_read`, and compensate from the journal if a step fails. Never issue create/delete calls as unrelated reckless writes.

## Use codemode for tool orchestration

Batch independent calls with `Promise.allSettled`:

```js
const [stats, nodes] = await Promise.allSettled([
  tools.graph_stats({}),
  tools.list_nodes({ kind: "artifact", limit: 50 })
]);
return { stats, nodes };
```

Chain dependent calls in order:

```js
const init = await tools.init_graph({});
const node = await tools.add_node({
  codepath_id: "project:demo",
  kind: "project",
  name: "Demo",
  description: "Target under investigation"
});
return { init, node };
```

These examples use canonical tool names. If the host exposes a prefixed name, substitute that exact name while keeping the same argument object.

## Choose the right mutation path

Use a dedicated tool when the operation has built-in semantics:

- `set_decompile_status`: updates `decompile_status` and embeds a JSON `status_event`.
- `set_description`: updates the short `description` field.
- `set_note`: updates the freeform `note` field.
- `add_node` and `add_edge`: upsert with validation.

Use `cypher` when the query shape is custom. Include `RETURN` when you need evidence of the change, then verify with `cypher_read`.

## Node attribute checkpoint

Before creating or importing nodes, get the user's answers. Do not infer a payload from the field list.

1. What is one node for this target?
2. Which facts must each node carry?
3. For each fact, which single field owns it (`name`, `description`, `source_ref`, `source_hash`, `note`, `attrs`, `status_event`)?
4. Which facts are derived and must not be stored?
5. Which facts are identical for every child and belong on the parent?
6. Is `source_ref` the lookup path, and is an index wanted?
7. Plain strings, or typed columns (`MAP`/`STRUCT`)? There is no `ALTER ... TYPE`, so a type change means recreating the table.
8. What are the `kind` names for this target (for example `js-file`), and should `source_attrs` stay empty?

Record the answers in `PROCEDURE.md` before bulk import.

## Field discipline

- Ask the user which facts a node carries before creating nodes. The field list is a storage surface, not a payload spec.
- One canonical home per fact. The same value in two fields is a defect: `name` and `source_attrs.file`, `source_hash` and `attrs.sha256`, a stored count and the list it counts.
- Derived values are not stored.
- Facts identical for every child (language, domain, bundle) belong on the parent.
- `source_attrs` is a provenance escape hatch and may be the empty string.
- `kind` is project-specific; ask for the target's kind names.
- `source_ref` is logical identity and the only lookup key; `codepath_id` is an internal primary key that cannot be updated and is not a lookup key.
- `description`: short recovered meaning. `note`: longer observation. `decompile_status`: current state, not an event log. `status_event`: JSON string written by `set_decompile_status`.

## Query patterns

Direct dependencies:

```cypher
MATCH (a:Node)-[e:Edge]->(dep:Node)
WHERE a.source_ref = $ref AND e.kind = 'depends_on'
RETURN dep.source_ref AS ref, dep.description AS description
ORDER BY ref;
```

Write through Cypher:

```cypher
MATCH (n:Node {source_ref: $ref})
SET n.description = $description
RETURN n.source_ref AS ref, n.description AS description;
```

For multi-hop discovery, call `neighbors` repeatedly with `kind: "depends_on"` and alternate directions. Do not rely on untested variable-length Cypher features.

## Completion checklist

Before reporting done:

- [ ] The user answered the node attribute checkpoint questions.
- [ ] No fact is stored in two fields, and no derived value is stored.
- [ ] All graph changes went through regraph MCP tools.
- [ ] All Cypher values were passed through `params_json`.
- [ ] Independent calls were batched with codemode where practical.
- [ ] Writes were wrapped in a transaction or an explicit journal with compensating rollback.
- [ ] Writes were verified with a read query.
- [ ] `source_attrs` and `status_event` remain JSON strings.
- [ ] `description`, `note`, and `decompile_status` were used for their distinct purposes.
