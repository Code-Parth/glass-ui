# Component showcase artifacts

This folder holds the final review record for each migrated component. Create one directory per component, for example `button/`. Do not put generated registry output here.

Each component directory contains:

- `README.md`: links to the actual component sources and runnable demos for each applicable base, supported variants and states, verification results, browser and viewport details, known limitations, and the commit or change being reviewed.
- `screenshots/`: captured final output from the real running demo. Include a clearly named overview and additional captures where needed to show relevant states, themes and backgrounds. Record how each capture was produced in the component README. Do not create or label mock images as verified output.

The runnable demo belongs in the repository's existing preview and registry example system. Link to it from the review record rather than copying component implementations into this folder. Include default and applicable hover, focus-visible, active, disabled, selected, invalid, loading and open states; include light and dark themes, and solid and busy backdrops when meaningful. Interactive states must remain exercisable in the demo. A static capture alone does not verify keyboard interaction or accessibility.

If a state cannot be captured or a browser is unavailable, document the limitation and leave the relevant verification incomplete. Do not claim a component is complete until its migration checklist definition of done is met.
