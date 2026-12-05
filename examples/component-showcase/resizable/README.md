# Resizable (glass)

## Sources

- UI: `apps/v4/registry/bases/*/ui/resizable.tsx` (where present)
- Styles: `cn-resizable-handle` (TSX) + `cn-resizable-handle-icon` in `apps/v4/registry/styles/style-*.css`
- Demo: `/preview/<base>/resizable-example?style=vega`

## Variants and states

Glass handle rail + frosted handle icon.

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
