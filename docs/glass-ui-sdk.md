# Glass UI — UI SDK base status

Branch of record: **`main-glass-ui`**.

## Verdict

**Component glass for UI SDK is complete.** Frosted material comes from shared `cn-*` style maps plus Base-synced inline classes. Full Chromium showcase capture for UI SDK is still **pending**; shipping UI SDK in the first public release is still a **product decision**.

## Inventory

| Surface | Base UI | UI SDK | Notes |
| --- | --- | --- | --- |
| `ui/` components | 64 | 62 | UI SDK **n/a**: `direction`, `sonner`. UI SDK **has** `toast` (Radix/Aria do not). |
| Examples | ~69 | 8 | `button`, `dialog`, `dropdown-menu`, `select`, `tabs`, `tooltip`, `glass-material`, `toast` |
| Blocks | 30 | 2 | `preview`, `preview-02` only (upstream shape) |

Checklist: `docs/glass-ui-migration-checklist.md` (UI SDK column).

## How glass is applied

1. **Shared style maps** — `apps/v4/registry/styles/style-*.css`  
   Most controls (button, card, dialog, menus, …) inherit glass via `cn-*` the same as Base/Radix/Aria.
2. **UI SDK–specific map extras** — glassified across styles:  
   `cn-command-item-ui-sdk`, `cn-command-shortcut-ui-sdk`, `cn-tabs-trigger-ui-sdk`, `cn-button-group-orientation-*-ui-sdk` (Lyra omits orientation helpers for all bases).
3. **Inline TSX glass** (synced from Base) —  
   `attachment`, `calendar`, `field`, `message`, `message-scroller`, `resizable`, `scroll-area`, `sidebar`, `table`, `tabs`, `toast`, `tooltip`.  
   `separator` uses `cn-separator` (style-map), not inline solids.
4. **Preview** — `apps/v4/app/(view)/preview/[base]/[name]/page.tsx` mounts UI SDK `Toaster` when `base.name === "ui-sdk"`.

## Consumer requirements

From `docs/glass-ui-consumer-theme.md` and `apps/v4/registry/bases.ts`:

1. First line of global CSS: `@layer ui-sdk;` (before `@import "tailwindcss"`).
2. Install `@ui-sdk/react` and `@ui-sdk/core`.
3. Install `--glass-*` tokens (see consumer theme doc).
4. Registry style example: `ui-sdk-vega` (or another `ui-sdk-*` style).

Preview / install path once the registry is hosted:

```text
https://registry.glass-ui.codeparth.dev/r/styles/ui-sdk-vega/{name}.json
```

## Verification

| Check | Status |
| --- | --- |
| Checklist UI SDK `[x]` for §§1–6 | Done |
| Preview toaster for UI SDK | Done |
| `glass-material-example` + `toast-example` | Done |
| Chromium captures under `examples/component-showcase/_ui-sdk/` | **Pending** — `GLASS_REGISTRY_BASE=ui-sdk node scripts/capture-glass-screenshots.mjs` |
| Publish in first release | **TBD** |

## Related docs

- `docs/glass-ui-migration-checklist.md` — per-component UI SDK column  
- `docs/glass-ui-remaining-work.md` — open verification / docs gaps  
- `docs/glass-ui-gate5-release.md` — release inclusion note  
- `docs/glass-ui-consumer-theme.md` — `@layer ui-sdk` + tokens  
- `apps/v4/registry/bases/README.md` — base layout  
