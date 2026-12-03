# Command (glass)

## Sources

- UI: [`base/ui/command.tsx`](../../../apps/v4/registry/bases/base/ui/command.tsx), [`radix/ui/command.tsx`](../../../apps/v4/registry/bases/radix/ui/command.tsx), [`aria/ui/command.tsx`](../../../apps/v4/registry/bases/aria/ui/command.tsx)
- Styles: `cn-command`, `cn-command-input-group`, `cn-command-separator`, `cn-command-item` (+ Aria) in [`apps/v4/registry/styles/style-*.css`](../../../apps/v4/registry/styles/)
- Demos: [`base/command-example.tsx`](../../../apps/v4/registry/bases/base/examples/command-example.tsx) (+ Radix/Aria)
- Preview: `/preview/<base>/command-example?style=vega`

## Variants and states

Inline command palette, dialog-hosted command, search input, groups, separators, selected/focused items, empty state, shortcuts. Shell uses stronger frost; input group uses subtle glass; selected items use `bg-glass-tint`.

## Screenshots

| File | Capture |
| --- | --- |
| `screenshots/overview-light-desktop.png` | Chrome headless, 1440×900, light |
| `screenshots/overview-dark-desktop.png` | Same, dark |
| `screenshots/open-dialog-light-desktop.png` | Opened command dialog trigger |

## Verification results

- Previews HTTP 200 for base, radix, aria
- Installable JSON `base-vega/command.json` includes glass utilities on root, input group, separator and selected item
- Dialog overlay/content already glass from prior conversion
- Safari / Firefox / forced reduced-transparency: skipped
- Clean consumer CLI init: not completed

## Limitations

- Keyboard navigation verified via existing cmdk/ARIA primitives; no separate focus-ring capture beyond selected item tint
