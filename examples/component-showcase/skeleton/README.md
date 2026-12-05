# Skeleton (glass)

## Sources

- UI: [`base/ui/skeleton.tsx`](../../../apps/v4/registry/bases/base/ui/skeleton.tsx), [`radix/ui/skeleton.tsx`](../../../apps/v4/registry/bases/radix/ui/skeleton.tsx), [`aria/ui/skeleton.tsx`](../../../apps/v4/registry/bases/aria/ui/skeleton.tsx)
- Styles: `cn-skeleton` in [`apps/v4/registry/styles/style-*.css`](../../../apps/v4/registry/styles/)
- Demos: [`base/skeleton-example.tsx`](../../../apps/v4/registry/bases/base/examples/skeleton-example.tsx) (+ Radix/Aria)
- Preview: `/preview/<base>/skeleton-example?style=vega`

## Variants and states

Placeholder blocks use glass tint + blur.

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
