# Item (glass)

## Sources

- UI: [`base/ui/item.tsx`](../../../apps/v4/registry/bases/base/ui/item.tsx), [`radix/ui/item.tsx`](../../../apps/v4/registry/bases/radix/ui/item.tsx), [`aria/ui/item.tsx`](../../../apps/v4/registry/bases/aria/ui/item.tsx)
- Styles: `cn-item / outline / muted` in [`apps/v4/registry/styles/style-*.css`](../../../apps/v4/registry/styles/)
- Demos: [`base/item-example.tsx`](../../../apps/v4/registry/bases/base/examples/item-example.tsx) (+ Radix/Aria)
- Preview: `/preview/<base>/item-example?style=vega`

## Variants and states

Item borders and muted fills use glass; hover tint for links.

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
