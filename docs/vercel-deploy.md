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
| Install / Build | from `apps/v4/vercel.json` (cds to monorepo root, installs Bun, builds packages + v4) |

If Root Directory is left empty, root `vercel.json` is used instead (same commands without `cd ../..`).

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
