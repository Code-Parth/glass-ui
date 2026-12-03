# Empty (glass)

## Sources

- UI: [`base/ui/empty.tsx`](../../../apps/v4/registry/bases/base/ui/empty.tsx), [`radix/ui/empty.tsx`](../../../apps/v4/registry/bases/radix/ui/empty.tsx), [`aria/ui/empty.tsx`](../../../apps/v4/registry/bases/aria/ui/empty.tsx)
- Styles: `cn-empty / cn-empty-media-icon` in [`apps/v4/registry/styles/style-*.css`](../../../apps/v4/registry/styles/)
- Demos: [`base/empty-example.tsx`](../../../apps/v4/registry/bases/base/examples/empty-example.tsx) (+ Radix/Aria)
- Preview: `/preview/<base>/empty-example?style=vega`

## Variants and states

Dashed glass panel and media icon frost.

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
