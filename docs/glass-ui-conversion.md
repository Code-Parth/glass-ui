# Glass UI conversion plan

## Goal and scope

Turn this shadcn-based repository into a coherent, installable glass UI library. The reference is the copied liquid-glass cursor in `examples/glass-cursor-reference/glass-cursor.tsx` and its adjacent `glass-cursor.css`: translucent tint, a directional highlight, bevel, rim and soft shadow. This is visual inspiration, not a requirement to copy its cursor behavior or SVG filter.

This is a preparation plan. No component has been converted yet. Validate the visual direction with a small prototype before setting exact colors, blur values or API contracts.

## Repository map

| Path | Role |
| --- | --- |
| `examples/glass-cursor-reference/` | Standalone reference copy of the original cursor and its glass layers, not a registry component. |
| `apps/v4/registry/bases/` | Component registries for Base UI, Radix, React Aria, and UI SDK. Inspect the relevant source and its registration before changing a component. |
| `apps/v4/registry/styles/` and `apps/v4/registry/styles.tsx` | Style definitions and registry configuration to inspect when deciding how glass is distributed. |
| `apps/v4/styles/` | Generated, gitignored styles. Change their sources, not generated output. |
| `apps/v4/scripts/build-registry.mts` | Registry generation pipeline. |
| `apps/v4/` | Documentation, previews and registry application. Its `AGENTS.md` applies here. |
| `packages/shadcn/`, `packages/registry/` | CLI and registry infrastructure. Preserve installability and inspect before changing distribution. |
| `templates/` and `packages/tests/` | Consumer templates and integration fixtures. |

The bases README requires shared changes to stay aligned between Base UI and Radix. The repository also contains an Aria base; inspect its coverage and conventions before deciding how each component applies there. Do not assume every primitive has identical APIs.

## Design direction

- Start with semantic glass tokens for surface tint, text, border, highlight, shadow, blur and focus. Define light and dark values and an opaque fallback. Determine exact values through previews rather than treating the cursor's values as final.
- Use Tailwind and existing semantic tokens, variants and `cn()` conventions. Keep component behavior and accessibility with the existing primitives.
- Layer a restrained translucent surface, backdrop blur, directional highlight, inner bevel and outer shadow. Avoid decorative layers intercepting pointer events or covering content.
- Keep text and controls legible over plain, textured, light and dark backgrounds. Use stronger or opaque surfaces where transparency hurts readability.
- Prefer CSS for the baseline. The reference cursor uses a canvas-generated SVG displacement filter and a Chromium-specific heuristic; it falls back to frosting elsewhere. Do not make SVG refraction or shaders a library requirement. Evaluate refraction separately with browser and performance evidence before adopting it.
- Support reduced motion, increased contrast, reduced transparency and browsers without backdrop filtering. Keep visible keyboard focus, control states and native behavior.

For the complete per-component tracker and release gates, use [the migration checklist](glass-ui-migration-checklist.md).

## Work sequence

1. **Inventory and baseline.** Map source components, registry generation, themes, examples and existing tests. Record which components exist in each base and capture current keyboard and screen reader behavior. Confirm the target distribution and naming before changing CLI or publishing configuration.
2. **Material prototype.** Build button, card, input and dialog in a dedicated preview. Compare light, dark, high-detail and solid backgrounds, plus reduced-transparency and no-filter fallbacks. Test on desktop and mobile browsers. Decide the token names and visual direction from the results.
3. **Registry integration.** Implement the approved tokens and source-level styling in the existing registry pipeline. Verify generated installable output in a clean consumer. Keep Base UI and Radix shared surfaces aligned and document any intentional base-specific differences.
4. **Convert in batches.** Start with buttons and form controls, then surfaces and overlays, then navigation, data display and complex components. For each component preserve exports, variants, semantics, keyboard behavior and state handling; update examples and base equivalents as applicable.
5. **Documentation and release readiness.** Document installation, tokens, supported bases, fallbacks and component examples. Validate registry output and consumer installation. Decide versioning, licensing attribution, upstream synchronization and publishing separately before release.

