# Toggle group (glass)

## Sources

- UI: [`base/ui/toggle-group.tsx`](../../../apps/v4/registry/bases/base/ui/toggle-group.tsx), [`radix/ui/toggle-group.tsx`](../../../apps/v4/registry/bases/radix/ui/toggle-group.tsx), [`aria/ui/toggle-group.tsx`](../../../apps/v4/registry/bases/aria/ui/toggle-group.tsx)
- Styles: `cn-toggle-group / cn-toggle-group-item` in [`apps/v4/registry/styles/style-*.css`](../../../apps/v4/registry/styles/)
- Demos: [`base/toggle-group-example.tsx`](../../../apps/v4/registry/bases/base/examples/toggle-group-example.tsx) (+ Radix/Aria)
- Preview: `/preview/<base>/toggle-group-example?style=vega`

## Variants and states

Group shell and on-state use glass. Demo covers spacing, outline, single/multiple.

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
