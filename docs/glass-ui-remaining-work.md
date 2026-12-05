# Glass UI — remaining work after Gates 0–5

Status check of **documentation completeness** and **surfaces still not glass**.

## Already converted (checklist)

All inventory components under `apps/v4/registry/bases/{base,radix,aria,ui-sdk}/ui` are marked done in the checklist (with `n/a` where a base has no file). **UI SDK** status summary: `docs/glass-ui-sdk.md`.

- Shared `cn-*` style maps already frosted buttons/cards/dialogs/menus/etc.
- Inline solids in UI SDK TSX synced to Base glass (`attachment`, `calendar`, `field`, `message`, `message-scroller`, `resizable`, `scroll-area`, `sidebar`, `table`, `tabs`, `toast`, `tooltip`). `separator` is style-map only (`cn-separator`).
- UI SDK style-map extras glassified (`cn-command-item-ui-sdk`, `cn-tabs-trigger-ui-sdk`) across `style-*.css`
- Preview/block scaffolds glassified like the other bases
- Preview mounts UI SDK `Toaster` when `base === "ui-sdk"`
- Added `glass-material-example` + `toast-example` under `bases/ui-sdk/examples/`
- Showcases under `examples/component-showcase/` remain shared; **UI SDK Chromium captures still pending** (`GLASS_REGISTRY_BASE=ui-sdk` on `scripts/capture-glass-screenshots.mjs`)

UI SDK still lacks `direction` / `sonner` files (n/a). Component glass is done; treat checklist `[x]` as conversion complete, not full UI SDK visual sign-off.

Shared material lives in:

- `apps/v4/app/glass-tokens.css`
- `apps/v4/registry/styles/style-*.css`
- Internal docs: `docs/glass-ui-*.md`

## Documentation gaps (user-facing)

There is **no glass section in the public docs site** (`apps/v4/content/docs`).

| Doc area | Today | Gap |
| --- | --- | --- |
| Installation | Standard shadcn install | No glass token / style (`vega` + glass) install steps |
| Theming (`(root)/theming.mdx`) | Classic semantic tokens only | No `--glass-*` table, blur, or fallback variants |
| Dark mode | Class strategy only | No note that dark glass tint matches background |
| Component MDX | Behavior/API focused | No glass appearance notes |
| Changelog | One unrelated “glass” mention in luma changelog | No glass migration entry |
| Internal only | `docs/glass-ui-consumer-theme.md`, conversion/checklist/gates | Not linked from `/docs` nav (`meta.json`) |

**To make docs “complete” for glass consumers, add at least:**

1. `/docs` page (or theming subsection) for glass tokens + copy from `docs/glass-ui-consumer-theme.md`
2. Installation note: use glass-enabled style (e.g. `base-vega`), set `components.json` style accordingly, import glass CSS vars
3. Optional: short “Glass UI” get-started page in `(root)/meta.json`
4. Changelog entry for the conversion

## Elements still needing glass conversion

### A. Docs / marketing site chrome — **done (this pass)**

Site chrome and examples under `apps/v4/components/` + `apps/v4/app/(app)/…` now import `@/styles/radix-nova/ui/*` (glass) instead of `@/registry/new-york-v4/ui/*`.

Glassified shells include `site-header`, `command-menu`, `mobile-nav`, `docs-toc`, `docs-copy-page`, `block-viewer`, dashboard `site-header`, and related surfaces (`bg-glass-tint-*` + blur fallbacks).

`apps/v4/components.json` `aliases.ui` → `@/styles/radix-nova/ui`.

### B. Block page scaffolds — **done (this pass)**

Batch restyle across `bases/{base,radix,aria,ui-sdk}/blocks`: decorative `bg-muted` / `bg-muted/50` / page `bg-background` → glass tint + blur with contrast / reduced-transparency fallbacks. Interactive `hover:` / `aria-expanded:` variants left alone.

### C. `new-york-v4` registry — **done (this pass, first cut)**

- **UI:** glass surface/overlay/button/input/menu patterns applied to NY UI TSX (sizing/API preserved). Structural primitives without fills (e.g. `aspect-ratio`, `label`, `direction`) unchanged.
- **Blocks / charts:** scaffold `bg-muted` / `bg-background` glassified like bases.
- Examples under `new-york-v4/examples` largely inherit UI glass; not every example shell was rewritten.

### D. Templates & fixtures — **done (this pass)**

`templates/*/…` CSS entrypoints now include the contents of `apps/v4/app/glass-tokens.css` (`--glass-*` + `@theme` + dark + custom variants).

### E. Verification leftovers

- Safari / Firefox
- `pnpm --filter=v4 typecheck` (OOM under default heap)
- Forced `prefers-reduced-transparency` / `prefers-contrast` screenshots
- Package/registry naming + publish (not requested)
- Public `/docs` glass theming page (see documentation gaps above)

## Suggested next conversion order

1. **Public glass docs** (theming + install) — unblocks consumers locally  
2. Visual QA of `/docs` chrome + a few block previews after this pass  
3. Optional polish on remaining NY examples / structural components  

## Quick local check

```sh
pnpm build:packages && pnpm --filter=v4 dev
# Glass registry demos:
open http://localhost:4000/preview/base/button-example?style=vega
# Docs site chrome should now use glass radix-nova:
open http://localhost:4000/docs
```
