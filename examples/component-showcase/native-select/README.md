# Native select (glass)

## Sources

- UI: [`base/ui/native-select.tsx`](../../../apps/v4/registry/bases/base/ui/native-select.tsx), [`radix/ui/native-select.tsx`](../../../apps/v4/registry/bases/radix/ui/native-select.tsx), [`aria/ui/native-select.tsx`](../../../apps/v4/registry/bases/aria/ui/native-select.tsx)
- Styles: `cn-native-select` in [`apps/v4/registry/styles/style-*.css`](../../../apps/v4/registry/styles/)
- Demos: [`base/native-select-example.tsx`](../../../apps/v4/registry/bases/base/examples/native-select-example.tsx) (+ Radix/Aria)
- Preview: `/preview/<base>/native-select-example?style=vega`

## Variants and states

Basic, option groups, sizes, field composition, disabled, and invalid. Trigger surface uses subtle glass tint + blur; native `<select>` menu remains OS-styled.

## Screenshots

| File | Capture |
| --- | --- |
| `screenshots/overview-light-desktop.png` | Chrome headless, 1440×900, light |
| `screenshots/overview-dark-desktop.png` | Same, dark |

## Verification results

- Previews HTTP 200 for base, radix, aria
- Registry style + `base-vega` JSON include glass utilities
- Safari / Firefox: skipped

## Limitations

- Open dropdown list UI is native/OS chrome and cannot receive glass styling
