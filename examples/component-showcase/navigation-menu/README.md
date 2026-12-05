# Navigation menu (glass)

## Sources

- UI: `apps/v4/registry/bases/*/ui/navigation-menu.tsx` (where present)
- Styles: `cn-navigation-menu-viewport` / `popup` / `content` / `trigger` in `apps/v4/registry/styles/style-*.css`
- Demo: `/preview/<base>/navigation-menu-example?style=vega`

## Variants and states

No Aria UI. Viewport/popup frosted; non-viewport content glassified.

## Screenshots

| File | Capture |
| --- | --- |
| `screenshots/overview-light-desktop.png` | Chrome headless, 1440×900, light |
| `screenshots/overview-dark-desktop.png` | Same, dark |
| `screenshots/open-light-desktop.png` | Opened primary nav trigger panel |

## Verification results

- Preview HTTP 200 for applicable bases (base, radix (Aria n/a))
- Installable `base-vega/navigation-menu.json` inspected for glass utilities where applicable
- Safari / Firefox: skipped
- Clean consumer CLI init: not completed

## Limitations

- Forced reduced-transparency / high-contrast media not visually captured
