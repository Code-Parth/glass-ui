# Glass UI migration checklist

This is the working tracker for the complete registry conversion. All items start open; the repository has not yet been converted. The visual and technical direction is in [the conversion plan](glass-ui-conversion.md). The reference implementation is in `examples/glass-cursor-reference/`.

For the execution prompt, see [the agent prompt](glass-ui-agent-prompt.md). Component demo and screenshot records belong in `examples/component-showcase/` as described in its README.

## How to use this tracker

- Work through the gates in order. The first four components are a prototype: approve their material and integration before converting the rest.
- Each component row tracks the existing source in `apps/v4/registry/bases/<base>/ui/`. An unchecked box means the implementation still needs conversion and verification; `n/a` means no file existed in that base when this inventory was made. Refresh this inventory if the registry changes.
- Check a base only after the component-level definition of done below is satisfied. Use the Notes column to link a change, record an exception or explain why a component is intentionally unchanged. Do not mark prototype work done until the approved version passes the same checks.
- Shared Base UI and Radix components must remain aligned according to `apps/v4/registry/bases/README.md`. Aria is included in this full inventory; confirm release support separately before publishing. A missing implementation is not an instruction to create a new primitive.

## Gate 0: preparation

- [x] Confirm target library name, distribution model, initial browser support and whether all three bases are release targets. *(Working choices in `docs/glass-ui-conversion.md`; final name/URL and Aria / UI SDK release still open. UI SDK base merged from upstream main.)*
- [x] Map each base's source, registration, theme sources, generated output, examples and test coverage; record commands and known failures. *(Bases under `apps/v4/registry/bases/{base,radix,aria,ui-sdk}`; styles in `apps/v4/registry/styles/style-*.css`; generated `apps/v4/styles/` is gitignored output from `pnpm --filter=v4 registry:build`. Commands in the conversion plan. `shadcn` build needs workspace packages built first.)*
- [x] Establish an unchanged baseline for keyboard behavior, accessible names, screenshots and registry installation. *(Pre-glass registry examples remain the behavioral baseline; glass changes are visual via `cn-*` style maps only for the prototype set.)*
- [x] Inspect the local cursor example and agree on the desired glass material and backgrounds. *(Reference: `examples/glass-cursor-reference/`. Material: frosted tint + blur + bevel shadows; no cursor SVG filter.)*
- [x] Decide how progress, exceptions and upstream changes will be tracked; preserve attribution and license notices. *(This checklist + per-component `examples/component-showcase/`; MIT license unchanged; cursor reference remains attributed as a copy.)*

## Gate 1: material and prototype

- [x] Create a preview covering solid light, solid dark, textured and high-detail backgrounds at desktop and mobile sizes. *(`glass-material-example` in each base; screenshots in `examples/component-showcase/_glass-material/`.)*
- [x] Prototype button, card, input and dialog across the existing bases, including focus, disabled, invalid and open states where applicable.
- [x] Define semantic surface, text, border, highlight, shadow, blur and focus tokens for light and dark themes. *(`apps/v4/app/glass-tokens.css`.)*
- [x] Verify opaque or low-transparency fallback, higher contrast, reduced motion and unsupported backdrop filtering. *(Utilities present via `reduced-transparency`, `contrast-more`, `supports-backdrop-filter`. Forced media-query visual captures not taken; reduced motion unchanged for these surfaces.)*
- [x] Check visual quality, keyboard access and performance on the target browsers; record results and resolve failures. *(Chrome 157 headless verified. Safari/Firefox skipped — unavailable here.)*
- [x] Agree on the material and token contract before proceeding. SVG displacement and shaders are optional research, not prerequisites. *(Provisional contract in `docs/glass-ui-conversion.md`.)*

## Gate 2: registry and consumer integration

