#!/usr/bin/env python3
"""Apply glass material @apply transforms to registry style CSS files."""

from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

GLASS_FALLBACK = (
    "reduced-transparency:bg-glass-opaque reduced-transparency:backdrop-blur-none "
    "contrast-more:bg-glass-opaque contrast-more:backdrop-blur-none "
    "contrast-more:border-foreground/80"
)
GLASS_CONTROL = (
    f"bg-glass-tint-subtle text-foreground border-glass-border "
    f"supports-backdrop-filter:backdrop-blur-glass shadow-glass {GLASS_FALLBACK}"
)


def set_apply(css: str, selector: str, transform) -> tuple[str, bool]:
    pattern = re.compile(
        rf"(\.{re.escape(selector)}\s*\{{\s*\n\s*@apply )([^;]+)(;)",
        re.M,
    )
    found = False

    def repl(m: re.Match[str]) -> str:
        nonlocal found
        found = True
        return m.group(1) + transform(m.group(2)) + m.group(3)

    return pattern.sub(repl, css), found


def transform_button_default(_old: str) -> str:
    return (
        "bg-[color-mix(in_oklch,var(--primary)_78%,transparent)] text-primary-foreground "
        "border-glass-border supports-backdrop-filter:backdrop-blur-glass shadow-glass-raised "
        "hover:bg-[color-mix(in_oklch,var(--primary)_90%,transparent)] "
        "reduced-transparency:bg-primary reduced-transparency:backdrop-blur-none "
        "contrast-more:bg-primary contrast-more:backdrop-blur-none contrast-more:border-foreground"
    )


def transform_button_outline(_old: str) -> str:
    return (
        f"border-glass-border {GLASS_CONTROL} "
        "hover:bg-glass-tint hover:text-foreground "
        "dark:bg-glass-tint-subtle dark:border-glass-border dark:hover:bg-glass-tint "
        "aria-expanded:bg-glass-tint aria-expanded:text-foreground"
    )


def transform_button_secondary(_old: str) -> str:
    return (
        "bg-[color-mix(in_oklch,var(--secondary)_70%,transparent)] text-secondary-foreground "
        "border-glass-border supports-backdrop-filter:backdrop-blur-glass shadow-glass "
        "hover:bg-[color-mix(in_oklch,var(--secondary)_85%,var(--foreground)_5%)] "
        "aria-expanded:bg-glass-tint-strong aria-expanded:text-secondary-foreground "
        "reduced-transparency:bg-secondary reduced-transparency:backdrop-blur-none "
        "contrast-more:bg-secondary contrast-more:backdrop-blur-none"
    )


def transform_button_ghost(_old: str) -> str:
    return (
        "hover:bg-glass-tint-subtle hover:text-foreground hover:shadow-glass "
        "hover:supports-backdrop-filter:backdrop-blur-glass "
        "dark:hover:bg-glass-tint-subtle aria-expanded:bg-glass-tint-subtle "
        "aria-expanded:text-foreground "
        "reduced-transparency:hover:bg-muted contrast-more:hover:bg-muted"
    )


def transform_button_destructive(_old: str) -> str:
    return (
        "bg-[color-mix(in_oklch,var(--destructive)_18%,transparent)] text-destructive "
        "border-[color-mix(in_oklch,var(--destructive)_35%,transparent)] "
        "supports-backdrop-filter:backdrop-blur-glass shadow-glass "
        "hover:bg-[color-mix(in_oklch,var(--destructive)_28%,transparent)] "
        "focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 "
        "focus-visible:border-destructive/40 "
        "dark:bg-[color-mix(in_oklch,var(--destructive)_28%,transparent)] "
        "dark:hover:bg-[color-mix(in_oklch,var(--destructive)_38%,transparent)] "
        "reduced-transparency:bg-destructive/10 reduced-transparency:backdrop-blur-none "
        "contrast-more:bg-destructive/20 contrast-more:backdrop-blur-none"
    )


def transform_card(old: str) -> str:
    glass = (
        "bg-glass-tint text-card-foreground border border-glass-border "
        "supports-backdrop-filter:backdrop-blur-glass shadow-glass "
        "reduced-transparency:bg-glass-opaque reduced-transparency:backdrop-blur-none "
        "contrast-more:bg-glass-opaque contrast-more:backdrop-blur-none contrast-more:border-foreground"
    )
    glass_tokens = set(glass.split())
    keep = []
    seen = set()
    for t in old.split():
        bare = t.split(":")[-1]
        if t in glass_tokens or bare.startswith("bg-card") or bare == "shadow-xs":
            continue
        if bare.startswith("ring-foreground") or bare == "ring-1":
            continue
        if t in seen:
            continue
        seen.add(t)
        keep.append(t)
    return glass + " " + " ".join(keep)


def transform_input(old: str) -> str:
    keep = []
    for t in old.split():
        bare = t.split(":")[-1]
        if re.search(r"(^|:)bg-", t):
            continue
        if t == "shadow-xs" or t.endswith(":shadow-xs"):
            continue
        if bare in ("border-input",) or t in ("border-input", "dark:border-input"):
            continue
        if t == "border-transparent":
            continue
        keep.append(t)
    glass = (
        "bg-glass-tint-subtle border-glass-border "
        "supports-backdrop-filter:backdrop-blur-glass shadow-glass "
        "reduced-transparency:bg-glass-opaque reduced-transparency:backdrop-blur-none "
        "contrast-more:bg-glass-opaque contrast-more:backdrop-blur-none"
    )
    return glass + " " + " ".join(keep)


def _strip_dialog_overlay_glass(tokens: list[str]) -> list[str]:
    drop = {
        "bg-glass-overlay",
        "supports-backdrop-filter:backdrop-blur-glass",
        "reduced-transparency:bg-black/50",
        "reduced-transparency:backdrop-blur-none",
    }
    return [t for t in tokens if t not in drop and not t.startswith("bg-black")]


def transform_dialog_overlay(old: str) -> str:
    rest = _strip_dialog_overlay_glass(old.split())
    return (
        "bg-glass-overlay supports-backdrop-filter:backdrop-blur-glass "
        "reduced-transparency:bg-black/50 reduced-transparency:backdrop-blur-none "
        + " ".join(rest)
    )


