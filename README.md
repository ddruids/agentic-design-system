# Agentic Design System

A multi-agent design system skill that manages documentation, tokens, consistency, UX copy, implementation, and validation through specialized agents. Works with Claude Code, Cursor, Windsurf, GitHub Copilot, Lovable, and Gemini.

## Installation

```sh
npx github:ddruids/agentic-design-system
```

Select your platform when prompted. Or pass it directly:

```sh
npx github:ddruids/agentic-design-system claude-code
npx github:ddruids/agentic-design-system cursor
npx github:ddruids/agentic-design-system windsurf
npx github:ddruids/agentic-design-system copilot
npx github:ddruids/agentic-design-system lovable
npx github:ddruids/agentic-design-system gemini
```

### What gets installed

| Platform | Agents | Tokens | Location |
|----------|--------|--------|----------|
| Claude Code | 7 separate `.md` files | `references/tokens/` | `~/.claude/agents/` + `~/.claude/skills/` |
| Cursor | 7 rule files | `design-system-tokens/` | `.cursor/rules/` |
| Windsurf | 7 rule files | `design-system-tokens/` | `.windsurf/rules/` |
| GitHub Copilot | 7 instruction files | `design-system-tokens/` | `.github/instructions/` |
| Lovable | Single combined file | Inline | `AGENTS.md` |
| Gemini | Single combined file | Inline | `.gemini/AGENTS.md` |

## Agents

| Agent | Role |
|-------|------|
| **pm-orchestrator** | Scopes work, creates implementation briefs |
| **copy-agent** | Reviews UX copy — labels, errors, helper text, tone |
| **fe-agent** | Implements components with token compliance |
| **documentation-agent** | Component docs, usage guides, accessibility notes |
| **token-agent** | Token registry, CSS vars, Tailwind mappings, validation |
| **design-system-librarian** | Consistency audits, inventory, pattern taxonomy |
| **qa-agent** | Validates accessibility, tokens, states, responsive behavior |

## Workflows

**Full component workflow:**

```
pm-orchestrator → copy-agent → fe-agent → qa-agent → documentation-agent → librarian
```

**Full system audit:**

```
librarian → token-agent → documentation-agent → librarian
```

## Token System

9 token categories, replace with yours:

| Category | Details |
|----------|---------|
| Color | 7 palettes (Yellow, Pink, Green, Violet, Orange, Turquoise, Grey) + semantic tokens |
| Spacing | Geometric scale: 0, 2, 4, 8, 16, 32, 64, 128, 256 |
| Typography | Bricolage Grotesque (UI) + Aeonik Fono (numbers) |
| Motion | 6 durations (0–600ms) + 19 easing curves |
| Elevation | Placeholder — flat surfaces by design |
| Breakpoints | Mobile 440px, Tablet 810px, Desktop 1280px |
| Grid | 16/16/8 column stretch grids |
| Iconography | Material Symbols Rounded |
| Z-index | 7-layer stacking order (0–600) |

## Manual Install

```sh
# Clone and copy manually
git clone https://github.com/ddruids/agentic-design-system.git
cd agentic-design-system

# Claude Code
cp agents/*.md ~/.claude/agents/
cp -r skills/design-system-orchestrator ~/.claude/skills/

# Cursor
cp agents/*.md .cursor/rules/

# Windsurf
cp agents/*.md .windsurf/rules/
```

## License

MIT
