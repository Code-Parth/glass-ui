# Kbd (glass)

## Sources

- UI: [`base/ui/kbd.tsx`](../../../apps/v4/registry/bases/base/ui/kbd.tsx), [`radix/ui/kbd.tsx`](../../../apps/v4/registry/bases/radix/ui/kbd.tsx), [`aria/ui/kbd.tsx`](../../../apps/v4/registry/bases/aria/ui/kbd.tsx)
- Styles: `cn-kbd` in [`apps/v4/registry/styles/style-*.css`](../../../apps/v4/registry/styles/)
- Demos: [`base/kbd-example.tsx`](../../../apps/v4/registry/bases/base/examples/kbd-example.tsx) (+ Radix/Aria)
- Preview: `/preview/<base>/kbd-example?style=vega`

## Variants and states

Keyboard key chips use subtle glass tint.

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
