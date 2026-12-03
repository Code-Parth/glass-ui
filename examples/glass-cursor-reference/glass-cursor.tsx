// Reference example only. This cursor is not part of the glass UI registry.
"use client";

import * as React from "react";
import "./glass-cursor.css";

// A cursor of liquid glass, rendered once for the whole page. Idle, it is a
// small round lens that bends what is under it and stretches as it moves.
// Over something to press it latches on: it grows to wrap the target, and only
// its rim bends, so the target itself stays sharp. Over text it narrows to an
// I-beam. It replaces the pointer for a mouse only; touch and pen keep their
// own.
//
// The bending is an SVG filter used as a backdrop-filter, which only Chromium
// draws. Elsewhere the glass is frosted instead (see glass-cursor.css).

// What it latches onto: anything pressed as one thing. Surfaces that are
// dragged (a slider's track, a knob, a wheel) keep the free lens.
const targets = [
  "a[href]",
  "a[tabindex]",
  "button:not(:disabled)",
  "select",
  "summary",
  '[role="button"]',
  '[role="link"]',
  '[role="tab"]',
  '[role="checkbox"]',
  '[role="switch"]',
  '[role="radio"]',
  '[role^="menuitem"]',
  '[role="spinbutton"]',
  // A wheel's options turn under the pointer while the wheel is dragged as
  // one, so they are not targets one by one.
  '[role="option"]:not([data-kit="wheel-item"])',
  '[data-cursor="latch"]',
].join(", ");
// Where it is an I-beam instead.
const editable =
  'input:not([type="button"], [type="submit"], [type="reset"], [type="checkbox"], [type="radio"], [type="range"], [type="color"], [type="file"]), textarea, [contenteditable]:not([contenteditable="false"])';

const idleSize = 28;
// The largest target it latches onto: past this, wrapping it would cover too
// much of the page. A row in a list or a palette is wide but short, and is
// still one thing to press.
const largest = { width: 960, height: 200 };
// The most room it leaves round a target, across and down. A neighbor nearer
// than this takes it lower (see room).
const pad = { x: 10, y: 6 };
// How far a held pointer moves before the press is a drag, as the platforms
// tell a click from a drag.
const dragSlop = 4;
// The I-beam's width, and its height against the text's size.
const beam = { width: 3, height: 1.25 };
// How far a latched pill leans toward the pointer, as if pulled by it.
const lean = 0.08;
// The displacement, in pixels, at the rim. Red, green and blue bend by a
// little more and a little less than it, for a hint of color at the edge.
const bend = { red: 17, green: 16, blue: 15 };
const only = {
  red: "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  green: "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  blue: "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0",
};

// The lens, as a displacement map: red is the shift across, green the shift
// down, and mid-gray none. Nothing moves at the center; toward the rim, what
// shows is taken from further in, as through the curved edge of a drop.
function lensMap(size = 96) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const context = canvas.getContext("2d");
  if (!context) return "";
  const image = context.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const nx = ((x + 0.5) / size) * 2 - 1;
      const ny = ((y + 0.5) / size) * 2 - 1;
      // Flat in the middle, steep at the rim.
      const strength = Math.min(1, Math.hypot(nx, ny)) ** 4;
      const i = (y * size + x) * 4;
      image.data[i] = 128 - nx * strength * 127;
      image.data[i + 1] = 128 - ny * strength * 127;
      image.data[i + 2] = 128;
      image.data[i + 3] = 255;
    }
  }
  context.putImageData(image, 0, 0);
  return canvas.toDataURL();
}

// Corner radii in border-radius order: top-left, top-right, bottom-right,
// bottom-left.
type Corners = [number, number, number, number];
type Box = { x: number; y: number; w: number; h: number; r: Corners };

const corners = [
  "border-top-left-radius",
  "border-top-right-radius",
  "border-bottom-right-radius",
  "border-bottom-left-radius",
] as const;
const round = (r: number): Corners => [r, r, r, r];
const rounding = (style: CSSStyleDeclaration) =>
  corners.map((corner) => parseFloat(style.getPropertyValue(corner)) || 0);

