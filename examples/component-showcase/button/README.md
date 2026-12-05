# Button (glass)

## Sources

- UI: [`base/ui/button.tsx`](../../../apps/v4/registry/bases/base/ui/button.tsx), [`radix/ui/button.tsx`](../../../apps/v4/registry/bases/radix/ui/button.tsx), [`aria/ui/button.tsx`](../../../apps/v4/registry/bases/aria/ui/button.tsx)
- Styles: `cn-button` / `cn-button-variant-*` in [`apps/v4/registry/styles/style-*.css`](../../../apps/v4/registry/styles/)
- Demos: [`base/button-example.tsx`](../../../apps/v4/registry/bases/base/examples/button-example.tsx) (Radix/Aria equivalents), shared backdrops in [`glass-material-example`](../../../apps/v4/registry/bases/base/examples/glass-material-example.tsx)
- Preview: `/preview/<base>/button-example?style=vega`

## Variants and states

Variants: default, secondary, outline, ghost, destructive, link. Sizes: xs, sm, default, lg, icon-*. Demo covers default, hover (interactive), focus-visible, disabled, invalid (`aria-invalid`), icon placements. Loading: not a dedicated button API here (skipped). Selected/open: `aria-expanded` styles retained for composite triggers.

## Screenshots

| File | Capture |
| --- | --- |
| `screenshots/overview-light-desktop.png` | Chrome headless, 1440×900, light, full page of `button-example` |
| `screenshots/overview-dark-desktop.png` | Same, dark class on `html`/`body` |
| `screenshots/focus-visible-light.png` | Tab focus on example page |

Busy/textured button surfaces: see `_glass-material` screenshots.

## Verification results

- Previews HTTP 200 for base, radix, aria
- Keyboard: programmatic focus lands on `[data-slot=button]` (Chrome)
- Registry style build: `pnpm --filter=v4 registry:build --style all` succeeded; generated `styles/*/ui/button.tsx` includes glass utilities
- Lint/typecheck: run at batch end; record failures there if any
- Safari / Firefox / real reduced-transparency media: skipped (environment)
- Clean consumer install of glass CSS vars: not completed (Gate 2 remaining)

## Limitations

- Hover/active captured only as interactive demo capability, not separate static frames for every variant
- Aria uses `isDisabled`; Base/Radix use `disabled`
