## Space

T-shirt sizing scale following a **geometric progression** — each step doubles the previous one. This keeps spacing relationships consistent across the system and avoids the ambiguity of intermediate values like 20 or 24.

| Token | Value | Step |
|---|---|---|
| Spacing - none | 0 | — |
| Spacing - XXS | 2 | base |
| Spacing - XS | 4 | ×2 |
| Spacing - S | 8 | ×2 |
| Spacing - M | 16 | ×2 |
| Spacing - L | 32 | ×2 |
| Spacing - XL | 64 | ×2 |
| Spacing - XXL | 128 | ×2 |
| Spacing - XXXL | 256 | ×2 |

**Rules**
- Use for padding, margin, and gap — never custom values
- `XXS/XS/S` for intra-component rhythm (label ↔ input, icon ↔ text)
- `M/L` for component-to-component spacing
- `XL+` for section breaks and layout-level structure
- If a value in between two steps feels right, use the nearer token and adjust surrounding spacing to match — don't introduce `20` or `24`