type Edges = { left: number; top: number; right: number; bottom: number };

// Parts that print their label beside their cap, inside the same element: a
// tab's word under its key, a segment's number under its key, a slide
// switch's stop beside the lever's slot. Named rather than guessed, since a
// menu item or a row also has text at one side and empty room at the other.
const labelled =
  '[data-kit="tab"], [data-kit="segment"], [data-kit="slide-switch-stop"]';

// The part of a target that is the control: for a labelled part, its cap
// without the words; for anything else, its box.
function cap(target: Element): Edges {
  const box = target.getBoundingClientRect();
  const edges = {
    left: box.left,
    top: box.top,
    right: box.right,
    bottom: box.bottom,
  };
  if (!target.matches(labelled)) return edges;
  // A cap drawn as a positioned pseudo-element, as a segment's is, is where
  // its style puts it, inside the target's padding box.
  for (const part of ["::before", "::after"]) {
    const style = getComputedStyle(target, part);
    if (style.content === "none" || style.position !== "absolute") continue;
    const [left, top, width, height] = [
      style.left,
      style.top,
      style.width,
      style.height,
    ].map(parseFloat);
    if (![left, top].every(Number.isFinite) || width < 12 || height < 12)
      continue;
    const x = box.left + (target as HTMLElement).clientLeft + left;
    const y = box.top + (target as HTMLElement).clientTop + top;
    return { left: x, top: y, right: x + width, bottom: y + height };
  }
  // Otherwise the label is a band of text along one edge, and the cap is the
  // rest, less the gap between them.
  const range = document.createRange();
  const walker = document.createTreeWalker(target, NodeFilter.SHOW_TEXT);
  let text: Edges | null = null;
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (!node.textContent?.trim()) continue;
    range.selectNodeContents(node);
    const r = range.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    text = text
      ? {
          left: Math.min(text.left, r.left),
          top: Math.min(text.top, r.top),
          right: Math.max(text.right, r.right),
          bottom: Math.max(text.bottom, r.bottom),
        }
      : r;
  }
  if (!text) return edges;
  const style = getComputedStyle(target);
  // The gap between cap and label, and a little more, so the glass's rim and
  // its lean toward the pointer stay off the words.
  const across = (parseFloat(style.columnGap) || 0) + 4;
  const down = (parseFloat(style.rowGap) || 0) + 4;
  // How close to an edge the label's glyphs come, its line's leading and a
  // stop's inset aside, and the least of a cap worth wrapping.
  const near = 8;
  const least = 12;
  if (box.bottom - text.bottom <= near && text.top - down - box.top >= least)
    return { ...edges, bottom: text.top - down };
  if (text.top - box.top <= near && box.bottom - text.bottom - down >= least)
    return { ...edges, top: text.bottom + down };
  if (text.left - box.left <= near && box.right - text.right - across >= least)
    return { ...edges, left: text.right + across };
  if (box.right - text.right <= near && text.left - across - box.left >= least)
    return { ...edges, right: text.left - across };
  return edges;
}

// How a target is rounded: its own corners, or, where it has none and draws
// its cap as a pseudo-element (the tab's is its ::after), the cap's. Null for
// a target square all round, like a text link.
function shape(target: Element) {
  for (const part of [null, "::after", "::before"]) {
    const style = getComputedStyle(target, part);
    if (part && style.content === "none") continue;
    const radii = rounding(style);
    if (radii.some(Boolean))
      return { radii, corner: style.getPropertyValue("corner-shape") };
  }
  return null;
}

