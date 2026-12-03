# Sonner (glass)

## Sources

- UI: `apps/v4/registry/bases/*/ui/sonner.tsx` (where present)
- Styles: `cn-toast` + toaster CSS vars (`--glass-tint-strong`, `--glass-border`) in `apps/v4/registry/styles/style-*.css`
- Demo: `/preview/<base>/sonner-example?style=vega`

## Variants and states

Toast surfaces via cn-toast; Sonner theme vars point at glass tokens.

## Screenshots

| File | Capture |
| --- | --- |
| `screenshots/overview-light-desktop.png` | Chrome headless, 1440×900, light |
| `screenshots/overview-dark-desktop.png` | Same, dark |
| `screenshots/open-light-desktop.png` | Triggered toast notification |

## Verification results

- Preview HTTP 200 for applicable bases (base, radix, aria)
- Installable `base-vega/sonner.json` inspected for glass utilities where applicable
- Safari / Firefox: skipped
- Clean consumer CLI init: not completed

## Limitations

- Forced reduced-transparency / high-contrast media not visually captured
