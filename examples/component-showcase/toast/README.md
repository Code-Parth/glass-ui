# Toast (glass)

## Sources

- UI: `apps/v4/registry/bases/*/ui/toast.tsx` (where present)
- Styles: `cn-toast` + Base UI toast root glass utilities in `apps/v4/registry/styles/style-*.css`
- Demo: `/preview/<base>/toast-example?style=vega`

## Variants and states

Base UI only. Panel uses stronger frost.

## Screenshots

| File | Capture |
| --- | --- |
| `screenshots/overview-light-desktop.png` | Chrome headless, 1440×900, light |
| `screenshots/overview-dark-desktop.png` | Same, dark |
| `screenshots/open-light-desktop.png` | Triggered toast |

## Verification results

- Preview HTTP 200 for applicable bases (base (Radix/Aria n/a))
- Installable `base-vega/toast.json` inspected for glass utilities where applicable
- Safari / Firefox: skipped
- Clean consumer CLI init: not completed

## Limitations

- Forced reduced-transparency / high-contrast media not visually captured
