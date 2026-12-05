# Popover (glass)

## Sources

- UI: `apps/v4/registry/bases/*/ui/popover.tsx` (where present)
- Styles: `cn-popover-content` (+ Aria) in `apps/v4/registry/styles/style-*.css`
- Demo: `/preview/<base>/popover-example?style=vega`

## Variants and states

Frosted panel like other overlays.

## Screenshots

| File | Capture |
| --- | --- |
| `screenshots/overview-light-desktop.png` | Chrome headless, 1440×900, light |
| `screenshots/overview-dark-desktop.png` | Same, dark |
| `screenshots/open-light-desktop.png` | Opened basic popover |

## Verification results

- Preview HTTP 200 for applicable bases (base, radix, aria)
- Installable `base-vega/popover.json` inspected for glass utilities where applicable
- Safari / Firefox: skipped
- Clean consumer CLI init: not completed

## Limitations

- Forced reduced-transparency / high-contrast media not visually captured
