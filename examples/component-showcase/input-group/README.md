# Input group (glass)

## Sources

- UI: [`base/ui/input-group.tsx`](../../../apps/v4/registry/bases/base/ui/input-group.tsx), [`radix/ui/input-group.tsx`](../../../apps/v4/registry/bases/radix/ui/input-group.tsx), [`aria/ui/input-group.tsx`](../../../apps/v4/registry/bases/aria/ui/input-group.tsx)
- Styles: `cn-input-group` in [`apps/v4/registry/styles/style-*.css`](../../../apps/v4/registry/styles/)
- Demos: [`base/input-group-example.tsx`](../../../apps/v4/registry/bases/base/examples/input-group-example.tsx) (+ Radix/Aria)
- Preview: `/preview/<base>/input-group-example?style=vega`

## Variants and states

Addons (inline/block start/end), buttons, tooltips, kbd hints, card composition, and textarea groups. Demo covers disabled (`data-disabled` / `disabled`) and invalid (`aria-invalid`) states. Group shell uses subtle glass tint + blur; nested `InputGroupInput` stays transparent so the shell owns the surface.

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

- Nested dropdown/popover overlays remain unconverted until those components migrate
