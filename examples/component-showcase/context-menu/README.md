# Context menu (glass)

## Sources

- UI: [`base/ui/context-menu.tsx`](../../../apps/v4/registry/bases/base/ui/context-menu.tsx), [`radix/ui/context-menu.tsx`](../../../apps/v4/registry/bases/radix/ui/context-menu.tsx), [`aria/ui/context-menu.tsx`](../../../apps/v4/registry/bases/aria/ui/context-menu.tsx)
- Styles: `cn-context-menu-content` / `sub-content` (+ Aria), `cn-context-menu-separator`, shared `cn-menu-translucent` in [`apps/v4/registry/styles/style-*.css`](../../../apps/v4/registry/styles/)
- Demos: [`base/context-menu-example.tsx`](../../../apps/v4/registry/bases/base/examples/context-menu-example.tsx) (+ Radix/Aria)
- Preview: `/preview/<base>/context-menu-example?style=vega`

## Variants and states

Basic open menu, icons, placement sides, shortcuts, submenu, groups/labels/separators, checkboxes, radio group, destructive items, dialog composition, inset items. Content and submenus use stronger frost; separators use `bg-glass-border`.

## Screenshots

| File | Capture |
| --- | --- |
| `screenshots/overview-light-desktop.png` | Chrome headless, 1440×900, light |
| `screenshots/overview-dark-desktop.png` | Same, dark |
| `screenshots/open-light-desktop.png` | Right-click opened basic menu |

## Verification results

- Previews HTTP 200 for base, radix, aria
- Installable JSON `base-vega/context-menu.json` includes glass utilities
- Also collapsed duplicated glass prefixes on dialog overlay/content transforms (idempotency fix)
- Safari / Firefox / forced reduced-transparency: skipped
- Clean consumer CLI init: not completed

## Limitations

- Item focus still uses accent tokens for clear keyboard affordance
- Submenu open state not captured as a separate still