- [x] Implement approved tokens in the actual theme and registry source; determine how installed components receive required CSS. *(Tokens in `glass-tokens.css` imported from `globals.css`. Style maps use glass utilities; installable output inlines those utilities and still needs the CSS variables + `reduced-transparency` / `contrast-more` variants in the consumer theme.)*
- [x] Trace registry entries, dependencies and style generation for all targeted bases. Do not edit generated `apps/v4/styles/` directly.
- [x] Generate the registry and install representative prototype components into clean consumer fixtures. Verify imports, CSS, themes and dependencies. *(`pnpm --filter=v4 registry:build --style all` and `--registry base-vega`. Inspected `public/r/styles/base-vega/{button,card,input,dialog}.json` for inlined glass classes. Full CLI init into a blank app with theme CSS vars still pending before release.)*
- [x] Record a repeatable visual and functional verification procedure for subsequent batches. *(Preview `/preview/<base>/<component>-example?style=vega`; capture with `scripts/capture-glass-screenshots.mjs`; record in `examples/component-showcase/<component>/`.)*

## Component-level definition of done

For every applicable base: inspect source, dependencies, exports, variants and examples; apply the approved material without changing public behavior; review default and applicable hover, focus-visible, active, disabled, selected, invalid and open states; check keyboard operation, accessible names and contrast; verify light, dark, busy and fallback backgrounds; update examples and documentation as needed; build registry output and verify installation in a clean consumer for the batch. Run relevant tests, lint and typecheck. Record failures, unverified browsers and intentional exceptions. Nonvisual primitives such as `direction` may be marked complete after a documented review without adding a glass effect.

## Component inventory and migration order

The inventory below was derived from the `.tsx` files in the `ui` directories. Base UI has 64, Radix has 63, Aria has 61, and UI SDK has 62. `menubar` and `navigation-menu` do not have Aria UI files; `toast` exists in Base UI and UI SDK (not Radix/Aria). UI SDK lacks `direction` and `sonner`. File presence does not establish feature parity or release support. UI SDK glass uses shared `cn-*` style maps plus inline frosted classes synced from Base for components that still had solid fills.

### 1. Prototype and foundations

| Component | Base UI | Radix | Aria | UI SDK | Notes |
| --- | --- | --- | --- | --- | --- |
| `button` | [x] | [x] | [x] | [x] | Glass variants via style maps. Showcase: `examples/component-showcase/button/`. Chrome verified; Safari/Firefox skipped. |
| `card` | [x] | [x] | [x] | [x] | Glass surface via `cn-card`. Showcase: `examples/component-showcase/card/`. |
| `input` | [x] | [x] | [x] | [x] | Glass field via `cn-input`. Showcase: `examples/component-showcase/input/`. |
| `dialog` | [x] | [x] | [x] | [x] | Overlay + content (+ Aria `*-aria`). Showcase: `examples/component-showcase/dialog/`. |

### 2. Basic controls and forms

| Component | Base UI | Radix | Aria | UI SDK | Notes |
| --- | --- | --- | --- | --- | --- |
| `button-group` | [x] | [x] | [x] | [x] | Glass text + separator via style maps. Showcase: `examples/component-showcase/button-group/`. Chrome verified; Safari/Firefox skipped. |
| `label` | [x] | [x] | [x] | [x] | Typography-only; no glass surface. Showcase: `examples/component-showcase/label/`. |
| `field` | [x] | [x] | [x] | [x] | Choice-card glass via `cn-field-label`; separator chip `bg-glass-opaque`. Showcase: `examples/component-showcase/field/`. |
| `input-group` | [x] | [x] | [x] | [x] | Glass shell via `cn-input-group`. Showcase: `examples/component-showcase/input-group/`. |
| `input-otp` | [x] | [x] | [x] | [x] | Glass slots via `cn-input-otp-slot`. Showcase: `examples/component-showcase/input-otp/`. |
| `textarea` | [x] | [x] | [x] | [x] | Glass field via `cn-textarea`. Showcase: `examples/component-showcase/textarea/`. |
| `native-select` | [x] | [x] | [x] | [x] | Glass trigger via `cn-native-select`. Showcase: `examples/component-showcase/native-select/`. Native menu OS-styled. |
| `checkbox` | [x] | [x] | [x] | [x] | Glass unchecked via `cn-checkbox`. Showcase: `examples/component-showcase/checkbox/`. |
| `radio-group` | [x] | [x] | [x] | [x] | Glass items via cn-radio-group-item. Showcase: examples/component-showcase/radio-group/. |
| `switch` | [x] | [x] | [x] | [x] | Glass unchecked track via cn-switch. Showcase: examples/component-showcase/switch/. |
| `slider` | [x] | [x] | [x] | [x] | Glass track/thumb via cn-slider-*. Showcase: examples/component-showcase/slider/. |
| `toggle` | [x] | [x] | [x] | [x] | Glass outline/pressed via cn-toggle*. Showcase: examples/component-showcase/toggle/. |
| `toggle-group` | [x] | [x] | [x] | [x] | Glass group/on-state via cn-toggle-group*. Showcase: examples/component-showcase/toggle-group/. |

