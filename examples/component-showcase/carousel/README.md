# Carousel (glass)

## Sources

- UI: `apps/v4/registry/bases/*/ui/carousel.tsx` (where present)
- Styles: `cn-carousel-previous` / `cn-carousel-next` (+ Button glass) in `apps/v4/registry/styles/style-*.css`
- Demo: `/preview/<base>/carousel-example?style=vega`

## Variants and states

Prev/next inherit glass `Button` outline; style maps keep rounded controls.

## Screenshots

| File | Capture |
| --- | --- |
| `screenshots/overview-light-desktop.png` | Chrome headless, 1440×900, light |
| `screenshots/overview-dark-desktop.png` | Same, dark |
| `screenshots/next-light-desktop.png` | After next control |

## Verification results

- Preview HTTP 200 for applicable bases (base, radix, aria)
- Style maps / TSX inspected for glass utilities where applicable
- Safari / Firefox: skipped
- Clean consumer CLI init: not completed

## Limitations

- Forced reduced-transparency / high-contrast media not visually captured
