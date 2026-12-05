# Hover card (glass)

## Sources

- UI: `apps/v4/registry/bases/*/ui/hover-card.tsx` (where present)
- Styles: `cn-hover-card-content` (+ Aria) in `apps/v4/registry/styles/style-*.css`
- Demo: `/preview/<base>/hover-card-example?style=vega`

## Variants and states

Open on pointer hover; frosted popover panel.

## Screenshots

| File | Capture |
| --- | --- |
| `screenshots/overview-light-desktop.png` | Chrome headless, 1440×900, light |
| `screenshots/overview-dark-desktop.png` | Same, dark |
| `screenshots/open-light-desktop.png` | Hovered trigger showing card content |

## Verification results

- Preview HTTP 200 for applicable bases (base, radix, aria)
- Installable `base-vega/hover-card.json` inspected for glass utilities where applicable
- Safari / Firefox: skipped
- Clean consumer CLI init: not completed

## Limitations

- Forced reduced-transparency / high-contrast media not visually captured
