# 🕸️ regraph

[![MCP server](https://img.shields.io/badge/interface-FastMCP-7c3aed)](#start-the-mcp-server)
[![database](https://img.shields.io/badge/database-LadybugDB-0ea5e9)](#layout)
[![status](https://img.shields.io/badge/graph-decompilation%20trail-green)](#use-it-from-an-agent)

`regraph` is the graph store used during the Classic Minecraft decompilation. It is a small Python package that exposes a LadybugDB graph through a FastMCP server. The graph records one node per webpack module, the project/subproject hierarchy, dependency edges, recovered descriptions, hashes, ranks, and decompilation status.

The shipped database in this repository root is `classic-minecraft-decomp.lbdb`. It was renamed from the older `classic_minecraft` file. If you already have an MCP server running against the old path, restart it with the new path.

## Layout

- `mcp_server.py`: FastMCP server, lifespan-managed graph handle, and `--db` / `--transport` CLI flags.
- `graph.py`: LadybugDB storage and Cypher helpers.
- `models.py`: node and edge input models.
- `schema.py`: table definitions.
- `cli.py`: direct CLI helpers. Prefer the MCP server for agent work.
- `tests/`: unit tests for the store and MCP server.
- `plans/TOOLING_IMPROVEMENTS.md`: design notes and deferred improvements.
- `.pi/skills/regraph/`: agent-facing skill documentation for MCP usage.

## Start the MCP server

The server needs Python with `fastmcp`, `pydantic`, and the LadybugDB Python driver available. This workspace previously used the conda environment `python312`. No environment changes are made by this repository.

From the repository root:

```bash
python -m regraph.mcp_server \
  --db classic-minecraft-decomp.lbdb \
  --transport http \
  --host 127.0.0.1 \
  --port 8080
```

The HTTP server stays alive until you stop it. If you started it in the foreground, press `Ctrl+C`. If you started it in the background, find your own PID and terminate only that process:

```bash
ps -eo pid,args | grep '[r]egraph.mcp_server'
kill <PID>
```

For stdio transport instead:

```bash
python -m regraph.mcp_server --db classic-minecraft-decomp.lbdb --transport stdio
```

`python -m regraph.mcp_server --help` shows all flags.

The project MCP client configuration is `.pi/mcp.json`:

```json
{
  "mcpServers": {
    "regraph": {
      "url": "http://127.0.0.1:8080/mcp"
    }
  }
}
```

## 🤖 Use it from an agent

Agents should use the regraph MCP tools through codemode, not direct database scripts. The canonical tools are:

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

Read `.pi/skills/regraph/SKILL.md` first. It points to:

- `references/ontology.md` for the node and edge schema.
- `references/tools.md` for exact tool contracts.
- `references/workflow.md` for codemode patterns, journaling, and Cypher dialect quirks.

Important workflow rules:

- `source_ref` is the logical identity and the only lookup key agents use. `codepath_id` is an internal primary key.
- Pass every Cypher value through `params_json`; never interpolate discovered values into query text.
- Include `RETURN` on writes and read back the result. Some writes otherwise appear to succeed without persisting.
- Wrap multi-step writes in a journal with compensating rollback. The installed LadybugDB Python driver has no public begin/commit/rollback API, so do not claim DB atomicity.
- Use digit-boundary regular expressions when remapping numeric module names; plain string replacement can turn `20.js` into a rewritten `0.js` match.
- `attrs` arrives as a STRUCT if passed as a JSON object. Use parallel key/value arrays and `map($keys, $values)` when writing maps through Cypher.
- Clear or deliberately rewrite edge provenance fields after bulk renames. The graph currently leaves edge `source_ref` and `source_attrs` empty because older line-suffix values were unreliable.

## Typical read

```js
const r = await tools.mcp__regraph__cypher_read({
  query: "MATCH (n:Node) WHERE n.source_ref = $ref RETURN n.name AS name, n.description AS description",
  params_json: JSON.stringify({ ref: "assets/js/dist/game.ts" })
});
```

## Typical parameterized write

```js
const r = await tools.mcp__regraph__cypher({
  query: "MATCH (n:Node) WHERE n.source_ref = $ref SET n.description = $description RETURN n.source_ref AS ref",
  params_json: JSON.stringify({ ref: "assets/js/dist/game.ts", description: "Main game class" })
});
```

## ✅ Validate

In an environment with the dependencies installed:

```bash
python -m pytest regraph/tests -q
python -m regraph.mcp_server --help
```

The current graph should report 593 nodes and 2239 edges, including 592 `contains` and 1647 `depends_on` edges. The graph is an evidence trail for the decompilation, not a clean source model.
