# Checkbox (glass)

## Sources

- UI: [`base/ui/checkbox.tsx`](../../../apps/v4/registry/bases/base/ui/checkbox.tsx), [`radix/ui/checkbox.tsx`](../../../apps/v4/registry/bases/radix/ui/checkbox.tsx), [`aria/ui/checkbox.tsx`](../../../apps/v4/registry/bases/aria/ui/checkbox.tsx)
- Styles: `cn-checkbox` in [`apps/v4/registry/styles/style-*.css`](../../../apps/v4/registry/styles/)
- Demos: [`base/checkbox-example.tsx`](../../../apps/v4/registry/bases/base/examples/checkbox-example.tsx) (+ Radix/Aria)
- Preview: `/preview/<base>/checkbox-example?style=vega`

## Variants and states

Unchecked glass tint; checked keeps primary. Demo covers checked, unchecked, disabled, invalid.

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
