# Tooltip (glass)

## Sources

- UI: `apps/v4/registry/bases/*/ui/tooltip.tsx` (where present)
- Styles: `cn-tooltip-content` (+ Aria); UI uses inverted frosted mix for contrast in `apps/v4/registry/styles/style-*.css`
- Demo: `/preview/<base>/tooltip-example?style=vega`

## Variants and states

Keeps inverted (dark frosted / light text) for legibility with blur.

## Screenshots

| File | Capture |
| --- | --- |
| `screenshots/overview-light-desktop.png` | Chrome headless, 1440×900, light |
| `screenshots/overview-dark-desktop.png` | Same, dark |
| `screenshots/open-light-desktop.png` | Hovered tooltip trigger |

## Verification results

- Preview HTTP 200 for applicable bases (base, radix, aria)
- Installable `base-vega/tooltip.json` inspected for glass utilities where applicable
- Safari / Firefox: skipped
- Clean consumer CLI init: not completed

## Limitations

- Forced reduced-transparency / high-contrast media not visually captured
