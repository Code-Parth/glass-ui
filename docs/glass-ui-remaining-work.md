# Glass UI — remaining work after Gates 0–5

Status check of **documentation completeness** and **surfaces still not glass**.

## Already converted (checklist)

All **64** inventory components under `apps/v4/registry/bases/{base,radix,aria}/ui` are marked done (with `n/a` where a base has no file). Showcases exist under `examples/component-showcase/<component>/`.

Shared material lives in:

- `apps/v4/app/glass-tokens.css`
- `apps/v4/registry/styles/style-*.css`
- Internal docs: `docs/glass-ui-*.md`

## Documentation gaps (user-facing)

There is **no glass section in the public docs site** (`apps/v4/content/docs`).

| Doc area | Today | Gap |
| --- | --- | --- |
| Installation | Standard shadcn install | No glass token / style (`vega` + glass) install steps |
| Theming (`(root)/theming.mdx`) | Classic semantic tokens only | No `--glass-*` table, blur, or fallback variants |
| Dark mode | Class strategy only | No note that dark glass tint matches background |
| Component MDX | Behavior/API focused | No glass appearance notes |
| Changelog | One unrelated “glass” mention in luma changelog | No glass migration entry |
| Internal only | `docs/glass-ui-consumer-theme.md`, conversion/checklist/gates | Not linked from `/docs` nav (`meta.json`) |

**To make docs “complete” for glass consumers, add at least:**

1. `/docs` page (or theming subsection) for glass tokens + copy from `docs/glass-ui-consumer-theme.md`
2. Installation note: use glass-enabled style (e.g. `base-vega`), set `components.json` style accordingly, import glass CSS vars
3. Optional: short “Glass UI” get-started page in `(root)/meta.json`
4. Changelog entry for the conversion

## Elements still needing glass conversion

### A. Docs / marketing site chrome (high impact on “does the site look glass?”)

~**45** files under `apps/v4/components/` still import `@/registry/new-york-v4/ui/*` (non-glass), including:

`command-menu`, `docs-sidebar`, `docs-breadcrumb`, `docs-toc`, `docs-copy-page`, `site-header`, `mobile-nav`, `theme-customizer`, `block-viewer`, chart tooling, copy buttons, etc.

Also hard-coded `bg-background` / `bg-muted` / `bg-card` in several of those shells.

**Convert by:** point imports to `bases/base` (or active docs base) + glass style maps, or re-skin local chrome with glass tokens.

### B. Block page scaffolds (deferred Gate 4)

30 block dirs × 3 bases. UI inside blocks already inherits glass; many pages still use `bg-muted` / `bg-background` wrappers (~93 `bg-muted` hits in base blocks alone).

**Optional polish:** restyle scaffolds to `bg-glass-tint-*` where they are decorative surfaces.

### C. `new-york-v4` registry (explicitly out of first release)

~61 UI, ~27 blocks, ~70 charts, ~239 examples — **unchanged / non-glass**. Site chrome still depends on this tree heavily.

### D. Templates & fixtures

`templates/*` globals lack `--glass-*`. Documented only; not injected.

### E. Verification leftovers

- Safari / Firefox
- `pnpm --filter=v4 typecheck` (OOM under default heap)
- Forced `prefers-reduced-transparency` / `prefers-contrast` screenshots
- Package/registry naming + publish (not requested)

## Suggested next conversion order

1. **Public glass docs** (theming + install) — unblocks consumers locally  
2. **Docs site chrome** (`command-menu`, header, docs sidebar/toc) — site reads as glass  
3. **Remaining `apps/v4/components` off `new-york-v4`**  
4. **Block scaffolds** (batch script)  
5. **`new-york-v4` / charts** only if that registry stays in distribution  

## Quick local check

```sh
pnpm build:packages && pnpm --filter=v4 dev
# Glass registry demos:
open http://localhost:4000/preview/base/button-example?style=vega
# Docs site still largely New York chrome:
open http://localhost:4000/docs
```