def _strip_dialog_content_glass(tokens: list[str]) -> list[str]:
    drop = {
        "bg-glass-tint-strong",
        "text-popover-foreground",
        "border",
        "border-glass-border",
        "supports-backdrop-filter:backdrop-blur-glass-strong",
        "shadow-glass-raised",
        "reduced-transparency:bg-glass-opaque",
        "reduced-transparency:backdrop-blur-none",
        "contrast-more:bg-glass-opaque",
        "contrast-more:backdrop-blur-none",
        "contrast-more:border-foreground",
    }
    keep = []
    for t in tokens:
        bare = t.split(":")[-1]
        if t in drop:
            continue
        if bare.startswith("bg-popover") or bare.startswith("text-popover"):
            continue
        if bare.startswith("bg-glass") or bare.startswith("shadow-glass"):
            continue
        if bare.startswith("ring-foreground") or bare == "ring-1":
            continue
        if t.startswith("supports-backdrop-filter:backdrop-blur-glass"):
            continue
        if t.startswith(("reduced-transparency:", "contrast-more:")) and (
            "glass" in t or "backdrop-blur-none" in t or t.endswith("border-foreground")
        ):
            continue
        keep.append(t)
    return keep


def transform_dialog_content(old: str) -> str:
    keep = _strip_dialog_content_glass(old.split())
    glass = (
        "bg-glass-tint-strong text-popover-foreground border border-glass-border "
        "supports-backdrop-filter:backdrop-blur-glass-strong shadow-glass-raised "
        "reduced-transparency:bg-glass-opaque reduced-transparency:backdrop-blur-none "
        "contrast-more:bg-glass-opaque contrast-more:backdrop-blur-none contrast-more:border-foreground"
    )
    return glass + " " + " ".join(keep)


def transform_button_group_text(old: str) -> str:
    if "bg-glass-tint" in old or "backdrop-blur-glass" in old:
        return old
    keep = []
    for t in old.split():
        bare = t.split(":")[-1]
        if bare.startswith("bg-muted") or bare == "bg-transparent":
            continue
        if t == "shadow-xs" or t.endswith(":shadow-xs"):
            continue
        if bare in ("border-transparent", "border-b-input"):
            continue
        if t == "group-has-[>[data-variant=outline]]/button-group:border-border":
            keep.append(
                "group-has-[>[data-variant=outline]]/button-group:border-glass-border"
            )
            continue
        keep.append(t)
    glass = (
        f"bg-glass-tint-subtle border-glass-border "
        f"supports-backdrop-filter:backdrop-blur-glass shadow-glass {GLASS_FALLBACK}"
    )
    return glass + " " + " ".join(keep)


def transform_button_group_separator(old: str) -> str:
    if "bg-glass-border" in old:
        return old
    keep = [t for t in old.split() if t != "bg-input" and not t.startswith("bg-input")]
    return ("bg-glass-border " + " ".join(keep)).strip()


def transform_field_label(old: str) -> str:
    if "border-glass-border" in old or "bg-glass-tint-subtle" in old:
        return old
    out: list[str] = []
    for t in old.split():
        if "hover:bg-muted/50" in t:
            out.append(t.replace("bg-muted/50", "bg-glass-tint"))
            continue
        if "hover:bg-input/40" in t:
            out.append(t.replace("bg-input/40", "bg-glass-tint"))
            continue
        if t == "has-[>[data-slot=field]]:border":
            out.extend(
                [
                    "has-[>[data-slot=field]]:border",
                    "has-[>[data-slot=field]]:border-glass-border",
                    "has-[>[data-slot=field]]:bg-glass-tint-subtle",
                    "has-[>[data-slot=field]]:supports-backdrop-filter:backdrop-blur-glass",
                    "has-[>[data-slot=field]]:shadow-glass",
                    "has-[>[data-slot=field]]:reduced-transparency:bg-glass-opaque",
                    "has-[>[data-slot=field]]:reduced-transparency:backdrop-blur-none",
                    "has-[>[data-slot=field]]:contrast-more:bg-glass-opaque",
                    "has-[>[data-slot=field]]:contrast-more:backdrop-blur-none",
                ]
            )
            continue
        out.append(t)
    return " ".join(out)


def transform_field_control(old: str) -> str:
    """Shared glass field surface for input-group, textarea, native-select, otp slots."""
    if "bg-glass-tint-subtle" in old or "backdrop-blur-glass" in old:
        return old
    keep: list[str] = []
    for t in old.split():
        bare = t.split(":")[-1]
        if "bg-input" in bare or re.search(r"(^|:)bg-input", t):
            continue
        if bare == "bg-transparent" or t.endswith(":bg-transparent") or t == "bg-transparent":
            continue
        if t == "shadow-xs" or t.endswith(":shadow-xs"):
            continue
        if bare == "border-input" or t in (
            "border-input",
            "dark:border-input",
            "border-transparent",
        ):
            continue
        if "hover:bg-input" in t:
            continue
        keep.append(t)
    return (
        f"bg-glass-tint-subtle border-glass-border "
        f"supports-backdrop-filter:backdrop-blur-glass shadow-glass {GLASS_FALLBACK} "
        + " ".join(keep)
    )


def transform_checkbox_like(old: str) -> str:
    if "border-glass-border" in old and "bg-glass-tint-subtle" in old:
        return old
    keep: list[str] = []
    for t in old.split():
        bare = t.split(":")[-1]
        if re.search(r"(^|:)bg-input", t) or "bg-input" in bare:
            continue
        if t == "shadow-xs" or t.endswith(":shadow-xs"):
            continue
        if bare == "border-input" or t in ("border-input", "dark:border-input"):
            continue
        if t.endswith(":border-input") and "field-label" in t:
            keep.append(t.replace("border-input", "border-glass-border"))
            continue
        keep.append(t)
    return (
        f"bg-glass-tint-subtle border-glass-border "
        f"supports-backdrop-filter:backdrop-blur-glass shadow-glass {GLASS_FALLBACK} "
        + " ".join(keep)
    )


def transform_switch(old: str) -> str:
    if "data-unchecked:bg-glass" in old or "border-glass-border" in old:
        return old
    keep: list[str] = []
    for t in old.split():
        if "data-unchecked:bg-input" in t or "dark:data-unchecked:bg-input" in t:
            continue
        if t == "shadow-xs" or t.endswith(":shadow-xs"):
            continue
        if t == "border-transparent":
            keep.append("border-glass-border")
            continue
        keep.append(t)
    return (
        "data-unchecked:bg-glass-tint-subtle supports-backdrop-filter:backdrop-blur-glass "
        "shadow-glass reduced-transparency:data-unchecked:bg-glass-opaque "
        "reduced-transparency:backdrop-blur-none contrast-more:data-unchecked:bg-glass-opaque "
        "contrast-more:backdrop-blur-none " + " ".join(keep)
    )


