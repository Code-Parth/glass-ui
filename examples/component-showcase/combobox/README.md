# Combobox (glass)

## Sources

- UI: [`base/ui/combobox.tsx`](../../../apps/v4/registry/bases/base/ui/combobox.tsx), [`radix/ui/combobox.tsx`](../../../apps/v4/registry/bases/radix/ui/combobox.tsx), [`aria/ui/combobox.tsx`](../../../apps/v4/registry/bases/aria/ui/combobox.tsx)
- Styles: `cn-combobox-content` (+ Aria), `cn-combobox-chips`, `cn-combobox-chip`, `cn-combobox-separator`, and shared `cn-menu-translucent` in [`apps/v4/registry/styles/style-*.css`](../../../apps/v4/registry/styles/)
- Demos: [`base/combobox-example.tsx`](../../../apps/v4/registry/bases/base/examples/combobox-example.tsx) (+ Radix/Aria)
- Preview: `/preview/<base>/combobox-example?style=vega`

## Variants and states

Basic, disabled, sides/placement, invalid, clear, auto-highlight, groups, separators, large list, icon addon, multiple chips (default / disabled / invalid / no-remove), custom item rendering, dialog composition, stacked inputs, disabled items. Popup uses stronger frosted glass; chips use subtle glass field surfaces.

## Screenshots

| File | Capture |
| --- | --- |
| `screenshots/overview-light-desktop.png` | Chrome headless, 1440×900, light, full page |
| `screenshots/overview-dark-desktop.png` | Same, dark |
| `screenshots/open-light-desktop.png` | Opened large-list popup (typed `a`) |

## Verification results

- Previews HTTP 200 for base, radix, aria
- Registry style build: `pnpm --filter=v4 registry:build --style all` succeeded
- Installable JSON: `base-vega/combobox.json` includes `bg-glass-tint-strong`, `border-glass-border`, `backdrop-blur-glass`, chip/separator glass utilities
- Shared `cn-menu-translucent` updated to glass tokens (also used by select/menus not yet fully converted)
- Lyra `cn-menu-translucent` / `-aria` block repaired (was previously mangled onto one line)
- Safari / Firefox / forced reduced-transparency media: skipped
- Clean consumer CLI init: not completed

## Limitations

- Nested select inside some demos still uses pre-glass `cn-select-*` surfaces until that component is converted
- Item highlight remains `accent` / translucent menu item tokens for keyboard focus affordance
