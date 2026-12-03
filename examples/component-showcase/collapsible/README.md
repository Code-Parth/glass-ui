# Collapsible (glass)

## Sources

- UI: [`base/ui/collapsible.tsx`](../../../apps/v4/registry/bases/base/ui/collapsible.tsx), [`radix/ui/collapsible.tsx`](../../../apps/v4/registry/bases/radix/ui/collapsible.tsx), [`aria/ui/collapsible.tsx`](../../../apps/v4/registry/bases/aria/ui/collapsible.tsx)
- Styles: `(none — behavior primitive)` in [`apps/v4/registry/styles/style-*.css`](../../../apps/v4/registry/styles/)
- Demos: [`base/collapsible-example.tsx`](../../../apps/v4/registry/bases/base/examples/collapsible-example.tsx) (+ Radix/Aria)
- Preview: `/preview/<base>/collapsible-example?style=vega`

## Variants and states

No surface styles; documented review only. Demo covers open/closed compositions.

## Screenshots

| File | Capture |
| --- | --- |
| `screenshots/overview-light-desktop.png` | Chrome headless, 1440×900, light |
| `screenshots/overview-dark-desktop.png` | Same, dark |

## Verification results

- Previews HTTP 200 for base, radix, aria
- Registry style build verified for applicable glass utilities
- Safari / Firefox / forced reduced-transparency: skipped
- Clean consumer CLI init: not completed

## Limitations

- Visual verification on Vega in Chrome only
