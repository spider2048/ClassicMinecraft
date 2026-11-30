# 🟫 Classic Minecraft 🧱

[![status: reverse engineered](https://img.shields.io/badge/status-reverse--engineered-green)](#read-this-first)
[![engine: noa-engine](https://img.shields.io/badge/engine-noa--engine-7c3aed)](https://github.com/fenomas/noa)
[![stack: TypeScript + Vite](https://img.shields.io/badge/stack-TypeScript%20%2B%20Vite-3178c6)](#reconstructed-vite-game)
[![value: reference only](https://img.shields.io/badge/value-reference%20only-yellow)](#read-this-first)

> Sp1d3R

A reverse-engineering record of classic Minecraft, plus a TypeScript/Vite reconstruction that can boot the recovered game.

Original game: [Classic Minecraft](https://classic.minecraft.net)

## 🧭 TL;DR

This game is mostly [noa-engine](https://github.com/fenomas/noa). The proprietary layer is a fairly thin set of game rules, world setup, textures, Steve models, inventory/HUD, save-game handling, and optional WebRTC multiplayer.

If you want to build your own classic Minecraft-like game, go to the noa-engine repository and build from its examples. That is the useful path.

For most people, this repository has little value beyond the historical reverse-engineering record.

## ⚠️ Read this first

- This is **not** a clean source release.
- It does **not** contain original identifiers, comments, or original file layout.
- Many names are inferred from dependency graphs, runtime behavior, upstream package sources, and string evidence.
- Treat it as a map of how the shipped bundle was put together, not as a recommended codebase.

## 🧩 What is here

| Path | What it is |
| --- | --- |
| `assets/js/dist/` | Webcrack output and evidence-based renamed modules from the original bundle. |
| `classic-minecraft-decomp.lbdb` | LadybugDB graph of the module dependency trail. See `regraph/README.md`. |
| `assets/graph-overview.svg` | Graphviz SVG overview of the whole recovered module graph. |
| `regraph/` | Python/FastMCP graph tooling used to query and maintain the decomp trail. |
| `.pi/skills/regraph/` | Agent-facing instructions for safe graph access. |
| `src/src/core/` | Reconstructed TypeScript game slice. |
| `src/src/bootstrap.ts` | Port of the original launcher and mode selection. |
| `src/dist/` | Committed Vite production bundle. |
| `PROCEDURE.md` | Chronological evidence log with commands, decisions, and corrections. |

## 🛠️ How the decompilation was done

1. 🧾 The original `assets/js/app.min.js` bundle was unpacked with webcrack into `assets/js/dist/`. The original files are kept as the baseline. There were no source maps, so formatting recovery could not recover original names, comments, or file layout.
2. 🕸️ A regraph MCP knowledge graph tracked one node per module, with `source_ref` as the logical identity. Dependency edges were used to walk each library closure instead of guessing from filenames. The graph database is `classic-minecraft-decomp.lbdb`; see `regraph/README.md` for how to run and query it.
3. 🔎 Modules were renamed library by library when upstream identity could be supported by evidence: exact or near-exact upstream source, embedded version strings, package metadata, export shapes, distinctive error strings, and call sites. Examples include core-js, elliptic, des, browserify crypto helpers, gl-matrix vec3, box-intersect, noa-engine, Babylon.js, simple-peer, and Howler.
4. 🧠 The first-party game slice was reconstructed as TypeScript in `src/src/core/`. Names there are behavioral: `game.ts`, `peer-session.ts`, `host-lobby.ts`, `steve.ts`, `remote-player.ts`, and the UI modules.
5. 🚀 The Vite project wires the reconstructed code to the original assets and adds compatibility shims for old browser libraries and small noa-engine API differences. It is validated with `tsc --noEmit`, `pnpm build`, and browser smoke tests.

Uncertainty remains. Some versions are ranges rather than exact pins, some helper identities are descriptive rather than proven upstream package names, and the runtime still depends on browser-era globals and compatibility patches. See `PROCEDURE.md` for the chronological evidence trail.

## 🚀 Reconstructed Vite game

The reconstructed TypeScript port lives in `src/`. It uses the original game assets copied to `src/public/assets/` and starts through `src/src/bootstrap.ts`.

```bash
cd src
corepack pnpm install
corepack pnpm dev
```

Open <http://localhost:5173/>.

For single player, use:

```text
http://localhost:5173/?singlePlayer=1
```

To produce the production bundle:

```bash
cd src
corepack pnpm build
```

The generated bundle is committed under `src/dist/` so the built game can be served directly. `src/dist/index.html` references the hashed JavaScript bundle in `src/dist/assets/`.

### 🩹 Compatibility notes

- The old browser libraries need `global`, `process`, and `Buffer` shims; these live in `src/src/polyfills/`.
- `aabb-3d` is pinned to `0.1.0` with a `setPosition` compatibility patch because noa-engine expects the newer API.
- `pnpm-workspace.yaml` sets `blockExoticSubdeps: false` to keep the locked exotic dependencies resolvable.
- If `/game/multiplayer-enabled` cannot be reached, the launcher falls back to single player.

## 🗺️ Graph visual

A Graphviz overview of the recovered module graph is available at [`assets/graph-overview.svg`](assets/graph-overview.svg). It includes all 593 nodes and 2239 edges, with node color showing decompile status and edge style separating `contains` from `depends_on`.

## 📦 Original static bundle

The original webcrack output and renamed reverse-engineering modules are in `assets/js/dist/`. The original game still needs an HTTP server:

```bash
git clone https://github.com/spider2048/ClassicMinecraft.git
cd ClassicMinecraft
npx http-server --cors
```

## ✅ Honest conclusion

The reconstruction is useful for understanding the shipped game and for recovering the first-party slice. It is not a better way to build a voxel game. Use noa-engine directly for that.
