# Deploy glass-ui registry to Vercel

Branch to deploy: **`main-glass-ui`**

Custom domain: **`registry.glass-ui.codeparth.dev`**

## Vercel project settings

| Setting | Value |
| --- | --- |
| Git branch | `main-glass-ui` |
| Framework | Next.js |
| Root Directory | **`apps/v4`** (recommended; matches Turbo detection) |
| Node | 22.x (match `.nvmrc`) |
| Install / Build | from `apps/v4/vercel.json` (cds to monorepo root, installs Bun, runs `pnpm --filter=v4 build`) |

If Root Directory is left empty, root `vercel.json` is used instead (same commands without `cd ../..`).

`v4`’s `build` already runs `registry:build` (which builds workspace packages) then `next build`. Do **not** prepend a separate `build:packages` — that doubles package compile memory before Next runs.

### Memory-safe build notes (8 GB Vercel default)

The registry app is large enough that a default `next build` can OOM (SIGKILL → missing `.next/routes-manifest.json`). In-repo mitigations:

- `NODE_OPTIONS=--max-old-space-size=6144` in `vercel.json` buildCommand
- `experimental.webpackMemoryOptimizations` + `cpus: 1` on Vercel
- Webpack filesystem cache disabled when `VERCEL=1`
- ESLint skipped during `next build`

Optional dashboard env (not required if using `vercel.json`):

```bash
NODE_OPTIONS=--max-old-space-size=6144
```

## Environment variables (Production + Preview)

Required:

```bash
NEXT_PUBLIC_APP_URL=https://registry.glass-ui.codeparth.dev
```

Optional:

```bash
NEXT_PUBLIC_V0_URL=https://v0.dev
```

Do **not** set a trailing slash on `NEXT_PUBLIC_APP_URL`.

## After deploy

1. Attach domain `registry.glass-ui.codeparth.dev` in Vercel → Domains.
2. Confirm JSON is public, e.g.  
   `https://registry.glass-ui.codeparth.dev/r/styles/base-vega/button.json`
3. Point consumer `components.json` registries at:  
   `https://registry.glass-ui.codeparth.dev/r/styles/{style}/{name}.json`

## Consumer theme reminder

Installed glass components still need `--glass-*` CSS vars from `docs/glass-ui-consumer-theme.md` until init auto-injects them.
