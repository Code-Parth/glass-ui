---
name: glass-ui-conversion
description: Converts shadcn registry components to the project's glass visual style. Use when designing, implementing, or reviewing glass UI components in this repository.
---

# Glass UI conversion

1. Read `docs/glass-ui-conversion.md` and `docs/glass-ui-migration-checklist.md`, inspect `examples/glass-cursor-reference/` for the original glass layers, and read applicable `AGENTS.md` files and the existing source, variants, registry entries and examples for the target component.
2. Identify equivalent implementations in the Base UI and Radix registries and inspect whether an Aria implementation exists. Preserve each primitive's API and interaction behavior.
3. Apply the approved semantic glass tokens and established component patterns. Use CSS layers for tint, blur, highlight, bevel and shadow; keep content clear and overlays non-interactive.
4. Cover relevant interaction states, keyboard focus and accessible names. Provide reduced-transparency, high-contrast, reduced-motion and unsupported-filter fallbacks.
5. Update matching variants and examples. Edit source rather than generated styles. Avoid new dependencies or refraction effects without a demonstrated need and compatibility checks.
6. Follow `.cursor/rules/glass-component-delivery.mdc` and `examples/component-showcase/README.md` for runnable state demos and captured review artifacts.
7. Run the applicable checks in the plan, including registry generation and a clean consumer installation when registry output changes. Inspect representative light, dark and busy backgrounds and report anything not verified.

If the visual tokens or distribution decision are not yet established, create or refine the four-component prototype described in the plan before converting the library broadly.

Update the appropriate base checkbox in the migration checklist only after its definition of done is satisfied; record exceptions and unverified checks.
