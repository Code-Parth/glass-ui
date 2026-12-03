# Card (glass)

## Sources

- UI: [`base/ui/card.tsx`](../../../apps/v4/registry/bases/base/ui/card.tsx), [`radix/ui/card.tsx`](../../../apps/v4/registry/bases/radix/ui/card.tsx), [`aria/ui/card.tsx`](../../../apps/v4/registry/bases/aria/ui/card.tsx)
- Styles: `cn-card` in [`apps/v4/registry/styles/style-*.css`](../../../apps/v4/registry/styles/)
- Demos: [`base/card-example.tsx`](../../../apps/v4/registry/bases/base/examples/card-example.tsx) (+ Radix/Aria), glass backdrops in `glass-material-example`
- Preview: `/preview/<base>/card-example?style=vega`

## Variants and states

Sizes: default, sm. Composition slots unchanged. Glass material: tint, blur, border, bevel shadow with opaque fallbacks. No hover/focus on the card root itself.

## Screenshots

| File | Capture |
| --- | --- |
| `screenshots/overview-light-desktop.png` | Chrome headless, 1440×900, light |
| `screenshots/overview-dark-desktop.png` | Same, dark |

Textured/busy card surfaces: `_glass-material` screenshots.

## Verification results

- Preview HTTP 200 (base)
- Style build inlined glass utilities into generated card UI
- Safari / Firefox / forced reduced-transparency: skipped
- Clean consumer install: not completed

## Limitations

- Card example content still uses nested non-glass controls until those components are converted