def transform_slider_track(old: str) -> str:
    if "bg-glass-tint" in old:
        return old
    keep = [t for t in old.split() if t != "bg-muted" and not t.startswith("bg-muted")]
    return (
        f"bg-glass-tint-subtle supports-backdrop-filter:backdrop-blur-glass {GLASS_FALLBACK} "
        + " ".join(keep)
    )


def transform_slider_thumb(old: str) -> str:
    if "shadow-glass" in old or "bg-glass-tint-strong" in old:
        return old
    keep: list[str] = []
    for t in old.split():
        if t in ("bg-white", "shadow-sm"):
            continue
        if t == "border-primary":
            keep.append("border-glass-border")
            continue
        keep.append(t)
    return (
        f"bg-glass-tint-strong shadow-glass-raised {GLASS_FALLBACK} " + " ".join(keep)
    )


# Pressed/on fills must read on flat dark pages where --glass-tint matches the
# background. Prefer a foreground wash over tint-on-same-color.
TOGGLE_ON = (
    "text-muted-foreground aria-pressed:bg-foreground/15 aria-pressed:text-foreground "
    "aria-pressed:border-foreground/25 data-[state=on]:bg-foreground/15 "
    "data-[state=on]:text-foreground data-[state=on]:border-foreground/25 "
    "data-[state=on]:shadow-glass"
)
TOGGLE_SELECTED = "data-selected:bg-foreground/15 data-selected:text-foreground"


def transform_toggle(old: str) -> str:
    tokens = old.split()
    out: list[str] = []
    for t in tokens:
        if t.startswith("aria-pressed:bg-") or t.startswith("data-[state=on]:bg-"):
            continue
        if t in (
            "aria-pressed:text-foreground",
            "aria-pressed:border-glass-border",
            "data-[state=on]:text-foreground",
            "data-[state=on]:text-accent-foreground",
            "data-[state=on]:border-glass-border",
            "data-[state=on]:shadow-glass",
        ):
            continue
        out.append(t)
    return " ".join(out + TOGGLE_ON.split())


def transform_toggle_outline(old: str) -> str:
    if "bg-glass-tint-subtle" in old or "backdrop-blur-glass" in old:
        return old
    keep: list[str] = []
    for t in old.split():
        if t in ("bg-transparent", "shadow-xs") or t.endswith(":bg-transparent"):
            continue
        if t == "border-input" or t.endswith(":border-input"):
            continue
        if t == "hover:bg-muted":
            keep.append("hover:bg-foreground/5")
            continue
        keep.append(t)
    return (
        f"border-glass-border bg-glass-tint-subtle "
        f"supports-backdrop-filter:backdrop-blur-glass shadow-glass {GLASS_FALLBACK} "
        + " ".join(keep)
    )


def transform_toggle_group(old: str) -> str:
    if "shadow-glass" in old:
        return old
    return " ".join(
        t.replace("shadow-xs", "shadow-glass") if "shadow-xs" in t else t
        for t in old.split()
    )


def transform_toggle_group_item(old: str) -> str:
    tokens = old.split()
    out: list[str] = []
    for t in tokens:
        if t.startswith("data-[state=on]:bg-") or t in (
            "data-[state=on]:text-foreground",
            "data-[state=on]:border-glass-border",
            "data-[state=on]:shadow-glass",
        ):
            continue
        out.append(t)
    on = (
        "data-[state=on]:bg-foreground/15 data-[state=on]:text-foreground "
        "data-[state=on]:border-foreground/25 data-[state=on]:shadow-glass"
    )
    return " ".join(out + on.split())


def transform_accordion_shell(old: str) -> str:
    if "bg-glass-tint" in old or "backdrop-blur-glass" in old:
        return old
    keep = [t for t in old.split() if t not in ("border", "overflow-hidden")]
    return (
        "overflow-hidden bg-glass-tint-subtle border-glass-border "
        f"supports-backdrop-filter:backdrop-blur-glass shadow-glass {GLASS_FALLBACK} "
        + " ".join(keep)
    )


def transform_accordion_item(old: str) -> str:
    if "border-glass-border" in old and (
        "data-open:bg-glass" in old or "data-open:bg-glass-tint" in old or "not-last:border-b" in old
    ):
        # still ensure glass border present when already partially converted
        if "border-glass-border" in old and "bg-glass" in old.replace("border-glass", ""):
            return old
    keep: list[str] = []
    for t in old.split():
        if t == "data-open:bg-muted/50":
            keep.append("data-open:bg-glass-tint")
            continue
        keep.append(t)
    if "border-glass-border" not in " ".join(keep):
        keep.append("border-glass-border")
    return " ".join(keep)


def transform_alert_root(old: str) -> str:
    if "border-glass-border" in old:
        return old
    out: list[str] = []
    for t in old.split():
        out.append(t)
        if t == "border":
            out.append("border-glass-border")
    return " ".join(out)


def transform_alert_variant(old: str) -> str:
    if "bg-glass-tint" in old or "backdrop-blur-glass" in old:
        return old
    keep = [
        t
        for t in old.split()
        if not t.startswith("bg-card") and not t.split(":")[-1].startswith("bg-card")
    ]
    return (
        f"bg-glass-tint border-glass-border supports-backdrop-filter:backdrop-blur-glass "
        f"shadow-glass {GLASS_FALLBACK} contrast-more:border-foreground " + " ".join(keep)
    )


def transform_alert_dialog_media(old: str) -> str:
    if "bg-glass-tint" in old:
        return old
    keep = [t for t in old.split() if t != "bg-muted" and not t.startswith("bg-muted")]
    return (
        f"bg-glass-tint-subtle supports-backdrop-filter:backdrop-blur-glass {GLASS_FALLBACK} "
        + " ".join(keep)
    )


def transform_menu_translucent(old: str) -> str:
    """Shared frosted shell for combobox/select/menu overlays."""
    if "bg-glass-tint" in old or "backdrop-blur-glass" in old:
        return old
    keep: list[str] = []
    for t in old.split():
        if "bg-popover" in t:
            continue
        if t.startswith("before:backdrop-blur") or t.startswith("before:backdrop-saturate"):
            continue
        keep.append(t)
    glass = (
        "bg-glass-tint-strong border border-glass-border shadow-glass-raised "
        "before:backdrop-blur-glass-strong before:backdrop-saturate-150 "
        "reduced-transparency:bg-glass-opaque reduced-transparency:before:backdrop-blur-none "
        "contrast-more:bg-glass-opaque contrast-more:before:backdrop-blur-none "
        "contrast-more:border-foreground"
    )
    return glass + " " + " ".join(keep)


