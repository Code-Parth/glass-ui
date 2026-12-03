# Menubar (glass)

## Sources

- UI: `apps/v4/registry/bases/*/ui/menubar.tsx` (where present)
- Styles: `cn-menubar`, `cn-menubar-content` / `sub-content`, separator, trigger in `apps/v4/registry/styles/style-*.css`
- Demo: `/preview/<base>/menubar-example?style=vega`

## Variants and states

No Aria UI. Shell + menus frosted; trigger hover uses glass tint.

## Screenshots

| File | Capture |
| --- | --- |
| `screenshots/overview-light-desktop.png` | Chrome headless, 1440×900, light |
| `screenshots/overview-dark-desktop.png` | Same, dark |
| `screenshots/open-light-desktop.png` | Opened File (or first) menu |

## Verification results

- Preview HTTP 200 for applicable bases (base, radix (Aria n/a))
- Installable `base-vega/menubar.json` inspected for glass utilities where applicable
- Safari / Firefox: skipped
- Clean consumer CLI init: not completed

## Limitations

- Forced reduced-transparency / high-contrast media not visually captured
