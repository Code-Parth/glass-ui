# Slider (glass)

## Sources

- UI: [`base/ui/slider.tsx`](../../../apps/v4/registry/bases/base/ui/slider.tsx), [`radix/ui/slider.tsx`](../../../apps/v4/registry/bases/radix/ui/slider.tsx), [`aria/ui/slider.tsx`](../../../apps/v4/registry/bases/aria/ui/slider.tsx)
- Styles: `cn-slider-track / cn-slider-thumb` in [`apps/v4/registry/styles/style-*.css`](../../../apps/v4/registry/styles/)
- Demos: [`base/slider-example.tsx`](../../../apps/v4/registry/bases/base/examples/slider-example.tsx) (+ Radix/Aria)
- Preview: `/preview/<base>/slider-example?style=vega`

## Variants and states

Track and thumb use glass surfaces; range fill stays primary. Demo covers orientations and ranges.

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