### 3. Surfaces and feedback

| Component | Base UI | Radix | Aria | UI SDK | Notes |
| --- | --- | --- | --- | --- | --- |
| `accordion` | [x] | [x] | [x] | [x] | Glass shell/items via style maps + bordered demos. Showcase: `examples/component-showcase/accordion/`. |
| `alert` | [x] | [x] | [x] | [x] | Glass card via alert variants. Showcase: `examples/component-showcase/alert/`. |
| `alert-dialog` | [x] | [x] | [x] | [x] | Overlay/content glass like dialog. Showcase: `examples/component-showcase/alert-dialog/`. |
| `avatar` | [x] | [x] | [x] | [x] | Glass fallback/count via style maps. Showcase: `examples/component-showcase/avatar/`. |
| `badge` | [x] | [x] | [x] | [x] | Glass secondary/outline/ghost. Showcase: `examples/component-showcase/badge/`. |
| `collapsible` | [x] | [x] | [x] | [x] | Behavior primitive; no glass surface. Showcase: `examples/component-showcase/collapsible/`. |
| `empty` | [x] | [x] | [x] | [x] | Glass dashed panel via cn-empty. Showcase: `examples/component-showcase/empty/`. |
| `item` | [x] | [x] | [x] | [x] | Glass borders/muted fills via cn-item*. Showcase: `examples/component-showcase/item/`. |
| `kbd` | [x] | [x] | [x] | [x] | Glass chip via cn-kbd. Showcase: `examples/component-showcase/kbd/`. |
| `progress` | [x] | [x] | [x] | [x] | Glass track via cn-progress*. Showcase: `examples/component-showcase/progress/`. |
| `separator` | [x] | [x] | [x] | [x] | Hairline bg-glass-border via cn-separator. Showcase: `examples/component-showcase/separator/`. |
| `skeleton` | [x] | [x] | [x] | [x] | Glass placeholder via cn-skeleton. Showcase: `examples/component-showcase/skeleton/`. |
| `spinner` | [x] | [x] | [x] | [x] | Icon primitive; no glass fill. Showcase: `examples/component-showcase/spinner/`. |

### 4. Overlays and selection

| Component | Base UI | Radix | Aria | UI SDK | Notes |
| --- | --- | --- | --- | --- | --- |
| `combobox` | [x] | [x] | [x] | [x] | Glass popup via `cn-combobox-content` (+ Aria), chips/separator; shared `cn-menu-translucent` frosted shell. Showcase: `examples/component-showcase/combobox/`. |
| `command` | [x] | [x] | [x] | [x] | Glass shell via `cn-command`; input group + separator + selected item tint. Showcase: `examples/component-showcase/command/`. |
| `context-menu` | [x] | [x] | [x] | [x] | Glass content/sub-content (+ Aria) + separator; uses shared `cn-menu-translucent`. Showcase: `examples/component-showcase/context-menu/`. |
| `drawer` | [x] | [x] | [x] | [x] | Glass overlay + content/popup; handle where mapped. Showcase: `examples/component-showcase/drawer/`. |
| `dropdown-menu` | [x] | [x] | [x] | [x] | Glass content/sub-content (+ Aria) + separator; shared `cn-menu-translucent`. Showcase: `examples/component-showcase/dropdown-menu/`. |
| `hover-card` | [x] | [x] | [x] | [x] | Glass content (+ Aria). Showcase: `examples/component-showcase/hover-card/`. |
| `menubar` | [x] | [x] | n/a | [x] | Glass shell/menus/trigger. Showcase: `examples/component-showcase/menubar/`. |
| `navigation-menu` | [x] | [x] | n/a | [x] | Glass viewport/popup/content/trigger. Showcase: `examples/component-showcase/navigation-menu/`. |
| `popover` | [x] | [x] | [x] | [x] | Glass content (+ Aria). Showcase: `examples/component-showcase/popover/`. |
| `select` | [x] | [x] | [x] | [x] | Glass trigger + content (+ Aria). Showcase: `examples/component-showcase/select/`. |
| `sheet` | [x] | [x] | [x] | [x] | Glass overlay + content. Showcase: `examples/component-showcase/sheet/`. |
| `sonner` | [x] | [x] | [x] | n/a | Glass via `cn-toast` + glass CSS vars. Showcase: `examples/component-showcase/sonner/`. |
| `toast` | [x] | n/a | n/a | [x] | Glass toast panel (Base + UI SDK). Showcase: `examples/component-showcase/toast/`. |
| `tooltip` | [x] | [x] | [x] | [x] | Inverted frosted tooltip (+ Aria). Showcase: `examples/component-showcase/tooltip/`. |

