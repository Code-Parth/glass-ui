# Avatar (glass)

## Sources

- UI: [`base/ui/avatar.tsx`](../../../apps/v4/registry/bases/base/ui/avatar.tsx), [`radix/ui/avatar.tsx`](../../../apps/v4/registry/bases/radix/ui/avatar.tsx), [`aria/ui/avatar.tsx`](../../../apps/v4/registry/bases/aria/ui/avatar.tsx)
- Styles: `cn-avatar-fallback / cn-avatar-group-count` in [`apps/v4/registry/styles/style-*.css`](../../../apps/v4/registry/styles/)
- Demos: [`base/avatar-example.tsx`](../../../apps/v4/registry/bases/base/examples/avatar-example.tsx) (+ Radix/Aria)
- Preview: `/preview/<base>/avatar-example?style=vega`

## Variants and states

Fallback and group count use glass tint. Image/badge keep primary affordances. Demo covers sizes, groups, badges.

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
