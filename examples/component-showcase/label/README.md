# Label (glass)

## Sources

- UI: [`base/ui/label.tsx`](../../../apps/v4/registry/bases/base/ui/label.tsx), [`radix/ui/label.tsx`](../../../apps/v4/registry/bases/radix/ui/label.tsx), [`aria/ui/label.tsx`](../../../apps/v4/registry/bases/aria/ui/label.tsx)
- Styles: `cn-label` / `cn-label-aria` in [`apps/v4/registry/styles/style-*.css`](../../../apps/v4/registry/styles/)
- Demos: [`base/label-example.tsx`](../../../apps/v4/registry/bases/base/examples/label-example.tsx) (+ Radix/Aria)
- Preview: `/preview/<base>/label-example?style=vega`

## Variants and states

Typography-only control: no glass surface applied (documented review). Demo covers checkbox pairing, input pairing, disabled field (`data-disabled` + peer/disabled opacity), and textarea pairing. Focus and invalid states live on associated controls, not the label.

## Screenshots

| File | Capture |
| --- | --- |
| `screenshots/overview-light-desktop.png` | Chrome headless, 1440×900, light |
| `screenshots/overview-dark-desktop.png` | Same, dark |

## Verification results

- Previews HTTP 200 for base, radix, aria
- Disabled opacity path exercised via field `data-disabled` demo
- No registry style map change required for glass (no fill/blur/border surface)
- Safari / Firefox: skipped

## Limitations

- Associated inputs/checkboxes/textareas show glass only where those components are already converted
- Clickable field-label card surfaces are owned by `field` (`cn-field-label`), not `label`
