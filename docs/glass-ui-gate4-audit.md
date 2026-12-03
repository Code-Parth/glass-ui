# Gate 4: composed experiences and other sources

Audit for the glass conversion on `docs/glass-ui-conversion`. Captures: `examples/component-showcase/_gate4/`.

## 1. Block inventory (Base / Radix / Aria)

Checklist mentioned “31” directories; the live trees each have **30** block directories with identical names across bases:

`dashboard-01`, `login-01`…`login-05`, `preview`, `preview-02`, `preview-03`, `sidebar-01`…`sidebar-16`, `signup-01`…`signup-05`.

| Base | Block dirs | TSX files |
| --- | --- | --- |
| base | 30 | 173 |
| radix | 30 | 185 |
| aria | 30 | 173 |

**Base-specific differences:** directory sets match. Radix has more TSX files inside some sidebars (extra composition files), not extra block products. No Aria-only or Base-only block names.

### Inherited glass vs custom surfaces

Blocks compose converted `ui/*` components (`Button`, `Card`, `Input`, `Field`, `Sidebar`, dialogs/menus, etc.), so frosted material arrives through those dependencies and shared `cn-*` style maps.

Custom classes still present in block sources (Base scan; Radix/Aria similar):

| Token pattern | Approx. hits (base) | Role |
| --- | --- | --- |
| `bg-muted` | 93 | Page / inset scaffolds, demo panels |
| `bg-sidebar` | 25 | Sidebar layout chrome (also glassified via `cn-sidebar-*` / TSX shell) |
| `bg-background` | 19 | Full-page wrappers |
| `bg-card` | 4 | Occasional local panels |
| `shadow-xs` | 1 | Legacy elevation |

**Decision for first glass release:** do **not** mass-rewrite block page scaffolds. UI-level glass is the product surface; page `bg-muted` / `bg-background` remain layout contrast. Optional block-scaffold glass pass is deferred (listed under Gate 5 remaining work).

### Verification

- HTTP 200 for representative blocks across base/radix/aria (`login-*`, `signup-*`, `dashboard-01`, `sidebar-01/07/16`, `preview*`) — 42/42 OK in this run.
- Chromium captures (light/dark) under `examples/component-showcase/_gate4/screenshots/` for `login-01`, `login-04`, `signup-01`, `dashboard-01`, `sidebar-01`, `sidebar-07`, `preview`.
- Nested dialogs/menus/forms inside blocks exercise already-converted overlays; no block-specific API changes required.

## 2. `new-york-v4` and other registries

| Source | Contents (approx.) | First-release scope |
| --- | --- | --- |
| `apps/v4/registry/bases/{base,radix,aria}` | Converted UI + blocks + examples | **In scope** |
| `apps/v4/registry/styles/style-*.css` | Shared glass `cn-*` maps | **In scope** |
| `apps/v4/registry/new-york-v4/` | Legacy parallel UI (~61), blocks (~27), charts (~70), examples (~239) | **Out of scope** — leave unchanged; do not migrate in this PR |
| Charts | Base-family `chart` UI converted; `new-york-v4/charts` deferred with that tree | Base chart **in**; NY charts **out** |

Rationale: glass work targets the multi-base (`base`/`radix`/`aria`) + style-map pipeline. Migrating `new-york-v4` would duplicate effort and confuse distribution until naming/publish decisions land.

## 3. Docs, themes, templates, fixtures

| Area | Finding | Action |
| --- | --- | --- |
| Docs site (`apps/v4`) | Uses `glass-tokens.css` via `globals.css` | Keep |
| Templates (`templates/*`) | Consumer `globals.css` / `index.css` lack `--glass-*` | Document required snippet (`docs/glass-ui-consumer-theme.md`); no template rewrite until distribution choice |
| `packages/tests` fixtures | Install paths work with local `base-vega` JSON (Gate 3) | Same theme-var requirement |
| Theme config | Semantic tokens live in app theme + glass overlay vars | No old solid-only assumption changes beyond glass docs |

## 4. Generated artifacts vs authored sources

After `pnpm --filter=v4 registry:build --style all` (Gate 3) and ongoing builds:

- `validate:registries` passed.
- Inspected installable `public/r/styles/base-vega/{button,card,dialog,sidebar,tabs}.json` — glass utilities present (`glass-tint`, `glass-border`, blur, shadows) matching authored style maps / TSX inlining.
- Generated `apps/v4/styles/` remains gitignored build output; sources of truth are `registry/styles/style-*.css` and `registry/bases/*/ui`.

## Outcome

Gate 4 complete for audit + scope decisions + representative verification. Block scaffold restyle and `new-york-v4` migration explicitly deferred.
