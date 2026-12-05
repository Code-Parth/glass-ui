# Toggle (glass)

## Sources

- UI: [`base/ui/toggle.tsx`](../../../apps/v4/registry/bases/base/ui/toggle.tsx), [`radix/ui/toggle.tsx`](../../../apps/v4/registry/bases/radix/ui/toggle.tsx), [`aria/ui/toggle.tsx`](../../../apps/v4/registry/bases/aria/ui/toggle.tsx)
- Styles: `cn-toggle / cn-toggle-variant-outline` in [`apps/v4/registry/styles/style-*.css`](../../../apps/v4/registry/styles/)
- Demos: [`base/toggle-example.tsx`](../../../apps/v4/registry/bases/base/examples/toggle-example.tsx) (+ Radix/Aria)
- Preview: `/preview/<base>/toggle-example?style=vega`

## Variants and states

Outline and pressed states use glass tint. Demo covers variants, sizes, disabled, pressed.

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
