# Button group (glass)

## Sources

- UI: [`base/ui/button-group.tsx`](../../../apps/v4/registry/bases/base/ui/button-group.tsx), [`radix/ui/button-group.tsx`](../../../apps/v4/registry/bases/radix/ui/button-group.tsx), [`aria/ui/button-group.tsx`](../../../apps/v4/registry/bases/aria/ui/button-group.tsx)
- Styles: `cn-button-group-text`, `cn-button-group-separator` in [`apps/v4/registry/styles/style-*.css`](../../../apps/v4/registry/styles/)
- Demos: [`base/button-group-example.tsx`](../../../apps/v4/registry/bases/base/examples/button-group-example.tsx) (Radix/Aria equivalents)
- Preview: `/preview/<base>/button-group-example?style=vega`

## Variants and states

Orientations: horizontal (default), vertical. Subcomponents: `ButtonGroupText`, `ButtonGroupSeparator`. Demo covers basic groups, text prefix, separator/split, disabled children, input/select/dropdown compositions, nested groups, pagination, and vertical stacks. Child buttons/inputs inherit glass from their own conversions; group text uses subtle tint + blur; separators use `bg-glass-border`.

## Screenshots

| File | Capture |
| --- | --- |
| `screenshots/overview-light-desktop.png` | Chrome headless, 1440×900, light, full page of `button-group-example` |
| `screenshots/overview-dark-desktop.png` | Same, dark class on `html`/`body` |
| `screenshots/focus-visible-light.png` | Tab focus lands on a grouped `[data-slot=button]` |

## Verification results

- Previews HTTP 200 for base, radix, aria
- Keyboard: programmatic Tab focus reaches grouped buttons (Chrome)
- Registry style build: `pnpm --filter=v4 registry:build --style all` succeeded; generated `styles/*/ui/button-group.tsx` includes glass utilities
- Installable JSON: `pnpm --filter=v4 registry:build --registry base-vega`; inspected `public/r/styles/base-vega/button-group.json` for inlined glass classes (`bg-glass-tint-subtle`, `shadow-glass`, `bg-glass-border`)
- Safari / Firefox / forced reduced-transparency media: skipped (environment)
- Clean consumer CLI init with theme CSS vars: not completed (same Gate 2 residual as prototype set)

## Limitations

- Hover/active verified as interactive demo capability, not separate static frames for every composition
- Aria disabled demos use `isDisabled`; Base/Radix use `disabled`
- Nested selects/dropdowns inside groups still use unconverted overlay surfaces until those components migrate
