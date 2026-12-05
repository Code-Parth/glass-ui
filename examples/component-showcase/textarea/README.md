# Textarea (glass)

## Sources

- UI: [`base/ui/textarea.tsx`](../../../apps/v4/registry/bases/base/ui/textarea.tsx), [`radix/ui/textarea.tsx`](../../../apps/v4/registry/bases/radix/ui/textarea.tsx), [`aria/ui/textarea.tsx`](../../../apps/v4/registry/bases/aria/ui/textarea.tsx)
- Styles: `cn-textarea` in [`apps/v4/registry/styles/style-*.css`](../../../apps/v4/registry/styles/)
- Demos: [`base/textarea-example.tsx`](../../../apps/v4/registry/bases/base/examples/textarea-example.tsx) (+ Radix/Aria)
- Preview: `/preview/<base>/textarea-example?style=vega`

## Variants and states

Basic, labeled, with description, invalid, and disabled. Glass field uses subtle tint + blur with opaque fallbacks; focus and invalid rings preserved.

## Screenshots

| File | Capture |
| --- | --- |
| `screenshots/overview-light-desktop.png` | Chrome headless, 1440×900, light |
| `screenshots/overview-dark-desktop.png` | Same, dark |

## Verification results

- Previews HTTP 200 for base, radix, aria
- Registry style + `base-vega` JSON include glass utilities
- Safari / Firefox: skipped

## Limitations

- Sera underline-border heritage may still interact with glass border utilities; visual check was on Vega
