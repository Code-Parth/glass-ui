# Drawer (glass)

## Sources

- UI: [`base/ui/drawer.tsx`](../../../apps/v4/registry/bases/base/ui/drawer.tsx), [`radix/ui/drawer.tsx`](../../../apps/v4/registry/bases/radix/ui/drawer.tsx), [`aria/ui/drawer.tsx`](../../../apps/v4/registry/bases/aria/ui/drawer.tsx)
- Styles: `cn-drawer-overlay`, `cn-drawer-content`, `cn-drawer-popup`, `cn-drawer-handle` in [`apps/v4/registry/styles/style-*.css`](../../../apps/v4/registry/styles/)
- Demos: [`base/drawer-example.tsx`](../../../apps/v4/registry/bases/base/examples/drawer-example.tsx) (+ Radix/Aria)
- Preview: `/preview/<base>/drawer-example?style=vega`

## Variants and states

Directional drawers (top/right/bottom/left), overlay open/closed, scrollable content, form compositions. Overlay uses `glass-overlay`; panel uses stronger frost. Handle token glassified where the style map defines `cn-drawer-handle`.

## Screenshots

| File | Capture |
| --- | --- |
| `screenshots/overview-light-desktop.png` | Chrome headless, closed triggers |
| `screenshots/overview-dark-desktop.png` | Same, dark |
| `screenshots/open-light-desktop.png` | Opened drawer panel |

## Verification results

- Previews HTTP 200 for base, radix, aria
- Installable JSON `base-vega/drawer.json` includes overlay/panel glass utilities
- Maia lacks `cn-drawer-content` in its style map (overlay/handle still transformed where present)
- Safari / Firefox: skipped
- Clean consumer CLI init: not completed

## Limitations

- Base UI uses swipe-handle markup; `cn-drawer-handle` glass applies to styles that expose that selector
- Nested form controls inherit glass only where already converted