def transform_combobox_content(old: str) -> str:
    if "bg-glass-tint" in old or "backdrop-blur-glass" in old:
        return old
    keep: list[str] = []
    for t in old.split():
        bare = t.split(":")[-1]
        if bare.startswith("bg-popover") or bare.startswith("text-popover"):
            continue
        if bare.startswith("ring-foreground") or bare == "ring-1":
            continue
        if t == "shadow-md" or t.endswith(":shadow-md"):
            continue
        if "*:data-[slot=input-group]:bg-input" in t:
            keep.append("*:data-[slot=input-group]:bg-glass-tint-subtle")
            continue
        if "*:data-[slot=input-group]:border-input" in t:
            keep.append("*:data-[slot=input-group]:border-glass-border")
            continue
        keep.append(t)
    glass = (
        "bg-glass-tint-strong text-popover-foreground border border-glass-border "
        "supports-backdrop-filter:backdrop-blur-glass-strong shadow-glass-raised "
        "reduced-transparency:bg-glass-opaque reduced-transparency:backdrop-blur-none "
        "contrast-more:bg-glass-opaque contrast-more:backdrop-blur-none contrast-more:border-foreground"
    )
    return glass + " " + " ".join(keep)


def transform_combobox_separator(old: str) -> str:
    if "bg-glass-border" in old:
        return old
    keep = [t for t in old.split() if t != "bg-border" and not t.startswith("bg-border")]
    return ("bg-glass-border " + " ".join(keep)).strip()


def transform_combobox_chip(old: str) -> str:
    if "bg-glass-tint" in old or "backdrop-blur-glass" in old:
        return old
    keep = [
        t
        for t in old.split()
        if t != "bg-muted" and not t.startswith("bg-muted")
    ]
    return (
        f"bg-glass-tint-subtle border border-glass-border "
        f"supports-backdrop-filter:backdrop-blur-glass shadow-glass {GLASS_FALLBACK} "
        + " ".join(keep)
    )


def transform_command_root(old: str) -> str:
    if "bg-glass-tint" in old or "backdrop-blur-glass" in old:
        return old
    keep = [
        t
        for t in old.split()
        if not t.split(":")[-1].startswith("bg-popover")
        and not t.split(":")[-1].startswith("text-popover")
    ]
    return (
        "bg-glass-tint-strong text-popover-foreground border border-glass-border "
        "supports-backdrop-filter:backdrop-blur-glass-strong shadow-glass-raised "
        "reduced-transparency:bg-glass-opaque reduced-transparency:backdrop-blur-none "
        "contrast-more:bg-glass-opaque contrast-more:backdrop-blur-none "
        "contrast-more:border-foreground " + " ".join(keep)
    )


def transform_command_input_group(old: str) -> str:
    if "bg-glass-tint" in old or "backdrop-blur-glass" in old:
        return old
    keep: list[str] = []
    for t in old.split():
        if "bg-input" in t or "border-input" in t:
            continue
        if t == "shadow-none!" or t.endswith(":shadow-none!"):
            continue
        keep.append(t)
    return (
        f"bg-glass-tint-subtle border-glass-border "
        f"supports-backdrop-filter:backdrop-blur-glass shadow-glass {GLASS_FALLBACK} "
        + " ".join(keep)
    )


def transform_command_item(old: str) -> str:
    if "data-selected:bg-glass-tint" in old or "data-focused:bg-glass-tint" in old:
        return old
    out: list[str] = []
    for t in old.split():
        if "data-selected:bg-muted" in t:
            out.append(t.replace("bg-muted", "bg-glass-tint"))
            continue
        if "data-focused:bg-muted" in t:
            out.append(t.replace("bg-muted", "bg-glass-tint"))
            continue
        out.append(t)
    return " ".join(out)


def transform_menubar_root(old: str) -> str:
    if "bg-glass-tint" in old or "backdrop-blur-glass" in old:
        return old
    keep = [
        t
        for t in old.split()
        if t not in ("border", "shadow-xs") and not t.endswith(":shadow-xs")
    ]
    return (
        f"border border-glass-border bg-glass-tint-subtle "
        f"supports-backdrop-filter:backdrop-blur-glass shadow-glass {GLASS_FALLBACK} "
        + " ".join(keep)
    )


def transform_menubar_trigger(old: str) -> str:
    if "bg-glass-tint" in old:
        return old
    out: list[str] = []
    for t in old.split():
        if "bg-muted" in t:
            out.append(t.replace("bg-muted", "bg-glass-tint"))
            continue
        out.append(t)
    return " ".join(out)


def transform_nav_menu_content(old: str) -> str:
    if "bg-glass-tint" in old:
        return old
    s = old.replace("bg-popover", "bg-glass-tint-strong")
    s = s.replace("ring-foreground/10", "border-glass-border")
    extras = (
        "group-data-[viewport=false]/navigation-menu:supports-backdrop-filter:backdrop-blur-glass-strong "
        "group-data-[viewport=false]/navigation-menu:shadow-glass-raised "
        "group-data-[viewport=false]/navigation-menu:reduced-transparency:bg-glass-opaque "
        "group-data-[viewport=false]/navigation-menu:reduced-transparency:backdrop-blur-none"
    )
    return f"{s} {extras}"


def transform_nav_menu_trigger(old: str) -> str:
    if "bg-glass-tint" in old:
        return old
    out: list[str] = []
    for t in old.split():
        if "bg-muted" in t:
            out.append(t.replace("bg-muted", "bg-glass-tint").replace("bg-glass-tint/50", "bg-glass-tint-subtle"))
            continue
        out.append(t)
    return " ".join(out)


def transform_toast(old: str) -> str:
    if "bg-glass-tint" in old or "backdrop-blur-glass" in old:
        return old
    keep = [t for t in old.split()]
    return (
        "bg-glass-tint-strong text-popover-foreground border border-glass-border "
        "supports-backdrop-filter:backdrop-blur-glass-strong shadow-glass-raised "
        "reduced-transparency:bg-glass-opaque reduced-transparency:backdrop-blur-none "
        "contrast-more:bg-glass-opaque contrast-more:backdrop-blur-none "
        "contrast-more:border-foreground " + " ".join(keep)
    )


