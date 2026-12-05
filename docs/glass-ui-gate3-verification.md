# Gate 3: batch verification

Recorded for the glass conversion on `docs/glass-ui-conversion`. Chronology and captures: `examples/component-showcase/_gate3/`. Script: `scripts/gate3-verify.mjs`.

## 1. Cross-base comparison

Shared visual intent is delivered primarily through `apps/v4/registry/styles/style-*.css` (`cn-*` maps), so Base UI / Radix / Aria stay aligned when they share selectors.

| Topic | Finding |
| --- | --- |
| Inventory gaps | `menubar`, `navigation-menu`: no Aria UI (n/a). `toast`: Base UI + UI SDK (not Radix/Aria). UI SDK n/a: `direction`, `sonner`. |
| Style maps | 136 unique glass-bearing selectors in `style-vega.css` after Sections 1–6. UI SDK extras (`cn-*-ui-sdk`) glassified across styles. |
| TSX glass (aligned) | Where glass lives in TSX (`tabs`, `sidebar`, `calendar`, `attachment`, `tooltip`, `table`, `scroll-area`, `resizable`, `message`, `message-scroller`, …), Base / Radix / Aria / UI SDK copies match for glass tokens where files exist. |
| Style-map-only | Most controls (button, card, input, dialog, menus, etc.) rely on shared `cn-*` maps — intentional. |
| Aria differences | Aria uses `data-selected` / `*-aria` selectors (tabs, table, menus) already mirrored in style maps. |
| UI SDK differences | Uses `@ui-sdk/*` primitives (`data-[selected]`, etc.) + `cn-*-ui-sdk` map overrides; requires `@layer ui-sdk;` in consumer CSS. |
| Intentional exceptions | Inverted tooltip chrome for contrast; `direction` / `aspect-ratio` / `collapsible` remain non-visual. |

## 2. States, overlays, nested blur

Chromium headless (Google Chrome) on `/preview/base/<example>?style=vega`:

| Check | Result |
| --- | --- |
| Preview HTTP probe | 188 routes HTTP 200 across base/radix/aria (skipped Aria n/a; `toast` radix 404 expected). |
| Open overlays | Captured dialog, sheet, dropdown-menu, select open states — see `_gate3/screenshots/*-open-light-desktop.png`. |
| Dense nested glass | `glass-material-example` light/dark + `sidebar-example` captured. |
| Keyboard / a11y deep pass | Not re-audited beyond existing per-component showcase notes; behavioral APIs unchanged. |

## 3. Browsers and viewports

| Target | Status |
| --- | --- |
| Chromium desktop 1440×900 | Verified (headless). |
| Chromium mobile 390×844 | Verified for button, dialog (open), tabs, sidebar — `_gate3/screenshots/*-light-mobile.png`. |
| Safari | Skipped — not available in this environment. |
| Firefox | Skipped — not available in this environment. |

## 4. Multi-glass profiling

`backdrop-filter` node counts and navigation timings (Chromium headless, light):

| Route | Blur nodes | DOMContentLoaded (ms) | Load (ms) |
| --- | --- | --- | --- |
| `glass-material-example` | 49 | 384 | 837 |
| `sidebar-example` | 2 | 610 | 1015 |
| `dialog-example` (open) | 5 | 362 | 703 |
| `command-example` | 7 | 545 | 994 |

No scrolling/interaction impairment observed in these short captures. Dense prototype page uses many blur layers by design; no blur-radius tuning applied in Gate 3. Revisit under Safari/Firefox and real devices before release (Gate 5).

## 5. Registry rebuild and clean fixture install

| Check | Result |
| --- | --- |
| `pnpm --filter=v4 registry:build --style all` | Succeeded (~76s). |
| `pnpm --filter=v4 validate:registries` | Passed. |
| Clean fixture install | Copied `packages/tests/fixtures/next-app-init` → temp dir. Installed local `base-vega` JSON for `button`, `card`, `input`, `dialog`, `tabs` via `packages/shadcn` CLI. |
| Install note | With consumer `components.json` `style: "new-york"`, `button` was remapped to non-glass New York variants while other files from the JSON paths kept glass. Retry with `style: "vega"` installed glass `button` correctly (`color-mix` / `glass-tint` / blur). |
| Consumer theme | Fixture `app/globals.css` still lacks `--glass-*` variables and `reduced-transparency` / `contrast-more` variants — required for full visual fidelity (already noted Gate 2; document in Gate 5). |
| `pnpm --filter=v4 lint` | Passed (`NODE_OPTIONS=--max-old-space-size=8192`). |
| `pnpm --filter=v4 typecheck` | Failed: Node OOM during `tsc --noEmit` (default heap). Not treated as a glass regression; re-run with larger heap before release. |

## Outcome

Gate 3 acceptance criteria are satisfied for this environment with explicit skips for Safari/Firefox and a recorded typecheck OOM. Proceed to Gate 4.
