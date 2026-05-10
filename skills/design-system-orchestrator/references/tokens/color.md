## Color

Bungee's color system is designed to be **bold, energetic, and instantly recognizable**. Each color plays a specific role in communicating movement, clarity, and confidence across our touchpoints. Our palette balances vibrancy with function supporting both expressive marketing moments and precise product UI.

The system is structured in two layers:

- **Core Colors** — raw palette primitives. Never used directly in UI.
- **Semantic Colors** — role-based tokens (Background, Primary Text, Button Primary, Accent pairs, etc.) that reference Core Colors and flip per theme mode. These are what components consume.

---

## Core Colors (primitive)

Do **not** use raw palette values directly in UI — they exist only to build semantic tokens.

### Yellow
| Step | Value |
|---|---|
| 50 | `#FFFBEB` |
| 100 | `#FFF2BB` |
| 200 | `#FFEA8B` |
| 300 | `#FFD939` |
| 400 | `#FFD219` |
| 500 | `#FDC800` |
| 600 | `#E6B600` |
| 700 | `#B79000` |
| 800 | `#705900` |
| 900 | `#272516` |

### Pink
| Step | Value |
|---|---|
| 50 | `#FFF2F6` |
| 100 | `#FFD6E4` |
| 200 | `#FFC2D7` |
| 300 | `#FFA7C5` |
| 400 | `#FF95BA` |
| 500 | `#FF7BA9` |
| 600 | `#E8709A` |
| 700 | `#B55778` |
| 800 | `#8C445D` |
| 900 | `#241419` |

### Green
| Step | Value |
|---|---|
| 50 | `#E6FAEF` |
| 100 | `#B0EFCE` |
| 200 | `#8AE8B6` |
| 300 | `#54DD94` |
| 400 | `#33D680` |
| 500 | `#00CC60` |
| 600 | `#00BA57` |
| 700 | `#009144` |
| 800 | `#007035` |
| 900 | `#14251D` |

### Violet
| Step | Value |
|---|---|
| 50 | `#F6F4FF` |
| 100 | `#E3DEFF` |
| 200 | `#D5CDFF` |
| 300 | `#C3B7FF` |
| 400 | `#AE9FF9` |
| 500 | `#A593FF` |
| 600 | `#9686E8` |
| 700 | `#7568B5` |
| 800 | `#5B518C` |
| 900 | `#141424` |

### Orange
| Step | Value |
|---|---|
| 50 | `#FFF0EA` |
| 100 | `#FFD0BF` |
| 200 | `#FFB9A0` |
| 300 | `#FF9875` |
| 400 | `#FF855A` |
| 500 | `#FF6631` |
| 600 | `#E85D2D` |
| 700 | `#B54823` |
| 800 | `#8C381B` |
| 900 | `#36211A` |

### Turquoise
| Step | Value |
|---|---|
| 50 | `#F1F9F8` |
| 100 | `#B3EFED` |
| 200 | `#8AEEEA` |
| 300 | `#66ECE7` |
| 400 | `#48E9E3` |
| 500 | `#1EDCD5` |
| 600 | `#10CBC5` |
| 700 | `#07A49F` |
| 800 | `#026764` |
| 900 | `#002927` |

### Grey
| Step | Value |
|---|---|
| 50 | `#F9FAFB` |
| 100 | `#E8E9EA` |
| 200 | `#BEBFC0` |
| 300 | `#747677` |
| 400 | `#4D4F52` |
| 500 | `#373A3E` |
| 600 | `#26282B` |
| 700 | `#1F2023` |
| 800 | `#1F2124` |
| 900 | `#161718` |

---

## Semantic Colors

Every semantic token is an alias to a Core Colors value. Use these in UI — never the primitives.

### Surfaces
| Token | Value |
|---|---|
| Background | `Grey/800` · `#1F2124` |
| Layer 1 | `Grey/900` · `#161718` |
| Layer 2 | `Grey/700` · `#1F2023` |
| Layer 3 | `Grey/600` · `#26282B` |

### Text
| Token | Value |
|---|---|
| Primary Text | `Grey/50` · `#F9FAFB` |
| Secondary Text | `Grey/200` · `#BEBFC0` |
| Link | `Yellow/200` · `#FFEA8B` |

### Button
| Token | Value |
|---|---|
| Button Primary | `Yellow/400` · `#FFD219` |
| Button Primary Hover | `Yellow/300` · `#FFD939` |
| Button Primary Text | `Grey/700` · `#1F2023` |
| Button Disabled | `Grey/700` · `#1F2023` |
| Button Disabled Hover | `Grey/600` · `#26282B` |
| Button Disabled Text | `Secondary Text` |

### Icon
| Token | Value |
|---|---|
| Icon Primary | `Grey/100` · `#E8E9EA` |
| Icon Primary 1 | `Grey/200` · `#BEBFC0` |

### Border
| Token | Value |
|---|---|
| Border Strong | `Grey/500` · `#373A3E` |
| Border Subtle | `Grey/600` · `#26282B` |
| Border Warning | `Yellow/200` · `#FFEA8B` |
| Border Error | `Orange/300` · `#FF9875` |

### Accent pairs
Each accent ships with a foreground and background pair intended to be used together.

| Pair | Foreground / Background |
|---|---|
| Accent 1 | `Yellow/200` · `#FFEA8B` / `Yellow/900` · `#272516` |
| Accent 2 | `Violet/400` · `#AE9FF9` / `Violet/900` · `#141424` |
| Accent 3 | `Green/200` · `#8AE8B6` / `Green/900` · `#14251D` |
| Accent 4 | `Orange/300` · `#FF9875` / `Orange/900` · `#36211A` |
| Accent 5 | `Pink/300` · `#FFA7C5` / `Pink/900` · `#241419` |
| Accent 6 | `Turquoise/200` · `#8AEEEA` / `Turquoise/900` · `#002927` |