## Acceptance checks for each batch

- Review default, hover, focus-visible, active, disabled, selected, invalid and open states where applicable; verify keyboard interaction and accessible names.
- Check readable text and visible boundaries over light, dark and busy backdrops, including reduced transparency and high contrast. Check reduced motion and fallback when `backdrop-filter` is unavailable.
- Inspect Chromium, Safari and Firefox, and a mobile viewport. Measure scrolling and overlay responsiveness with multiple glass surfaces before adding expensive effects.
- Rebuild the relevant registry and install a converted component into a clean fixture; inspect dependencies and generated CSS. Run relevant component tests, lint and typecheck. Report skipped checks and failures.
- Compare Base UI and Radix variants for shared visual intent; record Aria coverage and any intentional differences.

## Commands

Commands below are defined in the repository package scripts. Inspect scripts before running them: some builds rewrite generated files, and the root `registry:build` also runs repository-wide fixes.

```sh
pnpm install --frozen-lockfile
pnpm --filter=v4 registry:build --style all
pnpm --filter=v4 dev
pnpm --filter=v4 validate:registries
pnpm --filter=v4 lint
pnpm --filter=v4 typecheck
```

The style build uses Bun internally and builds workspace dependencies first. Confirm installed runtimes and review output before relying on these commands. The full registry build is `pnpm --filter=v4 registry:build`.

## Working decisions (provisional)

Recorded so migration can proceed. Revisit before publishing.

| Topic | Working choice |
| --- | --- |
| Library / distribution | Keep converting this repository in place as an installable glass-styled shadcn registry. Final package name and public URL remain open. |
| Bases | Convert Base UI, Radix, Aria, and UI SDK in lockstep where files exist. UI SDK inherits glass via shared `cn-*` style maps; release support for Aria / UI SDK is still a separate publish decision. |
| Material | Frosted glass with cool translucent tint, backdrop blur, inset highlight/bevel via `shadow-glass` / `shadow-glass-raised`, and hairline `glass-border`. Clearer surfaces for fields; stronger frost for dialogs; primary actions keep a tinted primary mix for affordance. |
| Tokens | Semantic CSS variables in `apps/v4/app/glass-tokens.css` (`--glass-tint`, `--glass-tint-strong`, `--glass-tint-subtle`, `--glass-border`, `--glass-highlight`, `--glass-opaque`, `--glass-overlay`, `--glass-blur`, `--glass-blur-strong`, shadow tokens). Mapped into Tailwind via `@theme inline`. |
| Fallbacks | `reduced-transparency` and `contrast-more` variants force opaque surfaces; `supports-backdrop-filter:` gates blur. No SVG displacement in the baseline. |
| Consumer CSS | Installable components inline Tailwind from style maps; consumers still need the glass CSS variables (and the two custom variants) in their theme. Document beside init instructions before release. |
| Browsers | Chromium is the verification browser in this environment. Safari and Firefox remain unchecked until available; record skips per component. |
| First release scope | Converted `bases/{base,radix,aria,ui-sdk}` UI (checklist §§1–6) + shared style maps + tokens. Block page scaffolds glassified (including UI SDK previews). Docs/site chrome on `styles/radix-nova`. `new-york-v4` UI/blocks/charts glass-aligned (first cut). Templates include `--glass-*`. |
| Consumer theme | Required `--glass-*` vars + `reduced-transparency` / `contrast-more` variants — see `docs/glass-ui-consumer-theme.md`. |
| Refraction | Deferred. Cursor SVG filter stays reference-only. |
| Publish | Not in this PR. Gate 5 procedure recorded; publish only when explicitly requested. |

## Decisions still open

- Final library name and public distribution URL.
- Whether Aria and/or UI SDK ship in the first published release.
- Exact frosted vs clearer balance after broader visual review.
- Safari / Firefox sign-off and mobile viewport pass for release.
- Whether optional refraction is worth its compatibility and performance costs.
