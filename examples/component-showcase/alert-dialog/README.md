# Alert dialog (glass)

## Sources

- UI: [`base/ui/alert-dialog.tsx`](../../../apps/v4/registry/bases/base/ui/alert-dialog.tsx), [`radix/ui/alert-dialog.tsx`](../../../apps/v4/registry/bases/radix/ui/alert-dialog.tsx), [`aria/ui/alert-dialog.tsx`](../../../apps/v4/registry/bases/aria/ui/alert-dialog.tsx)
- Styles: `cn-alert-dialog-overlay`, `cn-alert-dialog-content`, `cn-alert-dialog-media`, Aria `*-aria` in [`apps/v4/registry/styles/style-*.css`](../../../apps/v4/registry/styles/)
- Demos: [`base/alert-dialog-example.tsx`](../../../apps/v4/registry/bases/base/examples/alert-dialog-example.tsx) (+ Radix/Aria)
- Preview: `/preview/<base>/alert-dialog-example?style=vega`

## Variants and states

Default/small sizes, media icon header, destructive actions, nested dialog composition. Overlay uses `glass-overlay` + blur; content uses stronger frost like `dialog`.

## Screenshots

| File | Capture |
| --- | --- |
| `screenshots/overview-light-desktop.png` | Chrome headless, closed triggers |
| `screenshots/overview-dark-desktop.png` | Same, dark |
| `screenshots/open-light-desktop.png` | Opened Default alert dialog |

## Verification results

- Previews HTTP 200 for base, radix, aria
- Open dialog screenshot confirms frosted panel over blurred backdrop
- Registry style + `base-vega` JSON include glass utilities
- Safari / Firefox: skipped

## Limitations

- Nested form/dialog compositions inherit glass only for converted dependencies
