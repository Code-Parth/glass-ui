# Dialog (glass)

## Sources

- UI: [`base/ui/dialog.tsx`](../../../apps/v4/registry/bases/base/ui/dialog.tsx), [`radix/ui/dialog.tsx`](../../../apps/v4/registry/bases/radix/ui/dialog.tsx), [`aria/ui/dialog.tsx`](../../../apps/v4/registry/bases/aria/ui/dialog.tsx)
- Styles: `cn-dialog-overlay`, `cn-dialog-content`, and Aria `cn-dialog-*-aria` in [`apps/v4/registry/styles/style-*.css`](../../../apps/v4/registry/styles/)
- Demos: [`base/dialog-example.tsx`](../../../apps/v4/registry/bases/base/examples/dialog-example.tsx) (+ Radix/Aria), open state also in `glass-material-example`
- Preview: `/preview/<base>/dialog-example?style=vega`

## Variants and states

Open/closed with animations retained. Overlay uses `glass-overlay` + blur; content uses stronger frost. Close button and form compositions unchanged. Base uses `render` trigger API; Radix `asChild`; Aria wraps trigger + dialog.

## Screenshots

| File | Capture |
| --- | --- |
| `screenshots/overview-light-desktop.png` | Chrome headless, closed triggers on example page |
| `screenshots/overview-dark-desktop.png` | Same, dark |
| `screenshots/open-light-desktop.png` | Opened from `glass-material-example` |

## Verification results

- Preview HTTP 200 (base)
- Open dialog screenshot confirms frosted panel over blurred backdrop
- Safari / Firefox / forced reduced-transparency: skipped
- Clean consumer install: not completed

## Limitations

- Nested form controls inside dialogs inherit glass only where those components are converted
