# Regraph graph ontology

Use this skill when creating, inspecting, or querying regraph's graph data. It describes the exact schema, the meaning of each field, the node and edge kinds, and concrete query patterns.

## Scope of the graph

The graph has **two tables only**: `Node` and `Edge`.

- There are **no clusters**, **no cycle table**, and **no separate Status or Note tables**. Status and notes live on the node/edge rows themselves (`decompile_status`, `status_event`, `note`).
- Every structural relationship is an `Edge` row; every entity (project, subproject, artifact) is a `Node` row.

## Exact schema

`Node`:

```text
codepath_id STRING PRIMARY KEY
kind STRING
name STRING
description STRING
source_node_id STRING
source_ref STRING
source_attrs STRING
source_hash STRING
decompile_status STRING
status_event STRING
note STRING
rank INT64
depth INT64
attrs MAP(STRING, STRING)
```

`Edge`:

```text
FROM Node TO Node
id STRING
kind STRING
name STRING
confidence DOUBLE
source_ref STRING
source_attrs STRING
note STRING
attrs MAP(STRING, STRING)
```

Edge endpoints are structural (`FROM`/`TO`), not columns. There is no `src_id` or `dst_id` property: querying `e.src_id` fails with `Cannot find property src_id for e`. Match endpoints through the endpoint nodes instead:

```cypher
MATCH (a:Node)-[e:Edge]->(b:Node) WHERE a.source_ref = $ref RETURN b.source_ref;
```

## Fields are slots, not a prescribed payload

The field list below is the storage surface. It does **not** say what every node must carry. Before creating nodes, ask the user which facts each node carries, which single field owns each fact, which facts are derived and must not be stored, and which facts belong on the parent. `kind` is project-specific: `project`, `subproject`, and `artifact` are defaults, not a closed set.

## Field semantics

### Node