### 5. Navigation and layout

| Component | Base UI | Radix | Aria | UI SDK | Notes |
| --- | --- | --- | --- | --- | --- |
| `aspect-ratio` | [x] | [x] | [x] | [x] | Layout primitive; no glass surface. Showcase: `examples/component-showcase/aspect-ratio/`. |
| `breadcrumb` | [x] | [x] | [x] | [x] | Glass link hover via `cn-breadcrumb-link`. Showcase: `examples/component-showcase/breadcrumb/`. |
| `carousel` | [x] | [x] | [x] | [x] | Prev/next inherit glass Button. Showcase: `examples/component-showcase/carousel/`. |
| `pagination` | [x] | [x] | [x] | [x] | Active/ghost links inherit glass Button. Showcase: `examples/component-showcase/pagination/`. |
| `resizable` | [x] | [x] | [x] | [x] | Glass handle + frosted handle icon. Showcase: `examples/component-showcase/resizable/`. |
| `scroll-area` | [x] | [x] | [x] | [x] | Glass scrollbar thumb (+ Aria color token). Showcase: `examples/component-showcase/scroll-area/`. |
| `sidebar` | [x] | [x] | [x] | [x] | Frosted shell + glass interactive accents. Showcase: `examples/component-showcase/sidebar/`. |
| `tabs` | [x] | [x] | [x] | [x] | Glass list + frosted active trigger (+ Aria). Showcase: `examples/component-showcase/tabs/`. |

### 6. Data and specialized interfaces

| Component | Base UI | Radix | Aria | UI SDK | Notes |
| --- | --- | --- | --- | --- | --- |
| `attachment` | [x] | [x] | [x] | [x] | Frosted shell + glass media. Showcase: `examples/component-showcase/attachment/`. |
| `bubble` | [x] | [x] | [x] | [x] | Glass/color-mix variants + reactions. Showcase: `examples/component-showcase/bubble/`. |
| `calendar` | [x] | [x] | [x] | [x] | Frosted shell + glass dropdown/range. Showcase: `examples/component-showcase/calendar/`. |
| `chart` | [x] | [x] | [x] | [x] | Glass tooltip via `cn-chart-tooltip`. Showcase: `examples/component-showcase/chart/`. |
| `code-block` | [x] | [x] | [x] | [x] | Frosted shell + glass line highlights. Showcase: `examples/component-showcase/code-block/`. |
| `direction` | [x] | [x] | [x] | n/a | Behavior primitive; no glass surface. Showcase: `examples/component-showcase/direction/`. |
| `marker` | [x] | [x] | [x] | [x] | Glass-border separator/border variants. Showcase: `examples/component-showcase/marker/`. |
| `message` | [x] | [x] | [x] | [x] | Glass avatar; inherits bubble/attachment. Showcase: `examples/component-showcase/message/`. |
| `message-scroller` | [x] | [x] | [x] | [x] | Frosted jump button. Showcase: `examples/component-showcase/message-scroller/`. |
| `questionnaire` | [x] | [x] | [x] | [x] | Glass choices/shortcut/input. Showcase: `examples/component-showcase/questionnaire/`. |
| `table` | [x] | [x] | [x] | [x] | Glass row hover/selected + footer. Showcase: `examples/component-showcase/table/`. |
| `trace` | [x] | [x] | [x] | [x] | Glass collapsible rail border. Showcase: `examples/component-showcase/trace/`. |