def transform_tooltip_content(old: str) -> str:
    # Keep inverted tooltip chrome (dark frosted) for contrast over any backdrop.
    if "color-mix(in_oklch,var(--foreground)" in old or "backdrop-blur-glass" in old:
        return old
    keep = [
        t
        for t in old.split()
        if t not in ("bg-foreground", "text-background")
        and not t.startswith("bg-foreground")
        and not t.startswith("text-background")
        and not t.startswith("bg-glass")
    ]
    return (
        "bg-[color-mix(in_oklch,var(--foreground)_82%,transparent)] text-background "
        "border border-glass-border supports-backdrop-filter:backdrop-blur-glass-strong "
        "shadow-glass-raised reduced-transparency:bg-foreground "
        "reduced-transparency:backdrop-blur-none contrast-more:bg-foreground "
        "contrast-more:border-background " + " ".join(keep)
    )


def transform_breadcrumb_link(old: str) -> str:
    if "hover:bg-glass" in old:
        return old
    keep = [t for t in old.split() if t != "transition-colors"]
    return (
        " ".join(keep)
        + " hover:bg-glass-tint-subtle hover:supports-backdrop-filter:backdrop-blur-glass "
        "rounded-sm px-1 transition-[color,background-color,box-shadow]"
    )


def transform_resizable_handle_icon(old: str) -> str:
    if "bg-glass" in old:
        return old
    keep = [t for t in old.split() if t != "bg-border"]
    return (
        "bg-glass-tint-strong border border-glass-border supports-backdrop-filter:backdrop-blur-glass "
        f"shadow-glass {GLASS_FALLBACK} " + " ".join(keep)
    )


def transform_scroll_area_thumb(old: str) -> str:
    if "bg-glass" in old:
        return old
    keep = [t for t in old.split() if t != "bg-border"]
    return "bg-glass-border " + " ".join(keep)


def transform_sidebar_inner(old: str) -> str:
    if "bg-glass-tint" in old or "backdrop-blur-glass" in old:
        return old
    keep: list[str] = []
    for t in old.split():
        if t.startswith("bg-sidebar") or t == "bg-sidebar":
            continue
        if "ring-sidebar-border" in t:
            keep.append(t.replace("ring-sidebar-border", "ring-glass-border"))
            continue
        if t == "group-data-[variant=floating]:shadow-sm":
            keep.append("group-data-[variant=floating]:shadow-glass-raised")
            continue
        keep.append(t)
    return (
        "bg-glass-tint-subtle supports-backdrop-filter:backdrop-blur-glass-strong "
        f"shadow-glass {GLASS_FALLBACK} " + " ".join(keep)
    )


def transform_sidebar_input(old: str) -> str:
    if "bg-glass" in old or "backdrop-blur-glass" in old:
        return old
    keep = [t for t in old.split() if t not in ("bg-background", "shadow-none")]
    return f"{GLASS_CONTROL} " + " ".join(keep)


def transform_sidebar_separator(old: str) -> str:
    if "bg-glass-border" in old:
        return old
    keep = [t for t in old.split() if t != "bg-sidebar-border"]
    return "bg-glass-border " + " ".join(keep)


def _sidebar_accent_to_glass(token: str) -> str:
    replacements = {
        "hover:bg-sidebar-accent": "hover:bg-glass-tint",
        "hover:text-sidebar-accent-foreground": "hover:text-foreground",
        "active:bg-sidebar-accent": "active:bg-glass-tint",
        "active:text-sidebar-accent-foreground": "active:text-foreground",
        "data-active:bg-sidebar-accent": "data-active:bg-glass-tint",
        "data-active:text-sidebar-accent-foreground": "data-active:text-foreground",
        "data-open:hover:bg-sidebar-accent": "data-open:hover:bg-glass-tint",
        "data-open:hover:text-sidebar-accent-foreground": "data-open:hover:text-foreground",
        "aria-expanded:hover:bg-sidebar-accent": "aria-expanded:hover:bg-glass-tint",
        "aria-expanded:hover:text-sidebar-accent-foreground": "aria-expanded:hover:text-foreground",
        "peer-hover/menu-button:text-sidebar-accent-foreground": "peer-hover/menu-button:text-foreground",
        "peer-data-active/menu-button:text-sidebar-accent-foreground": "peer-data-active/menu-button:text-foreground",
        "[&>svg]:text-sidebar-accent-foreground": "[&>svg]:text-foreground",
    }
    return replacements.get(token, token)


def transform_sidebar_interactive(old: str) -> str:
    if "hover:bg-glass-tint" in old and "data-active:bg-glass-tint" in old:
        return old
    return " ".join(_sidebar_accent_to_glass(t) for t in old.split())


def transform_sidebar_menu_button_outline(old: str) -> str:
    if "bg-glass" in old or "backdrop-blur-glass" in old:
        return old
    keep: list[str] = []
    for t in old.split():
        if t == "bg-background":
            continue
        if "shadow-[0_0_0_1px_var(--sidebar-border)]" in t:
            keep.append("border border-glass-border shadow-glass")
            continue
        if "hover:shadow-[0_0_0_1px_var(--sidebar-accent)]" in t:
            keep.append("hover:border-glass-border")
            continue
        keep.append(_sidebar_accent_to_glass(t))
    return (
        f"bg-glass-tint-subtle supports-backdrop-filter:backdrop-blur-glass {GLASS_FALLBACK} "
        + " ".join(keep)
    )


def transform_sidebar_inset(old: str) -> str:
    if "shadow-glass" in old:
        return old
    keep: list[str] = []
    for t in old.split():
        if t.endswith("shadow-sm") or t == "md:peer-data-[variant=inset]:shadow-sm":
            keep.append(t.replace("shadow-sm", "shadow-glass"))
            continue
        keep.append(t)
    return " ".join(keep)


def transform_tabs_list(old: str) -> str:
    if "border-glass-border" in old or "bg-glass" in old:
        return old
    return (
        f"{old} data-[variant=default]:border data-[variant=default]:border-glass-border "
        "data-[variant=default]:shadow-glass"
    )


def transform_tabs_trigger(old: str) -> str:
    if "data-active:shadow-glass" in old or "data-selected:shadow-glass" in old:
        return old
    keep: list[str] = []
    for t in old.split():
        if t.endswith("data-active:shadow-sm") or t.endswith("data-selected:shadow-sm"):
            keep.append(t.replace("shadow-sm", "shadow-glass"))
            continue
        keep.append(t)
    return " ".join(keep)


