# Sheet (glass)

## Sources

- UI: `apps/v4/registry/bases/*/ui/sheet.tsx` (where present)
- Styles: `cn-sheet-overlay`, `cn-sheet-content` in `apps/v4/registry/styles/style-*.css`
- Demo: `/preview/<base>/sheet-example?style=vega`

## Variants and states

Overlay + sliding panel frosted like drawer/dialog.

## Screenshots

| File | Capture |
| --- | --- |
| `screenshots/overview-light-desktop.png` | Chrome headless, 1440×900, light |
| `screenshots/overview-dark-desktop.png` | Same, dark |
| `screenshots/open-light-desktop.png` | Opened sheet panel |

## Verification results

- Preview HTTP 200 for applicable bases (base, radix, aria)
- Installable `base-vega/sheet.json` inspected for glass utilities where applicable
- Safari / Firefox: skipped
- Clean consumer CLI init: not completed

## Limitations

- Forced reduced-transparency / high-contrast media not visually captured
