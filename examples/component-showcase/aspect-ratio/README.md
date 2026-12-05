# Aspect Ratio (glass)

## Sources

- UI: `apps/v4/registry/bases/*/ui/aspect-ratio.tsx` (where present)
- Styles: (none — layout primitive) in `apps/v4/registry/styles/style-*.css`
- Demo: `/preview/<base>/aspect-ratio-example?style=vega`

## Variants and states

Layout primitive; no dedicated glass surface. Ratio wrapper only.

## Screenshots

| File | Capture |
| --- | --- |
| `screenshots/overview-light-desktop.png` | Chrome headless, 1440×900, light |
| `screenshots/overview-dark-desktop.png` | Same, dark |

## Verification results

- Preview HTTP 200 for applicable bases (base, radix, aria)
- Style maps / TSX inspected for glass utilities where applicable
- Safari / Firefox: skipped
- Clean consumer CLI init: not completed

## Limitations

- Forced reduced-transparency / high-contrast media not visually captured