def transform_calendar_dropdown(old: str) -> str:
    if "border-glass-border" in old or "bg-glass" in old:
        return old
    keep = [
        t
        for t in old.split()
        if t not in ("border-input", "shadow-xs") and not t.endswith(":shadow-xs")
    ]
    return (
        f"border-glass-border bg-glass-tint-subtle supports-backdrop-filter:backdrop-blur-glass "
        f"shadow-glass {GLASS_FALLBACK} " + " ".join(keep)
    )


def transform_chart_tooltip(old: str) -> str:
    if "bg-glass" in old or "backdrop-blur-glass" in old:
        return old
    keep: list[str] = []
    for t in old.split():
        if t.startswith("bg-background") or t == "bg-background":
            continue
        if t.startswith("border-border") or t == "border-border/50":
            continue
        if t == "shadow-xl":
            continue
        keep.append(t)
    return (
        "bg-glass-tint-strong border-glass-border supports-backdrop-filter:backdrop-blur-glass-strong "
        f"shadow-glass-raised {GLASS_FALLBACK} " + " ".join(keep)
    )


def transform_table_footer(old: str) -> str:
    if "bg-glass" in old:
        return old
    keep = []
    for t in old.split():
        if t.startswith("bg-muted"):
            keep.append("bg-glass-tint-subtle")
            continue
        keep.append(t)
    return " ".join(keep)


def transform_table_row(old: str) -> str:
    if "hover:bg-glass" in old or "data-[state=selected]:bg-glass" in old:
        return old
    keep = []
    for t in old.split():
        if t.startswith("hover:bg-muted"):
            keep.append("hover:bg-glass-tint-subtle")
            continue
        if t.startswith("data-[state=selected]:bg-muted") or t == "data-[state=selected]:bg-muted":
            keep.append("data-[state=selected]:bg-glass-tint")
            continue
        if t.startswith("data-selected:bg-muted"):
            keep.append("data-selected:bg-glass-tint")
            continue
        keep.append(t)
    return " ".join(keep)


def transform_bubble_variant_default(old: str) -> str:
    if "color-mix(in_oklch,var(--primary)" in old or "backdrop-blur-glass" in old:
        return old
    keep = [
        t
        for t in old.split()
        if "bg-primary" not in t and "text-primary-foreground" not in t and "hover]:bg-primary" not in t
    ]
    return (
        "*:data-[slot=bubble-content]:bg-[color-mix(in_oklch,var(--primary)_78%,transparent)] "
        "*:data-[slot=bubble-content]:text-primary-foreground "
        "*:data-[slot=bubble-content]:border-glass-border "
        "*:data-[slot=bubble-content]:supports-backdrop-filter:backdrop-blur-glass "
        "*:data-[slot=bubble-content]:shadow-glass "
        "[&>[data-slot=bubble-content]:is(button,a):hover]:bg-[color-mix(in_oklch,var(--primary)_90%,transparent)] "
        + " ".join(keep)
    )


def transform_bubble_variant_secondary(old: str) -> str:
    if "color-mix(in_oklch,var(--secondary)" in old or "backdrop-blur-glass" in old:
        return old
    keep = [
        t
        for t in old.split()
        if "bg-secondary" not in t and "text-secondary-foreground" not in t
    ]
    return (
        "*:data-[slot=bubble-content]:bg-[color-mix(in_oklch,var(--secondary)_70%,transparent)] "
        "*:data-[slot=bubble-content]:text-secondary-foreground "
        "*:data-[slot=bubble-content]:border-glass-border "
        "*:data-[slot=bubble-content]:supports-backdrop-filter:backdrop-blur-glass "
        "*:data-[slot=bubble-content]:shadow-glass "
        "[&>[data-slot=bubble-content]:is(button,a):hover]:bg-[color-mix(in_oklch,var(--secondary)_85%,var(--foreground)_5%)] "
        + " ".join(keep)
    )


def transform_bubble_variant_muted(old: str) -> str:
    if "bg-glass-tint" in old or "backdrop-blur-glass" in old:
        return old
    keep = [t for t in old.split() if "bg-muted" not in t]
    return (
        "*:data-[slot=bubble-content]:bg-glass-tint "
        "*:data-[slot=bubble-content]:border-glass-border "
        "*:data-[slot=bubble-content]:supports-backdrop-filter:backdrop-blur-glass "
        "*:data-[slot=bubble-content]:shadow-glass "
        "[&>[data-slot=bubble-content]:is(button,a):hover]:bg-glass-tint-strong "
        + " ".join(keep)
    )


def transform_bubble_variant_outline(old: str) -> str:
    if "bg-glass-tint-subtle" in old or "backdrop-blur-glass" in old:
        return old
    keep = [
        t
        for t in old.split()
        if "bg-background" not in t
        and "border-border" not in t
        and "hover]:bg-muted" not in t
        and "hover]:bg-input" not in t
        and "hover]:text-foreground" not in t
    ]
    return (
        "*:data-[slot=bubble-content]:bg-glass-tint-subtle "
        "*:data-[slot=bubble-content]:border-glass-border "
        "*:data-[slot=bubble-content]:supports-backdrop-filter:backdrop-blur-glass "
        "*:data-[slot=bubble-content]:shadow-glass "
        "[&>[data-slot=bubble-content]:is(button,a):hover]:bg-glass-tint "
        "[&>[data-slot=bubble-content]:is(button,a):hover]:text-foreground "
        + " ".join(keep)
    )


def transform_bubble_variant_ghost(old: str) -> str:
    if "hover]:bg-glass" in old:
        return old
    keep = []
    for t in old.split():
        if "hover]:bg-muted" in t:
            keep.append(t.replace("bg-muted/50", "bg-glass-tint-subtle").replace("bg-muted", "bg-glass-tint-subtle"))
            continue
        keep.append(t)
    return " ".join(keep)


def transform_bubble_variant_destructive(old: str) -> str:
    if "backdrop-blur-glass" in old or "border-[color-mix(in_oklch,var(--destructive)" in old:
        return old
    keep = [
        t
        for t in old.split()
        if "bg-destructive" not in t and "text-destructive" not in t
    ]
    return (
        "*:data-[slot=bubble-content]:bg-[color-mix(in_oklch,var(--destructive)_18%,transparent)] "
        "*:data-[slot=bubble-content]:text-destructive "
        "*:data-[slot=bubble-content]:border-[color-mix(in_oklch,var(--destructive)_35%,transparent)] "
        "*:data-[slot=bubble-content]:supports-backdrop-filter:backdrop-blur-glass "
        "*:data-[slot=bubble-content]:shadow-glass "
        "[&>[data-slot=bubble-content]:is(button,a):hover]:bg-[color-mix(in_oklch,var(--destructive)_28%,transparent)] "
        + " ".join(keep)
    )


