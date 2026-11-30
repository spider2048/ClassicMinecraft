# Classic Minecraft

> Sp1d3R

This is an attempt to reverse engineer classic Minecraft.

Original game: [Classic Minecraft](https://classic.minecraft.net)

## Reconstructed Vite game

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

Compatibility notes:

- The old browser libraries need `global`, `process`, and `Buffer` shims; these live in `src/src/polyfills/`.
- `aabb-3d` is pinned to `0.1.0` with a `setPosition` compatibility patch because noa-engine expects the newer API.
- `pnpm-workspace.yaml` sets `blockExoticSubdeps: false` to keep the locked exotic dependencies resolvable.
- If `/game/multiplayer-enabled` cannot be reached, the launcher falls back to single player.

## Original static bundle

The original webcrack output and renamed reverse-engineering modules are in `assets/js/dist/`. The original game still needs an HTTP server:

```bash
git clone https://github.com/spider2048/ClassicMinecraft.git
cd ClassicMinecraft
npx http-server --cors
```
