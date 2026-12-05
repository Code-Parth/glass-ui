# Dropdown menu (glass)

## Sources

- UI: [`base/ui/dropdown-menu.tsx`](../../../apps/v4/registry/bases/base/ui/dropdown-menu.tsx), [`radix/ui/dropdown-menu.tsx`](../../../apps/v4/registry/bases/radix/ui/dropdown-menu.tsx), [`aria/ui/dropdown-menu.tsx`](../../../apps/v4/registry/bases/aria/ui/dropdown-menu.tsx)
- Styles: `cn-dropdown-menu-content` / `sub-content` (+ Aria), `cn-dropdown-menu-separator`, shared `cn-menu-translucent` in [`apps/v4/registry/styles/style-*.css`](../../../apps/v4/registry/styles/)
- Demos: [`base/dropdown-menu-example.tsx`](../../../apps/v4/registry/bases/base/examples/dropdown-menu-example.tsx) (+ Radix/Aria)
- Preview: `/preview/<base>/dropdown-menu-example?style=vega`

## Variants and states

Basic open menu, icons, shortcuts, submenu, groups/separators, checkboxes, radio items, destructive items. Content/submenus use stronger frost; separators use `bg-glass-border`.

## Screenshots

| File | Capture |
| --- | --- |
| `screenshots/overview-light-desktop.png` | Chrome headless, 1440×900, light |
| `screenshots/overview-dark-desktop.png` | Same, dark |
| `screenshots/open-light-desktop.png` | Opened primary dropdown |

## Verification results

- Previews HTTP 200 for base, radix, aria
- Installable JSON `base-vega/dropdown-menu.json` includes glass utilities
- Safari / Firefox: skipped
- Clean consumer CLI init: not completed

## Limitations

- Item focus remains accent-based for keyboard clarity
- Nested submenu open state not captured separately
