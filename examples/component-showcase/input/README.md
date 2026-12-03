# Input (glass)

## Sources

- UI: [`base/ui/input.tsx`](../../../apps/v4/registry/bases/base/ui/input.tsx), [`radix/ui/input.tsx`](../../../apps/v4/registry/bases/radix/ui/input.tsx), [`aria/ui/input.tsx`](../../../apps/v4/registry/bases/aria/ui/input.tsx)
- Styles: `cn-input` in [`apps/v4/registry/styles/style-*.css`](../../../apps/v4/registry/styles/)
- Demos: [`base/input-example.tsx`](../../../apps/v4/registry/bases/base/examples/input-example.tsx) (+ Radix/Aria), glass backdrops in `glass-material-example`
- Preview: `/preview/<base>/input-example?style=vega`

## Variants and states

Demo covers basic, invalid, labeled, description, disabled, types, and composed with select/button. Glass field uses subtle tint + blur; focus ring and invalid borders preserved.

## Screenshots

| File | Capture |
| --- | --- |
| `screenshots/overview-light-desktop.png` | Chrome headless, 1440×900, light |
| `screenshots/overview-dark-desktop.png` | Same, dark |

## Verification results

- Preview HTTP 200 (base)
- Invalid and disabled states present in demos and material prototype
- Safari / Firefox / forced reduced-transparency: skipped
- Clean consumer install: not completed

## Limitations

- Sera underline-border heritage may still interact with glass border utilities; visual check was on Vega