def transform_bubble_reactions(old: str) -> str:
    if "bg-glass" in old or "backdrop-blur-glass" in old:
        return old
    keep = [
        t
        for t in old.split()
        if t not in ("bg-muted", "ring-card") and not t.startswith("ring-card")
    ]
    return (
        f"bg-glass-tint-strong border border-glass-border ring-glass-border "
        f"supports-backdrop-filter:backdrop-blur-glass shadow-glass {GLASS_FALLBACK} "
        + " ".join(keep)
    )


def transform_attachment_media(old: str) -> str:
    if "bg-glass" in old:
        return old
    keep = []
    for t in old.split():
        if t == "bg-muted":
            keep.append("bg-glass-tint-subtle")
            continue
        keep.append(t)
    return " ".join(keep)


def transform_marker_separator(old: str) -> str:
    if "before:bg-glass-border" in old:
        return old
    return " ".join(
        t.replace("before:bg-border", "before:bg-glass-border").replace(
            "after:bg-border", "after:bg-glass-border"
        )
        for t in old.split()
    )


def transform_marker_border(old: str) -> str:
    if "border-glass-border" in old:
        return old
    return " ".join(
        "border-glass-border" if t == "border-border" else t for t in old.split()
    )


def transform_questionnaire_choice(old: str) -> str:
    if "bg-glass" in old or "backdrop-blur-glass" in old:
        return old
    keep: list[str] = []
    for t in old.split():
        if t in ("border-input", "bg-transparent", "shadow-xs") or t.startswith(
            "dark:bg-input"
        ):
            continue
        if t.startswith("hover:bg-muted"):
            keep.append("hover:bg-glass-tint")
            continue
        if t.startswith("data-checked:bg-muted") or t == "data-checked:bg-muted":
            keep.append("data-checked:bg-glass-tint")
            continue
        if t.startswith("dark:data-checked:bg-muted"):
            keep.append("dark:data-checked:bg-glass-tint")
            continue
        if t.startswith("data-checked:border-primary"):
            keep.append(t)
            continue
        keep.append(t)
    return (
        f"bg-glass-tint-subtle border-glass-border supports-backdrop-filter:backdrop-blur-glass "
        f"shadow-glass {GLASS_FALLBACK} " + " ".join(keep)
    )


def transform_questionnaire_shortcut(old: str) -> str:
    if "bg-glass" in old or "backdrop-blur-glass" in old:
        return old
    keep = [
        t
        for t in old.split()
        if t not in ("border-input", "bg-background", "shadow-xs")
    ]
    return f"border-glass-border bg-glass-tint-subtle shadow-glass {GLASS_FALLBACK} " + " ".join(
        keep
    )


def transform_questionnaire_input(old: str) -> str:
    return transform_field_control(old)


def transform_code_block_default(old: str) -> str:
    if "bg-glass" in old or "backdrop-blur-glass" in old:
        return old
    keep = [
        t
        for t in old.split()
        if t not in ("border-input",) and not t.startswith("dark:bg-input")
    ]
    return (
        f"border-glass-border bg-glass-tint-subtle supports-backdrop-filter:backdrop-blur-glass "
        f"shadow-glass {GLASS_FALLBACK} " + " ".join(keep)
    )


def transform_code_block_line_highlight(old: str) -> str:
    if "bg-glass" in old:
        return old
    keep = []
    for t in old.split():
        if t == "bg-muted":
            keep.append("bg-glass-tint")
            continue
        keep.append(t)
    return " ".join(keep)


def transform_trace_inner(old: str) -> str:
    if "border-glass-border" in old:
        return old
    keep = []
    for t in old.split():
        if t == "border-l":
            keep.extend(["border-l", "border-glass-border"])
            continue
        keep.append(t)
    return " ".join(keep)


