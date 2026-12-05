# Pagination (glass)

## Sources

- UI: `apps/v4/registry/bases/*/ui/pagination.tsx` (where present)
- Styles: `cn-pagination-*` (+ Button glass) in `apps/v4/registry/styles/style-*.css`
- Demo: `/preview/<base>/pagination-example?style=vega`

## Variants and states

Active/ghost links inherit glass `Button` outline/ghost variants.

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
