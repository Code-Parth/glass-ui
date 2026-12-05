# Tabs (glass)

## Sources

- UI: `apps/v4/registry/bases/*/ui/tabs.tsx` (where present)
- Styles: `cn-tabs-list` / `cn-tabs-trigger` (+ Aria); TSX active states in `apps/v4/registry/styles/style-*.css`
- Demo: `/preview/<base>/tabs-example?style=vega`

## Variants and states

Glass list shell + frosted active/selected trigger (Base/Radix/Aria).

## Screenshots

| File | Capture |
| --- | --- |
| `screenshots/overview-light-desktop.png` | Chrome headless, 1440×900, light |
| `screenshots/overview-dark-desktop.png` | Same, dark |
| `screenshots/selected-light-desktop.png` | Second tab selected |

## Verification results

- Preview HTTP 200 for applicable bases (base, radix, aria)
- Style maps / TSX inspected for glass utilities where applicable
- Safari / Firefox: skipped
- Clean consumer CLI init: not completed

## Limitations

- Forced reduced-transparency / high-contrast media not visually captured
