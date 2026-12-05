# Glass UI consumer theme

Installed glass components inline Tailwind utilities that reference CSS variables and custom variants. Add the following to the consumer theme CSS (for example `app/globals.css`) **in addition to** normal shadcn theme tokens.

Copy from `apps/v4/app/glass-tokens.css`, or paste:

```css
@custom-variant reduced-transparency (@media (prefers-reduced-transparency: reduce));
@custom-variant contrast-more (@media (prefers-contrast: more));

@theme inline {
  --color-glass-tint: var(--glass-tint);
  --color-glass-tint-strong: var(--glass-tint-strong);
  --color-glass-tint-subtle: var(--glass-tint-subtle);
  --color-glass-border: var(--glass-border);
  --color-glass-highlight: var(--glass-highlight);
  --color-glass-opaque: var(--glass-opaque);
  --color-glass-overlay: var(--glass-overlay);
  --blur-glass: var(--glass-blur);
  --blur-glass-strong: var(--glass-blur-strong);
  --shadow-glass: var(--glass-shadow-surface);
  --shadow-glass-raised: var(--glass-shadow-raised);
}

:root {
  --glass-tint: oklch(1 0 0 / 0.52);
  --glass-tint-strong: oklch(1 0 0 / 0.72);
  --glass-tint-subtle: oklch(1 0 0 / 0.28);
  --glass-border: oklch(0.55 0.02 230 / 0.32);
  --glass-highlight: oklch(1 0 0 / 0.62);
  --glass-opaque: oklch(0.99 0.005 230);
  --glass-overlay: oklch(0.35 0.02 250 / 0.28);
  --glass-blur: 14px;
  --glass-blur-strong: 22px;
  --glass-shadow-surface:
    0 0.5px 1px oklch(0.35 0.03 230 / 0.14),
    0 6px 16px oklch(0.4 0.03 230 / 0.1),
    inset 0 1px 0 oklch(1 0 0 / 0.55),
    inset 0 -1px 0 oklch(0.55 0.02 230 / 0.12);
  --glass-shadow-raised:
    0 0.5px 1px oklch(0.35 0.03 230 / 0.16),
    0 8px 20px oklch(0.4 0.03 230 / 0.12),
    inset 0 1px 0 oklch(1 0 0 / 0.65),
    inset 0 -1px 0 oklch(0.55 0.02 230 / 0.14);
}

.dark {
  --glass-tint: oklch(0.145 0 0 / 0.28);
  --glass-tint-strong: oklch(0.145 0 0 / 0.48);
  --glass-tint-subtle: oklch(0.145 0 0 / 0.14);
  --glass-border: oklch(1 0 0 / 0.16);
  --glass-highlight: oklch(1 0 0 / 0.22);
  --glass-opaque: oklch(0.145 0 0);
  --glass-overlay: oklch(0 0 0 / 0.48);
  --glass-shadow-surface:
    0 0.5px 1px oklch(0 0 0 / 0.35),
    0 8px 22px oklch(0 0 0 / 0.28),
    inset 0 1px 0 oklch(1 0 0 / 0.18),
    inset 0 -1px 0 oklch(0 0 0 / 0.25);
  --glass-shadow-raised:
    0 0.5px 1px oklch(0 0 0 / 0.4),
    0 10px 28px oklch(0 0 0 / 0.32),
    inset 0 1px 0 oklch(1 0 0 / 0.22),
    inset 0 -1px 0 oklch(0 0 0 / 0.3);
}
```

## Install tips

1. Init / add components from the glass-enabled registry style (for example `base-vega` or `ui-sdk-vega`), not a non-glass legacy style, so `button` and peers keep frosted variants.
2. Prefer `style: "vega"` (or the chosen glass style) in `components.json` when adding from local JSON so the CLI does not remap to New York solids.
3. Without these variables, utilities like `bg-glass-tint` fall back poorly; blur still gates on `supports-backdrop-filter`.
4. For the **UI SDK** base, keep `@layer ui-sdk;` as the first line of the consumer CSS (before `@import "tailwindcss"`), and install `@ui-sdk/react` + `@ui-sdk/core`.

See also `docs/glass-ui-conversion.md` and Gate 5 notes in `docs/glass-ui-gate5-release.md`.
