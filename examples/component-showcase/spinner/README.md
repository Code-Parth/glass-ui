# Spinner (glass)

## Sources

- UI: [`base/ui/spinner.tsx`](../../../apps/v4/registry/bases/base/ui/spinner.tsx), [`radix/ui/spinner.tsx`](../../../apps/v4/registry/bases/radix/ui/spinner.tsx), [`aria/ui/spinner.tsx`](../../../apps/v4/registry/bases/aria/ui/spinner.tsx)
- Styles: `(none — icon primitive)` in [`apps/v4/registry/styles/style-*.css`](../../../apps/v4/registry/styles/)
- Demos: [`base/spinner-example.tsx`](../../../apps/v4/registry/bases/base/examples/spinner-example.tsx) (+ Radix/Aria)
- Preview: `/preview/<base>/spinner-example?style=vega`

## Variants and states

Animated loader icon only; documented review without glass fill.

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
