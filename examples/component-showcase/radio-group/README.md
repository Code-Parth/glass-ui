# Radio group (glass)

## Sources

- UI: [`base/ui/radio-group.tsx`](../../../apps/v4/registry/bases/base/ui/radio-group.tsx), [`radix/ui/radio-group.tsx`](../../../apps/v4/registry/bases/radix/ui/radio-group.tsx), [`aria/ui/radio-group.tsx`](../../../apps/v4/registry/bases/aria/ui/radio-group.tsx)
- Styles: `cn-radio-group-item` in [`apps/v4/registry/styles/style-*.css`](../../../apps/v4/registry/styles/)
- Demos: [`base/radio-group-example.tsx`](../../../apps/v4/registry/bases/base/examples/radio-group-example.tsx) (+ Radix/Aria)
- Preview: `/preview/<base>/radio-group-example?style=vega`

## Variants and states

Unchecked glass tint; checked keeps primary. Demo covers groups, disabled, invalid.

## Screenshots

| File | Capture |
| --- | --- |
| `screenshots/overview-light-desktop.png` | Chrome headless, 1440×900, light |
| `screenshots/overview-dark-desktop.png` | Same, dark |

## Verification results

- Previews HTTP 200 for base, radix, aria
- Registry style + `base-vega` installable JSON include glass utilities
- Safari / Firefox / forced reduced-transparency: skipped
- Clean consumer CLI init: not completed

## Limitations

- Visual verification on Vega in Chrome only