TRANSFORMS = {
    "cn-button-variant-default": transform_button_default,
    "cn-button-variant-outline": transform_button_outline,
    "cn-button-variant-secondary": transform_button_secondary,
    "cn-button-variant-ghost": transform_button_ghost,
    "cn-button-variant-destructive": transform_button_destructive,
    "cn-card": transform_card,
    "cn-input": transform_input,
    "cn-dialog-overlay": transform_dialog_overlay,
    "cn-dialog-content": transform_dialog_content,
    "cn-dialog-overlay-aria": transform_dialog_overlay,
    "cn-dialog-content-aria": transform_dialog_content,
    "cn-button-group-text": transform_button_group_text,
    "cn-button-group-separator": transform_button_group_separator,
    "cn-field-label": transform_field_label,
    "cn-input-group": transform_field_control,
    "cn-textarea": transform_field_control,
    "cn-native-select": transform_field_control,
    "cn-input-otp-slot": transform_field_control,
    "cn-accordion": transform_accordion_shell,
    "cn-accordion-item": transform_accordion_item,
    "cn-alert": transform_alert_root,
    "cn-alert-variant-default": transform_alert_variant,
    "cn-alert-variant-destructive": transform_alert_variant,
    "cn-alert-dialog-overlay": transform_dialog_overlay,
    "cn-alert-dialog-content": transform_dialog_content,
    "cn-alert-dialog-overlay-aria": transform_dialog_overlay,
    "cn-alert-dialog-content-aria": transform_dialog_content,
    "cn-alert-dialog-media": transform_alert_dialog_media,
    "cn-checkbox": transform_checkbox_like,
    "cn-radio-group-item": transform_checkbox_like,
    "cn-switch": transform_switch,
    "cn-slider-track": transform_slider_track,
    "cn-slider-thumb": transform_slider_thumb,
    "cn-toggle": transform_toggle,
    "cn-toggle-variant-outline": transform_toggle_outline,
    "cn-toggle-group": transform_toggle_group,
    "cn-toggle-group-item": transform_toggle_group_item,
    "cn-menu-translucent": transform_menu_translucent,
    "cn-combobox-content": transform_combobox_content,
    "cn-combobox-content-aria": transform_combobox_content,
    "cn-combobox-chips": transform_field_control,
    "cn-combobox-chip": transform_combobox_chip,
    "cn-combobox-separator": transform_combobox_separator,
    "cn-command": transform_command_root,
    "cn-command-input-group": transform_command_input_group,
    "cn-command-separator": transform_combobox_separator,
    "cn-command-item": transform_command_item,
    "cn-command-item-aria": transform_command_item,
    "cn-context-menu-content": transform_combobox_content,
    "cn-context-menu-content-aria": transform_combobox_content,
    "cn-context-menu-sub-content": transform_combobox_content,
    "cn-context-menu-sub-content-aria": transform_combobox_content,
    "cn-context-menu-separator": transform_combobox_separator,
    "cn-drawer-overlay": transform_dialog_overlay,
    "cn-drawer-content": transform_dialog_content,
    "cn-drawer-popup": transform_dialog_content,
    "cn-drawer-handle": transform_alert_dialog_media,
    "cn-dropdown-menu-content": transform_combobox_content,
    "cn-dropdown-menu-content-aria": transform_combobox_content,
    "cn-dropdown-menu-sub-content": transform_combobox_content,
    "cn-dropdown-menu-sub-content-aria": transform_combobox_content,
    "cn-dropdown-menu-separator": transform_combobox_separator,
    "cn-hover-card-content": transform_combobox_content,
    "cn-hover-card-content-aria": transform_combobox_content,
    "cn-popover-content": transform_combobox_content,
    "cn-popover-content-aria": transform_combobox_content,
    "cn-select-trigger": transform_field_control,
    "cn-select-content": transform_combobox_content,
    "cn-select-content-aria": transform_combobox_content,
    "cn-select-separator": transform_combobox_separator,
    "cn-sheet-overlay": transform_dialog_overlay,
    "cn-sheet-content": transform_dialog_content,
    "cn-menubar": transform_menubar_root,
    "cn-menubar-content": transform_combobox_content,
    "cn-menubar-sub-content": transform_combobox_content,
    "cn-menubar-separator": transform_combobox_separator,
    "cn-menubar-trigger": transform_menubar_trigger,
    "cn-navigation-menu-viewport": transform_combobox_content,
    "cn-navigation-menu-popup": transform_combobox_content,
    "cn-navigation-menu-content": transform_nav_menu_content,
    "cn-navigation-menu-trigger": transform_nav_menu_trigger,
    "cn-toast": transform_toast,
    "cn-tooltip-content": transform_tooltip_content,
    "cn-tooltip-content-aria": transform_tooltip_content,
    "cn-breadcrumb-link": transform_breadcrumb_link,
    "cn-resizable-handle-icon": transform_resizable_handle_icon,
    "cn-scroll-area-thumb": transform_scroll_area_thumb,
    "cn-sidebar-inner": transform_sidebar_inner,
    "cn-sidebar-input": transform_sidebar_input,
    "cn-sidebar-separator": transform_sidebar_separator,
    "cn-sidebar-inset": transform_sidebar_inset,
    "cn-sidebar-group-action": transform_sidebar_interactive,
    "cn-sidebar-menu-button": transform_sidebar_interactive,
    "cn-sidebar-menu-button-aria": transform_sidebar_interactive,
    "cn-sidebar-menu-button-variant-default": transform_sidebar_interactive,
    "cn-sidebar-menu-button-variant-outline": transform_sidebar_menu_button_outline,
    "cn-sidebar-menu-action": transform_sidebar_interactive,
    "cn-sidebar-menu-sub-button": transform_sidebar_interactive,
    "cn-tabs-list": transform_tabs_list,
    "cn-tabs-trigger": transform_tabs_trigger,
    "cn-tabs-trigger-aria": transform_tabs_trigger,
    "cn-calendar-dropdown-root": transform_calendar_dropdown,
    "cn-chart-tooltip": transform_chart_tooltip,
    "cn-table-footer": transform_table_footer,
    "cn-table-row": transform_table_row,
    "cn-table-row-aria": transform_table_row,
    "cn-bubble-variant-default": transform_bubble_variant_default,
    "cn-bubble-variant-secondary": transform_bubble_variant_secondary,
    "cn-bubble-variant-muted": transform_bubble_variant_muted,
    "cn-bubble-variant-outline": transform_bubble_variant_outline,
    "cn-bubble-variant-ghost": transform_bubble_variant_ghost,
    "cn-bubble-variant-destructive": transform_bubble_variant_destructive,
    "cn-bubble-reactions": transform_bubble_reactions,
    "cn-attachment-media": transform_attachment_media,
    "cn-marker-variant-separator": transform_marker_separator,
    "cn-marker-variant-border": transform_marker_border,
    "cn-questionnaire-choice": transform_questionnaire_choice,
    "cn-questionnaire-shortcut": transform_questionnaire_shortcut,
    "cn-questionnaire-input": transform_questionnaire_input,
    "cn-code-block-variant-default": transform_code_block_default,
    "cn-code-block-line-variant-highlighted": transform_code_block_line_highlight,
    "cn-code-block-line-variant-added": transform_code_block_line_highlight,
    "cn-trace-collapsible-content-inner": transform_trace_inner,
}


def write_tokens() -> None:
    tokens = ROOT / "apps/v4/app/glass-tokens.css"
    tokens.write_text(
        """/* Glass material tokens for the glass UI conversion.
   Installed components that reference these variables need the same
   declarations in the consumer theme (see docs/glass-ui-conversion.md). */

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
  /* Cool translucent tint inspired by examples/glass-cursor-reference. */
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
  /* Match page background so dark glass reads transparent rather than tinted. */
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
"""
    )
    print("wrote", tokens)

    globals_path = ROOT / "apps/v4/app/globals.css"
    g = globals_path.read_text()
    if "glass-tokens.css" not in g:
        g = g.replace(
            '@import "./legacy-themes.css";',
            '@import "./legacy-themes.css";\n@import "./glass-tokens.css";',
        )
        globals_path.write_text(g)
        print("patched globals.css")
    else:
        print("globals already imports glass-tokens")


def patch_styles() -> None:
    styles_dir = ROOT / "apps/v4/registry/styles"
    for path in sorted(styles_dir.glob("style-*.css")):
        css = path.read_text()
        report: list[str] = []
        for sel, fn in TRANSFORMS.items():
            css2, found = set_apply(css, sel, fn)
            if found:
                css = css2
                report.append(sel)
            elif not sel.endswith("-aria"):
                report.append(f"MISSING:{sel}")
        path.write_text(css)
        print(path.name, ",".join(report))


if __name__ == "__main__":
    write_tokens()
    patch_styles()
    print("done")
