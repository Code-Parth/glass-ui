# Gate 5: release readiness

Preparation record for the glass conversion. **Do not publish** until explicitly requested.

## 1. Release scope (freeze)

### In scope (this conversion)

- Semantic glass tokens: `apps/v4/app/glass-tokens.css`
- Shared style maps: `apps/v4/registry/styles/style-*.css`
- UI components under `apps/v4/registry/bases/{base,radix,aria,ui-sdk}/ui` per checklist Sections 1–6 (UI SDK inherits shared glass style maps)
- Composed blocks that inherit those UI components (verified Gate 4; scaffolds glassified including UI SDK previews)
- Showcases: `examples/component-showcase/`
- Verification: Gates 3–4 docs

### Explicitly deferred

| Item | Owner / note |
| --- | --- |
| Safari / Firefox visual sign-off | Needs those browsers |
| Full `tsc` typecheck green under default heap | Re-run with larger Node heap before tag |
| Block page scaffold mass restyle (`bg-muted` → glass) | Done (remaining-work pass) |
| `apps/v4/registry/new-york-v4/**` | Out of first glass release |
| Template globals auto-injection of glass tokens | After distribution URL/name decision |
| Public package rename / registry URL | Still open |
| Whether Aria ships in v1 | Still open (code converted; publish choice separate) |
| Optional SVG refraction | Deferred per conversion plan |
| Actual npm/registry publish | **Only when explicitly requested** |

## 2. Documentation

| Doc | Purpose |
| --- | --- |
| `docs/glass-ui-conversion.md` | Plan + working decisions |
| `docs/glass-ui-migration-checklist.md` | Tracker |
| `docs/glass-ui-consumer-theme.md` | Install theme tokens / variants |
| `docs/glass-ui-gate3-verification.md` | Batch verification |
| `docs/glass-ui-gate4-audit.md` | Blocks / other sources |
| This file | Release readiness |

### Accessibility / fallbacks expectations

- Keyboard and semantics follow existing primitives (unchanged APIs).
- `supports-backdrop-filter` gates blur; `reduced-transparency` / `contrast-more` force opaque surfaces.
- Tooltips keep inverted frosted chrome for contrast.
- Dark glass tint matches page background (transparent read).

### Base support

- Base UI and Radix: primary targets, kept aligned.
- Aria: converted where files exist; release inclusion TBD.
- UI SDK: **component glass done** (shared `cn-*` maps + TSX/style-map parity). Preview toaster + `glass-material` / `toast` examples added for verification. Full Chromium capture suite for UI SDK still **pending** (capture scripts default to Base). Release inclusion TBD (`@ui-sdk/react` / `@ui-sdk/core`, `@layer ui-sdk` in consumer CSS).
- Missing: Aria `menubar` / `navigation-menu`; Radix+Aria `toast`.

## 3. Checks run (this environment)

| Check | Result |
| --- | --- |
| `pnpm --filter=v4 registry:build --style all` | Pass (Gate 3) |
| `pnpm --filter=v4 validate:registries` | Pass |
| `pnpm --filter=v4 lint` | Pass (raised heap) |
| `pnpm --filter=v4 typecheck` | Fail OOM — skipped for gate close; must clear before publish |
| Clean fixture CLI install (`base-vega` JSON) | Pass with `style: "vega"`; theme vars still required |
| Chromium desktop + mobile samples | Pass (Gates 3–4) |
| Safari / Firefox | Skipped |

## 4. Visual consistency review

- Representative component showcases exist per converted component.
- Gate 3 nested overlays + Gate 4 block captures reviewed in Chromium.
- Responsive: 390×844 samples for key components; block mobile pass not exhaustive.
- Contrast: glass borders + opaque fallbacks; forced `prefers-contrast` / `prefers-reduced-transparency` media not screenshot-captured.

## 5. Versioning, naming, publishing

| Topic | Decision |
| --- | --- |
| Versioning | No version bump or tag in this PR |
| Package / registry name | Open — keep converting in place |
| Licensing | MIT unchanged; cursor reference remains attributed copy |
| Upstream sync | Continue tracking upstream shadcn; glass lives in style maps + tokens |
| Publishing procedure | Rebuild registries → validate → consumer theme doc → Safari/Firefox → typecheck → publish **only on explicit request** |

## Outcome

Gate 5 checklist items completed as **release preparation** with documented deferrals. Repository is not published from this work.
