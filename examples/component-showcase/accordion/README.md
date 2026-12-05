# Accordion (glass)

## Sources

- UI: [`base/ui/accordion.tsx`](../../../apps/v4/registry/bases/base/ui/accordion.tsx), [`radix/ui/accordion.tsx`](../../../apps/v4/registry/bases/radix/ui/accordion.tsx), [`aria/ui/accordion.tsx`](../../../apps/v4/registry/bases/aria/ui/accordion.tsx)
- Styles: `cn-accordion` (shell styles: luma/maia/mira/rhea), `cn-accordion-item` in [`apps/v4/registry/styles/style-*.css`](../../../apps/v4/registry/styles/)
- Demos: [`base/accordion-example.tsx`](../../../apps/v4/registry/bases/base/examples/accordion-example.tsx) (+ Radix/Aria)
- Preview: `/preview/<base>/accordion-example?style=vega`

## Variants and states

Basic, multiple open, bordered items, in-card composition, disabled items. Shell styles get frosted glass; item dividers use `border-glass-border`; open item tint uses `data-open:bg-glass-tint` where styles previously used muted. Vega bordered/disabled demos apply glass utilities in the example so Vega verification shows the material.

## Screenshots

| File | Capture |
| --- | --- |
| `screenshots/overview-light-desktop.png` | Chrome headless, 1440×900, light |
| `screenshots/overview-dark-desktop.png` | Same, dark |
| `screenshots/open-bordered-light.png` | Opened bordered “How does billing work?” item |

## Verification results

- Previews HTTP 200 for base, radix, aria
- Registry style build + `base-vega` JSON include `border-glass-border` on items; shell glass present on styles that define `cn-accordion`
- Keyboard expand/collapse retained via existing primitives
- Safari / Firefox / forced reduced-transparency: skipped
- Clean consumer CLI init: not completed

## Limitations

- Vega/Nova/Lyra/Sera lack a default accordion shell in style maps; bordered glass there is demo-level for those styles
- Aria disabled uses `isDisabled` / `data-expanded`; Base/Radix use `disabled` / `data-open`
