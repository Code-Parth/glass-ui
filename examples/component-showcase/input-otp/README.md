# Input OTP (glass)

## Sources

- UI: [`base/ui/input-otp.tsx`](../../../apps/v4/registry/bases/base/ui/input-otp.tsx), [`radix/ui/input-otp.tsx`](../../../apps/v4/registry/bases/radix/ui/input-otp.tsx), [`aria/ui/input-otp.tsx`](../../../apps/v4/registry/bases/aria/ui/input-otp.tsx)
- Styles: `cn-input-otp-slot` in [`apps/v4/registry/styles/style-*.css`](../../../apps/v4/registry/styles/)
- Demos: [`base/input-otp-example.tsx`](../../../apps/v4/registry/bases/base/examples/input-otp-example.tsx) (+ Radix/Aria)
- Preview: `/preview/<base>/input-otp-example?style=vega`

## Variants and states

Slot groups with separators, digit/alphanumeric patterns, 4- and 6-digit lengths. Demo covers disabled and invalid (`aria-invalid`) slots plus form composition. Slots use subtle glass tint + blur; active/invalid rings retained.

## Screenshots

| File | Capture |
| --- | --- |
| `screenshots/overview-light-desktop.png` | Chrome headless, 1440×900, light |
| `screenshots/overview-dark-desktop.png` | Same, dark |

## Verification results

- Previews HTTP 200 for base, radix, aria
- Registry style + `base-vega` JSON include glass utilities on slots
- Safari / Firefox: skipped

## Limitations

- Caret blink animation unchanged; reduced-motion not specially retuned for OTP
