# Trace (glass)

## Sources

- UI: `apps/v4/registry/bases/*/ui/trace.tsx` (where present)
- Styles: `cn-trace-collapsible-content-inner` in `apps/v4/registry/styles/style-*.css`
- Demo: `/preview/<base>/trace-example?style=vega`

## Variants and states

Glass border on collapsible content rail.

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
