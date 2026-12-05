# Select (glass)

## Sources

- UI: `apps/v4/registry/bases/*/ui/select.tsx` (where present)
- Styles: `cn-select-trigger`, `cn-select-content` (+ Aria), separator in `apps/v4/registry/styles/style-*.css`
- Demo: `/preview/<base>/select-example?style=vega`

## Variants and states

Trigger uses field glass; popup uses stronger frost + shared menu translucent.

## Screenshots

| File | Capture |
| --- | --- |
| `screenshots/overview-light-desktop.png` | Chrome headless, 1440×900, light |
| `screenshots/overview-dark-desktop.png` | Same, dark |
| `screenshots/open-light-desktop.png` | Opened select listbox |

## Verification results

- Preview HTTP 200 for applicable bases (base, radix, aria)
- Installable `base-vega/select.json` inspected for glass utilities where applicable
- Safari / Firefox: skipped
- Clean consumer CLI init: not completed

## Limitations

- Forced reduced-transparency / high-contrast media not visually captured
