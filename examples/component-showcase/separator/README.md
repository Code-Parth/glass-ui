# Separator (glass)

## Sources

- UI: [`base/ui/separator.tsx`](../../../apps/v4/registry/bases/base/ui/separator.tsx), [`radix/ui/separator.tsx`](../../../apps/v4/registry/bases/radix/ui/separator.tsx), [`aria/ui/separator.tsx`](../../../apps/v4/registry/bases/aria/ui/separator.tsx)
- Styles: `cn-separator` in [`apps/v4/registry/styles/style-*.css`](../../../apps/v4/registry/styles/)
- Demos: [`base/separator-example.tsx`](../../../apps/v4/registry/bases/base/examples/separator-example.tsx) (+ Radix/Aria)
- Preview: `/preview/<base>/separator-example?style=vega`

## Variants and states

Hairline uses bg-glass-border via cn-separator.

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
