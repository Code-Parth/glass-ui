# Attachment (glass)

## Sources

- UI: `apps/v4/registry/bases/*/ui/attachment.tsx` (where present)
- Styles: `cn-attachment*` / TSX glass shell in `apps/v4/registry/styles/style-*.css`
- Demo: `/preview/<base>/attachment-example?style=vega`

## Variants and states

Frosted card shell via TSX + glass media tile (`cn-attachment-media`).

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
