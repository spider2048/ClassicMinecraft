# Classic Minecraft

A reverse-engineering record of [Classic Minecraft](https://classic.minecraft.net), together with a TypeScript/Vite reconstruction that can run the recovered game.

Most of the game is [noa-engine](https://github.com/fenomas/noa). The original code around it handles game rules, world setup, textures, player models, inventory, saves, and optional multiplayer. If you want to make your own voxel game, starting with noa-engine and its examples will be more useful than using this repository.

This is not a clean source release (there are a few bugs!). There were no source maps, so original names, comments, and file layout could not be recovered. Many names are inferred from package sources, dependency graphs, runtime behavior, and strings in the bundle.

## Run the reconstruction

```bash
cd src
corepack pnpm install
corepack pnpm dev
```

Open <http://localhost:5173/?singlePlayer=1> for single player.

To build the production version:

```bash
cd src
corepack pnpm build
```

The generated site is committed in `src/dist/`. The reconstruction includes a few compatibility shims for older browser libraries and differences between noa-engine versions. If the multiplayer service cannot be reached, the launcher falls back to single player.

## Repository structure

- `src/src/`: reconstructed TypeScript game code and launcher.
- `assets/js/dist/`: webcrack output and modules renamed as their identities became clear.
- `classic-minecraft-decomp.lbdb`: LadybugDB dependency graph and decompilation progress.
- `regraph/`: Python/FastMCP tooling for the graph. See `regraph/README.md` for usage.
- `assets/graph-overview.svg`: Graphviz overview of the recovered module graph.
- `PROCEDURE.md`: chronological record of commands, evidence, decisions, and corrections.

## Regraph

Regraph is the Python/FastMCP server used to query the module dependency graph stored in `classic-minecraft-decomp.lbdb`. It tracks recovered modules, their dependencies, and their decompilation status. See [the Regraph README](regraph/README.md) for setup and MCP usage.

![Graphviz overview of the recovered module dependency graph](assets/graph-overview.svg)

## How the decompilation worked

1. The original `assets/js/app.min.js` bundle was unpacked with `webcrack`. The original bundle remains unchanged as a baseline.
2. The module dependency graph was loaded into regraph, with one node per file, so libraries and game code could be followed through their imports.
3. Modules were identified using upstream source, version strings, package metadata, exports, error messages, and call sites. Identified libraries include noa-engine, Babylon.js, core-js, simple-peer, and Howler.
4. The first-party game code was reconstructed in TypeScript and connected to the original assets through Vite. It was checked with TypeScript, production builds, and browser smoke tests.

Some uncertainty remains, particularly around exact package versions and helper names. `PROCEDURE.md` records the evidence and the remaining caveats.

## Run the original static bundle

The recovered files still need an HTTP server:

```bash
npx http-server --cors
```
