# Glass cursor reference

This example is copied from the `codeparth-dev` glass cursor as a visual and technical reference for the glass UI conversion. It is not a registry component or an active part of this repository. The CSS import was changed to point to the adjacent reference stylesheet.

The React component generates a canvas displacement map for an SVG filter. The stylesheet combines refraction or a frosted fallback with a tint, bevel, highlight, rim and shadow. Use these layers as inspiration for the material prototype described in [the conversion plan](../../docs/glass-ui-conversion.md). Do not copy the mouse tracking, popover behavior or browser-specific filter assumptions into ordinary components without a specific need.

The reference has not been integrated or tested in this repository.
