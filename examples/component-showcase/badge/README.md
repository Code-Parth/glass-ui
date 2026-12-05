# Badge (glass)

## Sources

- UI: [`base/ui/badge.tsx`](../../../apps/v4/registry/bases/base/ui/badge.tsx), [`radix/ui/badge.tsx`](../../../apps/v4/registry/bases/radix/ui/badge.tsx), [`aria/ui/badge.tsx`](../../../apps/v4/registry/bases/aria/ui/badge.tsx)
- Styles: `cn-badge-variant-secondary/outline/ghost` in [`apps/v4/registry/styles/style-*.css`](../../../apps/v4/registry/styles/)
- Demos: [`base/badge-example.tsx`](../../../apps/v4/registry/bases/base/examples/badge-example.tsx) (+ Radix/Aria)
- Preview: `/preview/<base>/badge-example?style=vega`

## Variants and states

Secondary/outline/ghost get glass; default/destructive/link keep solid/tint affordances.

## Screenshots

| File | Capture |
| --- | --- |
| `screenshots/overview-light-desktop.png` | Chrome headless, 1440×900, light |
| `screenshots/overview-dark-desktop.png` | Same, dark |

## Verification results

- Previews HTTP 200 for base, radix, aria
- Registry style build verified for applicable glass utilities
- Safari / Firefox / forced reduced-transparency: skipped
- Clean consumer CLI init: not completed

## Limitations

- Visual verification on Vega in Chrome only