- `codepath_id` — internal primary key. The engine cannot update it; the agent does not use it for lookups and touches it only when a rename forces create/delete.
- `kind` — `project`, `subproject`, or `artifact`.
- `name` — human display name. For artifacts this is the **artifact name** (for example `Player.js` or `.text`), not the `codepath_id`.
- `description` — short summary of the process or source information recovered after decompilation. This is concise RE context, not a freeform log; use `note` for longer observations.
- `source_node_id` — `source_ref` of the originating/owning node, when one exists.
- `source_ref` — logical identity and the only lookup key the agent uses; reference to the origin, such as a repository, file, symbol, or section.
- `source_attrs` — a **JSON string** (STRING column), not a MAP and not a struct. It is a provenance escape hatch, not a general payload field. If a fact has another home (`name`, `description`, `source_ref`, `source_hash`, `attrs`), it does not belong here; an empty string is valid and often correct. See [JSON string fields](#json-string-fields).
- `source_hash` — hash/fingerprint of the underlying source content or version.
- `decompile_status` — the **current status** field. Values include `todo`, `active`, `analysed`, `done`, `blocked`, `skipped`.
- `status_event` — a **JSON string** describing the status event/transition, not a MAP.
- `note` — free-form human-readable note.
- `rank` — INT64 ordering/rank within a listing.
- `depth` — INT64 depth in the project hierarchy or dependency topology.
- `attrs` — `MAP(STRING, STRING)` for arbitrary string metadata. This is distinct from `source_attrs`, which stays a JSON-encoded STRING.

### Edge

- `id` — edge identifier.
- `kind` — relationship type: `contains`, `depends_on`, `references`, `derives_from`.
- Endpoints — the two `Node` rows bound by `FROM`/`TO`. They are structural: there are no `src_id`/`dst_id` properties to read or filter on.
- `name` — human-readable label for the relationship.
- `confidence` — DOUBLE confidence/weight for the asserted relationship.
- `source_ref`, `source_attrs`, `note`, `attrs` — same conventions as on `Node`: provenance reference, JSON-string provenance metadata, human note, and string map metadata.

## JSON string fields

`source_attrs` and `status_event` are **JSON encoded as strings**. A JSON value must be serialized into the STRING column, with quotes escaped in the literal:

```
decoded JSON:    {"domain":"js","module":"Player"}
stored STRING:   "{\"domain\":\"js\",\"module\":\"Player\"}"
```

Do not write `source_attrs` as `MAP(...)`, and do not access it as a struct (`n.source_attrs.domain` is invalid). Parse it explicitly when querying, or return and decode it in the client. Use `attrs` when you genuinely need a MAP.

JavaScript-domain `source_attrs` example:

```
{"domain":"js","module":"Player","language":"javascript","exports":["Player","PlayerController"],"bundle_offset":18432}
"{\"domain\":\"js\",\"module\":\"Player\",\"language\":\"javascript\",\"exports\":[\"Player\",\"PlayerController\"],\"bundle_offset\":18432}"
```

Windows/PE-domain `source_attrs` example:

```
{"domain":"windows","pe":{"machine":"AMD64","section":".text","rva":"0x1000","virtual_size":8192,"raw_size":8192,"characteristics":"CODE|EXECUTE|READ"}}
"{\"domain\":\"windows\",\"pe\":{\"machine\":\"AMD64\",\"section\":\".text\",\"rva\":\"0x1000\",\"virtual_size\":8192,\"raw_size\":8192,\"characteristics\":\"CODE|EXECUTE|READ\"}}"
```

`status_event` example (JSON string):

```
"{\"from\":\"todo\",\"to\":\"analysed\",\"at\":\"2026-11-30T10:42:00Z\",\"actor\":\"decompiler\"}"
```

## Node kinds and edge kinds

- **`project`** — top-level entity, one per codebase.
- **`subproject`** — a distinct part/bundle/component inside a project.
- **`artifact`** — the smallest tracked unit: a JS module, a PE/binary section, a decompiled function, and so on.

Edge conventions:

- `project -> subproject` uses `Edge(kind='contains')`.
- `subproject -> artifact` also uses `contains` (parent/ownership direction).
- Topological / code-path links between artifacts use `Edge(kind='depends_on')`, directed from the dependent to the thing depended on.
- `references` — weaker or non-call-site association (e.g. a mention of a symbol or file).
- `derives_from` — provenance link from a derived artifact back to the artifact/section it was produced from.

## Concrete node examples

All scalar values below are strings unless shown as numbers; `attrs` is a MAP, and `source_attrs` and `status_event` show the escaped JSON string exactly as stored.

### Project node

```text
codepath_id      = "proj:classic-minecraft"
kind             = "project"
name             = "Classic Minecraft"
description      = "Top-level classic Minecraft RE project"
source_node_id   = ""
source_ref       = "repo:classic_minecraft"
source_attrs     = "{\"domain\":\"repo\",\"language\":\"javascript\",\"branch\":\"main\"}"
source_hash      = "d449eb4"
decompile_status = "done"
status_event     = "{\"from\":\"active\",\"to\":\"done\",\"at\":\"2026-11-30T09:15:00Z\"}"
note             = "Top-level project"
rank             = 0
depth            = 0
attrs            = {"project_type": "game"}
```

### Subproject node

```text
codepath_id      = "sub:classic-minecraft:app"
kind             = "subproject"
name             = "app (bundled renderer)"
description      = "Webpack bundle containing renderer and game modules"
source_node_id   = "proj:classic-minecraft"
source_ref       = "app.js"
source_attrs     = "{\"domain\":\"js\",\"bundle\":\"webpack\",\"format\":\"iife\"}"
source_hash      = "sha256:9f2c1ab4"
decompile_status = "active"
status_event     = "{\"from\":\"todo\",\"to\":\"active\",\"at\":\"2026-11-30T10:00:00Z\"}"
note             = "Decompiled bundle; modules pending"
rank             = 10
depth            = 1
attrs            = {"module_system": "commonjs"}
```

### Artifact node — JavaScript module

```text
codepath_id      = "art:classic-minecraft:app:js:src/player/Player.js"
kind             = "artifact"
name             = "Player.js"
description      = "Player controller recovered from the webpack bundle"
source_node_id   = "sub:classic-minecraft:app"
source_ref       = "app.js:src/player/Player.js"
source_attrs     = "{\"domain\":\"js\",\"module\":\"Player\",\"language\":\"javascript\",\"exports\":[\"Player\",\"PlayerController\"],\"bundle_offset\":18432}"
source_hash      = "sha256:4b8e77c1"
decompile_status = "analysed"
status_event     = "{\"from\":\"active\",\"to\":\"analysed\",\"at\":\"2026-11-30T10:42:00Z\",\"actor\":\"decompiler\"}"
note             = "Exports recovered; callers not yet traced"
rank             = 120
depth            = 2
attrs            = {"exports": "Player,PlayerController"}
```

### Artifact node — PE/binary section

```text
codepath_id      = "bin:classic-minecraft:pe:.text"
kind             = "artifact"
name             = ".text"
description      = "Executable code section awaiting decompilation notes"
source_node_id   = "sub:classic-minecraft:native"
source_ref       = "minecraft.exe:.text"
source_attrs     = "{\"domain\":\"windows\",\"pe\":{\"machine\":\"AMD64\",\"section\":\".text\",\"rva\":\"0x1000\",\"virtual_size\":8192,\"raw_size\":8192,\"characteristics\":\"CODE|EXECUTE|READ\"}}"
source_hash      = "sha256:7d10aa52"
decompile_status = "todo"
status_event     = "{\"from\":\"todo\",\"to\":\"todo\",\"at\":\"2026-11-30T08:00:00Z\",\"actor\":\"importer\"}"
note             = "Executable code section awaiting analysis"
rank             = 200
depth            = 2
attrs            = {"architecture": "x86-64"}
```

### Edge examples

```text
id="e1" src="proj:classic-minecraft"                       dst="sub:classic-minecraft:app"                kind="contains"      name="contains app"            confidence=1.0
id="e2" src="sub:classic-minecraft:app"                    dst="art:classic-minecraft:app:js:src/player/Player.js" kind="contains" name="contains Player.js"     confidence=1.0
id="e3" src="art:classic-minecraft:app:js:src/player/Player.js" dst="art:classic-minecraft:app:js:src/render/Renderer.js" kind="depends_on" name="imports Renderer" confidence=0.95
id="e4" src="art:classic-minecraft:app:js:src/player/Player.js" dst="art:classic-minecraft:app:js:src/util/Vec3.js" kind="references" name="mentions Vec3" confidence=0.6
```

## Cypher query examples

These use LadybugDB Cypher against the `Node` and `Edge` tables.

### List nodes by `decompile_status`

```cypher
MATCH (n:Node)
WHERE n.decompile_status = 'analysed'
RETURN n.source_ref, n.kind, n.name, n.rank, n.depth, n.status_event
ORDER BY n.rank, n.source_ref;
```

Status overview:

```cypher
MATCH (n:Node)
RETURN n.decompile_status AS status, count(*) AS node_count
ORDER BY status;
```

### Traverse `depends_on` paths from an artifact

Direct dependencies:

```cypher
MATCH (a:Node)-[e:Edge]->(dep:Node)
WHERE a.source_ref = 'src/player/Player.js'
  AND e.kind = 'depends_on'
RETURN dep.source_ref AS dependency, dep.name AS name,
       e.confidence AS confidence, e.name AS edge_name
ORDER BY confidence DESC;
```

For multi-hop discovery, call the `neighbors` tool repeatedly with `kind='depends_on'` and alternate directions. That avoids depending on variable-length pattern syntax.

### Read `source_attrs`

`source_attrs` is a JSON STRING, not a MAP. Return it raw and decode it in the client. Do not dereference it like a struct or MAP.

```cypher
MATCH (n:Node)
WHERE n.kind = 'artifact'
RETURN n.source_ref,
       n.source_attrs AS raw_source_attrs_json,
       n.status_event AS raw_status_event_json;
```

Then decode in the client with `JSON.parse(row.raw_source_attrs_json)` or `json.loads(row["raw_source_attrs_json"])`. See [Cypher dialect quirks](workflow.md#cypher-dialect-quirks) before filtering on `attrs` or JSON-looking strings.

## Out of scope

This skill covers only the graph ontology and its query conventions. **Visualization** (rendering, layout, graph UI, drawing tools) and **inside-file analysis** (parsing, decompiling, or instruction-level analysis of file contents) are out of scope. They are separate concerns; do not add visualization-only tables or embed per-instruction data into this schema.
