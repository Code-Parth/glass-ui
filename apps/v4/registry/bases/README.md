# Registry bases (`base`, `radix`, `aria`, and `ui-sdk`)

This folder holds **parallel registries**:

- **`base/`** — Base UI–backed components and blocks  
- **`radix/`** — Radix-backed components and blocks  
- **`aria/`** — React Aria–backed components and blocks  
- **`ui-sdk/`** — Vercel UI SDK–backed components and blocks (`@ui-sdk/react`, `@ui-sdk/core`)

## Keep them in sync

For any **shared** surface (same preview block, same card, same example intent), changes should be applied across the bases that implement that surface.

- Adjust only what must differ: imports (`.../base/ui/...` vs `.../radix/ui/...` vs `.../ui-sdk/ui/...`) and primitive APIs.
- Avoid editing only one tree unless the work is intentionally scoped to a single base.
- UI SDK components use the same `cn-*` style maps as the other bases, so shared glass material in `apps/v4/registry/styles/style-*.css` applies automatically. UI SDK still needs `@layer ui-sdk;` first in consumer CSS and its own package deps.
