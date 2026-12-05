# Field (glass)

## Sources

- UI: [`base/ui/field.tsx`](../../../apps/v4/registry/bases/base/ui/field.tsx), [`radix/ui/field.tsx`](../../../apps/v4/registry/bases/radix/ui/field.tsx), [`aria/ui/field.tsx`](../../../apps/v4/registry/bases/aria/ui/field.tsx)
- Styles: `cn-field-label` (choice-card surface) in [`apps/v4/registry/styles/style-*.css`](../../../apps/v4/registry/styles/); separator chip uses `bg-glass-opaque` in the UI sources
- Demos: [`base/field-example.tsx`](../../../apps/v4/registry/bases/base/examples/field-example.tsx) (+ Radix/Aria)
- Preview: `/preview/<base>/field-example?style=vega`

## Variants and states

Layout orientations: vertical, horizontal, responsive. Subcomponents: FieldSet, FieldLegend, FieldGroup, FieldLabel, FieldTitle, FieldDescription, FieldSeparator, FieldError, FieldContent. Demo covers input/textarea/select/native-select/checkbox/radio/switch/slider/OTP compositions plus invalid and disabled fields. Nested `FieldLabel` choice cards receive glass tint, blur, border and fallbacks; checked selection keeps primary tint affordance.

## Screenshots

| File | Capture |
| --- | --- |
| `screenshots/overview-light-desktop.png` | Chrome headless, 1440×900, light, full page |
| `screenshots/overview-dark-desktop.png` | Same, dark |

## Verification results

- Previews HTTP 200 for base, radix, aria
- Registry style build: `pnpm --filter=v4 registry:build --style all` succeeded; generated field UI inlines glass utilities
- Installable JSON: `pnpm --filter=v4 registry:build --registry base-vega`; inspected `public/r/styles/base-vega/field.json` for glass classes
- Safari / Firefox / forced reduced-transparency: skipped
- Clean consumer CLI init: not completed

## Limitations

- Nested controls (checkbox, radio, switch, select, slider, OTP, textarea) only show glass where those components are already converted
- Choice-card glass appears when `FieldLabel` wraps a nested `Field`; plain labels remain typography-only
