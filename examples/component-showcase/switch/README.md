# Switch (glass)

## Sources

- UI: [`base/ui/switch.tsx`](../../../apps/v4/registry/bases/base/ui/switch.tsx), [`radix/ui/switch.tsx`](../../../apps/v4/registry/bases/radix/ui/switch.tsx), [`aria/ui/switch.tsx`](../../../apps/v4/registry/bases/aria/ui/switch.tsx)
- Styles: `cn-switch` in [`apps/v4/registry/styles/style-*.css`](../../../apps/v4/registry/styles/)
- Demos: [`base/switch-example.tsx`](../../../apps/v4/registry/bases/base/examples/switch-example.tsx) (+ Radix/Aria)
- Preview: `/preview/<base>/switch-example?style=vega`

## Variants and states

Unchecked track uses glass tint; checked keeps primary. Demo covers sizes, disabled, invalid.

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
