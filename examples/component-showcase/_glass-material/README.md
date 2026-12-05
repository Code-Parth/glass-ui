# Glass material prototype

Shared material preview for Gate 1 covering `button`, `card`, `input` and `dialog` on solid light, solid dark, textured and high-detail backgrounds.

## Sources

- Tokens: [`apps/v4/app/glass-tokens.css`](../../../apps/v4/app/glass-tokens.css)
- Style maps: [`apps/v4/registry/styles/style-*.css`](../../../apps/v4/registry/styles/) (`cn-button-*`, `cn-card`, `cn-input`, `cn-dialog-*`)
- Demos:
  - Base UI: [`glass-material-example.tsx`](../../../apps/v4/registry/bases/base/examples/glass-material-example.tsx)
  - Radix: [`glass-material-example.tsx`](../../../apps/v4/registry/bases/radix/examples/glass-material-example.tsx)
  - Aria: [`glass-material-example.tsx`](../../../apps/v4/registry/bases/aria/examples/glass-material-example.tsx)
- Runnable preview: `/preview/<base>/glass-material-example?style=vega`

## Screenshots

| File | What it shows | Capture |
| --- | --- | --- |
| `screenshots/overview-light-desktop.png` | All backdrops + interaction states, light, 1440×900 | Chrome headless via `scripts/capture-glass-screenshots.mjs` |
| `screenshots/overview-dark-desktop.png` | Same in dark theme | same |
| `screenshots/overview-light-mobile.png` | Light theme at 390×844 | same |

## Verification

- Browser: Google Chrome 157 (headless) on Linux
- Viewport: 1440×900 desktop and 390×844 mobile
- States exercised in the demo: default, disabled, invalid, focus-visible target, dialog open trigger
- Themes: light and dark (dark glass tint matches page background / stays near-transparent)
- Fallbacks encoded in style maps (`reduced-transparency`, `contrast-more`, `supports-backdrop-filter`); not visually forced in these captures
- Safari / Firefox: not available in this environment (skipped)
- Regenerated via `scripts/regenerate-glass-showcase-screenshots.mjs` after dark tint token reset

## Limitations

- Prototype approves the shared frosted material contract; per-component showcases hold the definition-of-done evidence.
- Consumer install still needs glass CSS variables documented for clean fixtures (Gate 2 remaining item).
