---
name: regraph
description: Use the regraph MCP graph store to recover, query, and track code paths during reverse engineering.
---

# regraph

Use this skill whenever an agent needs to create, inspect, or update a regraph graph. `regraph` is the graph and progress core of the RE workflow: it keeps code paths discoverable so users and agents do not get tangled.

Treat the Cypher dialect limitations as documented quirks, not as reasons to change the workflow. See [Cypher dialect quirks](references/workflow.md#cypher-dialect-quirks).

## Operating rules

- Use regraph MCP tools through codemode. Do not run CLI commands or ad hoc scripts against the database.
- Use the `cypher` tool for parameterized Cypher reads and writes. Use `cypher_read` when a hard read-only guarantee is wanted.
- Wrap multi-step writes in a transaction or an explicit journal with compensating rollback. Do not claim DB atomicity: the installed LadybugDB Python driver has no public begin/commit/rollback API.
- Pass every value through `params_json`. Never interpolate discovered values into a Cypher string.
- Ask the user what a node means before importing or creating a large graph. The agent chooses extraction scripts and external tools; the user decides node granularity.
- Ask the user what each node must carry before creating nodes, then record the answer. Do not assume a payload from this skill's field list. See [Node attribute checkpoint](#node-attribute-checkpoint).
- One canonical home per fact. Never store the same value in two fields (`name` and `source_attrs.file`, `source_hash` and `attrs.sha256`, a count and the list it counts). Derived values are not stored at all.
- `kind` is project-specific. `project`, `subproject`, and `artifact` are defaults, not a closed set. Ask the user for the kind names this target needs (for example `js-file`).
- `source_ref` is the logical identity and the only lookup key the agent uses. `codepath_id` is an internal primary key that cannot be updated; during a rename the schema forces a new `codepath_id`, recreated edges, and deletion of the old row. Never use `codepath_id` for lookups.
- Scripts and external tools are outside `regraph`. The agent decides whether they are disposable or kept.
- Do not add visualization tables or inside-file analysis to the graph schema.
- If a required MCP tool is unavailable, report the blocker. Do not switch to another access path.

## Node attribute checkpoint

Do not create nodes until the user has answered these. Ask once per target, then record the decision in `PROCEDURE.md`.

1. **Granularity**: what is one node for this target?
2. **Payload**: which facts must every node carry?
3. **Canonical home**: for each fact, which single field owns it: `name`, `description`, `source_ref`, `source_hash`, `note`, `attrs`, or `status_event`?
4. **Derived facts**: which values are computed from others (counts, sizes, duplicated hashes) and must therefore not be stored?
5. **Parent facts**: which values are identical for every child (language, domain, bundle) and belong on the subproject instead of repeated per node?
6. **Lookup path**: is `source_ref` the human/agent access path, and is an index wanted?
7. **Value types**: plain strings, or a typed column (`MAP`/`STRUCT`)? The engine has no `ALTER ... TYPE`, so a type change means recreating the table.

Also confirm the `kind` names for the target, and whether `source_attrs` should be empty. `source_attrs` is a JSON-string provenance escape hatch, not a general payload field; if a fact has another home, it does not belong there.

## References

Read the reference file that matches the current task:

- `references/ontology.md`: exact Node and Edge schema, field meanings, node kinds, edge kinds, source provenance rules, and Cypher query examples.
- `references/tools.md`: complete MCP tool contracts, argument shapes, return shapes, controlled values, and a full MCP-only example sequence.
- `references/workflow.md`: codemode orchestration rules, parameterized Cypher examples, mutation choices, and completion checks.

## Workflow summary

1. Ask the user to define what a node is for the target.
2. Ask the user for the node payload, canonical field per fact, and `kind` names (node attribute checkpoint).
3. Recover code paths with scripts or external tools chosen by the agent.
4. Normalize discoveries into `Node` and `Edge` records using only the agreed fields.
5. Load the graph into `regraph` through MCP tools.
6. Verify paths with `cypher_read` and `neighbors`.
7. Decompile in slices and update `decompile_status`, `description`, and `note`.
8. Append a chronological entry to `PROCEDURE.md`.
