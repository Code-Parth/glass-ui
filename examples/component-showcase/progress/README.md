# Progress (glass)

## Sources

- UI: [`base/ui/progress.tsx`](../../../apps/v4/registry/bases/base/ui/progress.tsx), [`radix/ui/progress.tsx`](../../../apps/v4/registry/bases/radix/ui/progress.tsx), [`aria/ui/progress.tsx`](../../../apps/v4/registry/bases/aria/ui/progress.tsx)
- Styles: `cn-progress / cn-progress-track` in [`apps/v4/registry/styles/style-*.css`](../../../apps/v4/registry/styles/)
- Demos: [`base/progress-example.tsx`](../../../apps/v4/registry/bases/base/examples/progress-example.tsx) (+ Radix/Aria)
- Preview: `/preview/<base>/progress-example?style=vega`

## Variants and states

Track uses glass tint; indicator stays primary.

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
