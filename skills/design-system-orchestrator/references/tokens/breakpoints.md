# Breakpoints

Three named breakpoints define responsive layout behavior. Values represent the `min-width` at which each range begins (mobile-first).

---

## Tokens

| Token | Value | Range |
|---|---|---|
| `breakpoint-mobile` | 440px | 440 – 809 |
| `breakpoint-tablet` | 810px | 810 – 1279 |
| `breakpoint-desktop` | 1280px | 1280+ |

---

## Notes

- Anything below 440px is treated as small-mobile and inherits mobile styles (no separate breakpoint)
- 810 aligns with iPad portrait width — tablet styles kick in at that surface
- 1280 is the canonical laptop/desktop threshold

---

## Rules

- Layout shifts happen at system-defined breakpoints only
- Avoid component-specific custom breakpoints
- Design at each of the three widths, not at arbitrary intermediate sizes

---

## Caveat

There is no breakpoint below 440px. Devices narrower than that (older iPhone SE at 375px, Galaxy Fold closed at 280px) inherit mobile styles. Pressure-test critical flows at 360px before assuming all mobile devices are covered.
