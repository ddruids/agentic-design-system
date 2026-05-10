# Elevation

> **Status:** Not in active use. Placeholder for future.

Bungee does not currently use elevation (drop shadows) to communicate surface hierarchy. This is a deliberate design decision, not an oversight.

---

## Why no shadows

The brand aesthetic favors **flat, bold surfaces** with strong color and clear typographic hierarchy. Shadows would dilute that aesthetic and add visual weight that doesn't carry meaning in our interface.

Surface hierarchy is communicated through:

- **Layer tokens** (`Layer 1`, `Layer 2`, `Layer 3`) — each surface has a distinct background color
- **Border Subtle** — used on elevated surfaces in light mode where layers collapse to white

See `color.md` for surface tokens.

---

## Where this becomes relevant

The one place the no-shadow decision creates friction: **light mode's `Layer 2` and `Layer 3` both resolve to `#FFFFFF`.** Without shadows or color difference, an elevated surface (modal, popover) reads identically to a regular card.

Two solutions are documented in `color.md`:

1. Remap `Layer 3` to `Grey/50` so modals and popovers have a tinted background
2. Lean on `Border Subtle` to differentiate elevated surfaces

Either is acceptable; the choice is up to the Design System Owner.

---

## Future use

If Bungee later decides shadows fit the visual language — for example, to support a more layered marketing surface or to differentiate floating mobile sheets from cards — this file would be expanded with shadow tokens.

A starter scale would look like:

| Token | Value (illustrative) | Use |
|---|---|---|
| `shadow/sm` | `0 1px 2px rgba(0,0,0,0.2)` | Subtle separation |
| `shadow/md` | `0 4px 8px rgba(0,0,0,0.3)` | Standard elevated surfaces |
| `shadow/lg` | `0 10px 20px rgba(0,0,0,0.4)` | Modals, prominent surfaces |
| `shadow/overlay` | `0 20px 40px rgba(0,0,0,0.6)` | Fullscreen overlays |

These are illustrative only — they would need real values tuned to Bungee's surfaces and tested in both modes.