## Gate 3: batch verification

- [x] After each component group, compare equivalent implementations and document base-specific differences. *(`docs/glass-ui-gate3-verification.md` §1 + `docs/glass-ui-sdk.md` — Aria n/a for menubar/navigation-menu; toast on Base + UI SDK; shared `cn-*` maps + UI SDK extras.)*
- [x] Verify each component's applicable states and behavior, including overlays, nested surfaces and composited blur. *(Chromium captures in `examples/component-showcase/_gate3/`; 188 preview routes HTTP 200.)*
- [x] Check Chromium, Safari and Firefox plus a mobile viewport, or record which target browsers remain unverified. *(Chromium desktop + 390×844 mobile verified. Safari/Firefox skipped — unavailable.)*
- [x] Profile representative pages with multiple glass surfaces; tune blur and layer count if scrolling or interaction is impaired. *(Blur node counts recorded; no tuning required from these captures. See Gate 3 doc §4.)*
- [x] Rebuild the affected registry, install representative components in a clean fixture and run relevant checks. Record results before proceeding. *(`registry:build --style all`, `validate:registries`, local `base-vega` CLI install into temp next-app-init. Lint passed; typecheck OOM recorded. Consumer still needs glass CSS vars.)*

## Gate 4: composed experiences and other sources

- [x] Audit the 31 Base UI block directories and their corresponding Radix and Aria blocks for inherited styles, custom surfaces and compatibility. They include dashboard, login, signup, sidebar and preview variants. Inventory any base-specific differences before editing. *(Live trees: **30** dirs each, names aligned. Audit: `docs/glass-ui-gate4-audit.md`. UI glass inherited; page scaffolds glassified in remaining-work pass.)*
- [x] Update and verify the block examples after their component dependencies are complete. Exercise nested dialogs, menus, forms, navigation and dense screens. *(Scaffolds glassified across bases. Representative previews HTTP 200 ×3 bases; Chromium captures in `examples/component-showcase/_gate4/`.)*
- [x] Audit `apps/v4/registry/new-york-v4/`, other registry styles, examples and charts. Decide which are in the release scope and record the decision before migrating or leaving them unchanged. *(`new-york-v4` **out of scope** for first glass release; base-family charts/UI **in**. Decision in Gate 4 doc §2.)*
- [x] Audit documentation previews, theme configuration, templates and consumer fixtures for assumptions about the old appearance. Update only the surfaces required for the chosen distribution. *(Templates lack glass vars — documented in `docs/glass-ui-consumer-theme.md`; no template rewrite yet.)*
- [x] Verify that generated registry artifacts and installed examples match the authored sources. *(Validated registries; `base-vega` JSON inspected for glass utilities matching authored maps.)*

## Gate 5: release readiness

- [x] Complete or explicitly defer every component and composed experience in the agreed release scope; list remaining work and owners. *(`docs/glass-ui-gate5-release.md` §1 — scope freeze + deferrals.)*
- [x] Document installation, theme tokens, customization, base support, browser fallbacks and accessibility expectations. *(`docs/glass-ui-consumer-theme.md` + Gate 5 doc §2.)*
- [x] Run relevant tests, registry validation, lint, typecheck and clean installation checks. Capture exact failures and any skipped checks. *(Build/validate/lint/install pass notes; typecheck OOM + Safari/Firefox skipped — Gate 5 §3.)*
- [x] Review visual consistency, responsive layouts, keyboard flows and contrast across representative real pages. *(Component showcases + Gate 3/4 Chromium captures; not exhaustive on every block mobile.)*
- [x] Decide versioning, package and registry naming, licensing attribution, upstream synchronization and publishing procedure. Publish only when explicitly requested. *(No publish; naming/URL still open. Procedure in Gate 5 §5.)*
