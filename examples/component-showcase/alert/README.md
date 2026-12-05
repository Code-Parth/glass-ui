# Alert (glass)

## Sources

- UI: [`base/ui/alert.tsx`](../../../apps/v4/registry/bases/base/ui/alert.tsx), [`radix/ui/alert.tsx`](../../../apps/v4/registry/bases/radix/ui/alert.tsx), [`aria/ui/alert.tsx`](../../../apps/v4/registry/bases/aria/ui/alert.tsx)
- Styles: `cn-alert`, `cn-alert-variant-default`, `cn-alert-variant-destructive` in [`apps/v4/registry/styles/style-*.css`](../../../apps/v4/registry/styles/)
- Demos: [`base/alert-example.tsx`](../../../apps/v4/registry/bases/base/examples/alert-example.tsx) (+ Radix/Aria)
- Preview: `/preview/<base>/alert-example?style=vega`

## Variants and states

Default and destructive variants with title/description/action compositions. Surfaces use glass tint + blur; destructive keeps destructive text coloring on the frosted card.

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

- Action buttons inherit glass only where `button` is already converted