// The room round a target: the most, or the gap to the nearest control beside
// it. In a tight group (keys, segments, a toolbar) the glass then ends where
// the next control starts instead of covering it.
function room(target: Element) {
  // A target can fix its own room, as a link inside a card where the glass
  // should hug it: `data-cursor-room="2"` is 2px all round.
  const fixed = parseFloat(target.getAttribute("data-cursor-room") ?? "");
  if (Number.isFinite(fixed)) return { x: fixed, y: fixed };
  const box = cap(target);
  // A labelled part's words sit just past its cap: the glass keeps close, so
  // it does not spread over them.
  let { x, y } = target.matches(labelled) ? { x: 2, y: 2 } : pad;
  for (const other of target.parentElement?.children ?? []) {
    if (other === target) continue;
    if (!other.matches(targets) && !other.querySelector(targets)) continue;
    const r = other.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    if (r.top < box.bottom && r.bottom > box.top) {
      x = Math.min(x, Math.max(0, r.left - box.right, box.left - r.right));
    }
    if (r.left < box.right && r.right > box.left) {
      y = Math.min(y, Math.max(0, r.top - box.bottom, box.top - r.bottom));
    }
  }
  return { x, y };
}

function GlassCursor() {
  const root = React.useRef<HTMLDivElement>(null);
  const position = React.useRef<HTMLDivElement>(null);
  const shell = React.useRef<HTMLDivElement>(null);
  const lens = React.useRef<SVGFEImageElement>(null);
  const filter = React.useId();

  React.useEffect(() => {
    const cursor = root.current;
    const mover = position.current;
    const glass = shell.current;
    const image = lens.current;
    if (!cursor || !mover || !glass || !image) return;
    // A mouse or trackpad is somewhere; on a touch-only device there is no
    // pointer to replace.
    if (!matchMedia("(any-hover: hover) and (any-pointer: fine)").matches) {
      return;
    }
    image.setAttribute("href", lensMap());
    // Only Chromium draws an SVG filter as a backdrop-filter; userAgentData is
    // Chromium's alone.
    cursor.dataset.refracts = String("userAgentData" in navigator);
    const still = matchMedia("(prefers-reduced-motion: reduce)");

    // A modal dialog or an open popover is drawn in the top layer, over any
    // z-index, and the native cursor is hidden under it too. So the glass is
    // a popover itself, and whenever something else enters the top layer it
    // is shown again, which puts it back on top.
    const raise = () => {
      if (cursor.matches(":popover-open")) cursor.hidePopover();
      cursor.showPopover();
    };
    raise();
    const toggled = (event: Event) => {
      if (event.target !== cursor && (event as ToggleEvent).newState === "open")
        raise();
    };
    // Dialogs fire no toggle event in every browser; their open attribute
    // says the same.
    const opened = new MutationObserver((changes) => {
      if (changes.some(({ target }) => (target as Element).matches(":modal")))
        raise();
    });
    opened.observe(document.body, {
      attributes: true,
      attributeFilter: ["open"],
      subtree: true,
    });

    const pointer = { x: -100, y: -100 };
    const now: Box = {
      x: -100,
      y: -100,
      w: idleSize,
      h: idleSize,
      r: round(idleSize / 2),
    };
    let target: Element | null = null;
    let space = pad;
    // The text field under the pointer, and the I-beam's height in it.
    let field: Element | null = null;
    let caret = 20;
    let visible = false;
    // The primary button is down: whatever the glass was doing at the press,
    // it keeps doing until the release.
    let held = false;
    const pressed = { x: 0, y: 0 };
    let press = 1;
    let frame = 0;

    const goal = (): Box => {
      if (field) {
        return {
          ...pointer,
          w: beam.width,
          h: caret,
          r: round(beam.width / 2),
        };
      }
      if (!target) {
        return { ...pointer, w: idleSize, h: idleSize, r: round(idleSize / 2) };
      }
      const box = cap(target);
      const cx = (box.left + box.right) / 2;
      const cy = (box.top + box.bottom) / 2;
      const w = box.right - box.left + space.x * 2;
      const h = box.bottom - box.top + space.y * 2;
      // A target with its own rounding keeps it corner by corner, grown by the
      // room round it so the glass stays concentric: a key in the keyboard's
      // corner keeps its one larger corner, and a square corner stays square.
      // A target square all round, like a text link, gets a pill.
      const own = shape(target)?.radii;
      const most = Math.min(w, h) / 2;
      const grow = Math.min(space.x, space.y);
      const r = own
        ? (own.map((o) => Math.min(o && o + grow, most)) as Corners)
        : round(most);
      return {
        x: cx + (pointer.x - cx) * lean,
        y: cy + (pointer.y - cy) * lean,
        w,
        h,
        r,
      };
    };

    const step = () => {
      frame = 0;
      if (target && !target.isConnected) target = null;
      if (field && !field.isConnected) field = null;
      const to = goal();
      // The I-beam sits exactly at the pointer, as the native one does, so
      // text is selected where it looks like it will be. So does a free lens
      // while it drags something: a slider's thumb or a knob follows the
      // pointer, and a lens trailing behind would look like it was slipping.
      const pinned = field || (held && !target);
      const ease = still.matches || pinned ? 1 : target ? 0.22 : 0.35;
      const vx = (to.x - now.x) * ease;
      const vy = (to.y - now.y) * ease;
      now.x += vx;
      now.y += vy;
      now.w += (to.w - now.w) * (still.matches ? 1 : 0.22);
      now.h += (to.h - now.h) * (still.matches ? 1 : 0.22);
      now.r = now.r.map(
        (r, i) => r + (to.r[i] - r) * (still.matches ? 1 : 0.22),
      ) as Corners;
      // A moving lens stretches along its path, as a drop does.
      const stretch =
        target || pinned || still.matches
          ? 0
          : Math.min(Math.hypot(vx, vy) / 60, 0.22);
      const angle = Math.atan2(vy, vx);
      mover.style.transform = `translate3d(${now.x}px, ${now.y}px, 0)`;
      glass.style.width = `${now.w}px`;
      glass.style.height = `${now.h}px`;
      ["--tl", "--tr", "--br", "--bl"].forEach((name, i) =>
        glass.style.setProperty(name, `${now.r[i]}px`),
      );
      glass.style.transform = `translate(-50%, -50%) rotate(${angle}rad) scale(${(1 + stretch) * press}, ${(1 - stretch * 0.6) * press}) rotate(${-angle}rad)`;
      // The lens is drawn at the glass's size, so it bends the same at any.
      image.setAttribute("width", String(now.w));
      image.setAttribute("height", String(now.h));
      const settled =
        Math.abs(to.x - now.x) < 0.1 &&
        Math.abs(to.y - now.y) < 0.1 &&
        Math.abs(to.w - now.w) < 0.1 &&
        Math.abs(to.h - now.h) < 0.1 &&
        now.r.every((r, i) => Math.abs(to.r[i] - r) < 0.1);
      if (!settled) frame = requestAnimationFrame(step);
    };
    const kick = () => {
      if (!frame) frame = requestAnimationFrame(step);
    };

    const show = () => {
      if (visible) return;
      visible = true;
      // Appear where the pointer is, not fly in from where it was last seen.
      now.x = pointer.x;
      now.y = pointer.y;
      cursor.dataset.visible = "true";
      document.documentElement.setAttribute("data-glass-cursor", "");
    };
    const hide = () => {
      if (!visible) return;
      visible = false;
      target = null;
      field = null;
      held = false;
      cursor.dataset.visible = "false";
      document.documentElement.removeAttribute("data-glass-cursor");
    };

    // What the glass does over this element: an I-beam, latched, or free.
    const aim = (under: Element | null) => {
      const text = under?.closest(editable) ?? null;
      if (text !== field) {
        field = text;
        const size = text ? parseFloat(getComputedStyle(text).fontSize) : 0;
        caret = Math.min(32, Math.max(14, (size || 16) * beam.height));
      }
      const found = text ? null : (under?.closest(targets) ?? null);
      const box = found?.getBoundingClientRect();
      const next =
        found &&
        box &&
        box.width <= largest.width &&
        box.height <= largest.height
          ? found
          : null;
      if (next !== target) {
        target = next;
        if (target) space = room(target);
      }
      cursor.dataset.mode = field ? "text" : target ? "latch" : "free";
      // Corners drawn the target's way: the hardware skin draws squircles,
      // which round corners on the glass would not follow. A target with no
      // rounding of its own gets a round pill, whatever its corner-shape says.
      glass.style.setProperty(
        "corner-shape",
        (target && shape(target)?.corner) || "",
      );
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return hide();
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      // Held down, the glass stays with what was pressed: a lever dragged
      // across a slide switch's stops does not latch onto each one it
      // passes, and a selection dragged out of a field keeps the I-beam.
      // A press that moves is a drag, and a latched glass lets go of its
      // target to follow the pointer: pressing a slide switch's stop picks
      // up its lever, which the glass then carries.
      if (!held) aim(event.target instanceof Element ? event.target : null);
      else if (
        target &&
        Math.hypot(pointer.x - pressed.x, pointer.y - pressed.y) > dragSlop
      ) {
        target = null;
        cursor.dataset.mode = "free";
        glass.style.setProperty("corner-shape", "");
      }
      show();
      kick();
    };
    const down = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      held = event.button === 0;
      pressed.x = event.clientX;
      pressed.y = event.clientY;
      press = 0.92;
      kick();
    };
    const up = () => {
      if (held) {
        held = false;
        // Let go somewhere else than it was pressed, it takes up what is
        // under it now.
        if (visible) aim(document.elementFromPoint(pointer.x, pointer.y));
      }
      press = 1;
      kick();
    };
    // The pointer left the window: no event says so but this one.
    const out = (event: MouseEvent) => {
      if (!event.relatedTarget) hide();
    };
    // A latched target moves when the page scrolls under it.
    const scroll = () => {
      if (target) kick();
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down, { passive: true });
    window.addEventListener("pointerup", up, { passive: true });
    window.addEventListener("pointercancel", up, { passive: true });
    document.addEventListener("mouseout", out);
    window.addEventListener("blur", hide);
    window.addEventListener("scroll", scroll, { capture: true, passive: true });
    document.addEventListener("toggle", toggled, true);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      document.removeEventListener("mouseout", out);
      window.removeEventListener("blur", hide);
      window.removeEventListener("scroll", scroll, { capture: true });
      document.removeEventListener("toggle", toggled, true);
      opened.disconnect();
      cancelAnimationFrame(frame);
      if (cursor.matches(":popover-open")) cursor.hidePopover();
      document.documentElement.removeAttribute("data-glass-cursor");
    };
  }, []);

  return (
    <div
      ref={root}
      popover="manual"
      data-kit="glass-cursor"
      data-visible="false"
      data-mode="free"
      aria-hidden
    >
      <svg data-part="defs" width="0" height="0" focusable="false">
        <filter
          id={filter}
          x="0"
          y="0"
          width="100%"
          height="100%"
          colorInterpolationFilters="sRGB"
        >
          <feImage
            ref={lens}
            x="0"
            y="0"
            width={idleSize}
            height={idleSize}
            preserveAspectRatio="none"
            result="lens"
          />
          {(["red", "green", "blue"] as const).map((channel) => (
            <React.Fragment key={channel}>
              <feDisplacementMap
                in="SourceGraphic"
                in2="lens"
                scale={bend[channel]}
                xChannelSelector="R"
                yChannelSelector="G"
                result={`${channel}-bent`}
              />
              <feColorMatrix
                in={`${channel}-bent`}
                type="matrix"
                values={only[channel]}
                result={channel}
              />
            </React.Fragment>
          ))}
          <feComposite
            in="red"
            in2="green"
            operator="arithmetic"
            k2={1}
            k3={1}
            result="red-green"
          />
          <feComposite
            in="red-green"
            in2="blue"
            operator="arithmetic"
            k2={1}
            k3={1}
          />
        </filter>
      </svg>
      <div ref={position} data-part="position">
        <div
          ref={shell}
          data-part="shell"
          style={{ "--lens": `url("#${filter}")` } as React.CSSProperties}
        >
          <span data-part="shadow" />
          <span data-part="refractor" />
          <span data-part="tint" />
          <span data-part="bevel" />
          <span data-part="highlight" />
          <span data-part="rim" />
        </div>
      </div>
    </div>
  );
}

export { GlassCursor };
