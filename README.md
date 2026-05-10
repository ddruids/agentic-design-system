# Agentic Design System

A multi-agent design system skill for Claude Code. Manages documentation, tokens, consistency, UX copy, implementation, and validation through specialized agents orchestrated by a single skill.

## Architecture

```
agents/
├── pm-orchestrator.md            # Scopes work, creates implementation briefs
├── copy-agent.md                 # Reviews UX copy (labels, errors, tone)
├── fe-agent.md                   # Implements components with token compliance
├── documentation-agent.md        # Component docs, usage guides, accessibility
├── token-agent.md                # Token registry, CSS vars, validation
├── design-system-librarian.md    # Consistency audits, inventory, taxonomy
└── qa-agent.md                   # Validates accessibility, tokens, states

skills/design-system-orchestrator/
├── SKILL.md                      # Routes intent to the right agent(s)
└── references/tokens/            # Canonical token definitions
    ├── color.md
    ├── spacing.md
    ├── typography.md
    ├── motion.md
    ├── elevation.md
    ├── breakpoints.md
    ├── grid.md
    ├── iconography.md
    └── z-index.md
```

## Installation

```sh
npx agentic-design-system
```

This installs 7 agents to `~/.claude/agents/` and the orchestrator skill with token references to `~/.claude/skills/design-system-orchestrator/`.

### Manual install

```sh
cp agents/*.md ~/.claude/agents/
cp -r skills/design-system-orchestrator ~/.claude/skills/
```

## Workflows

**Full component workflow:**
pm-orchestrator → copy-agent → fe-agent → qa-agent → documentation-agent → librarian

**Full system audit:**
librarian → token-agent → documentation-agent → librarian

## Token System

9 token categories based on the Bungee design system: color (7 palettes + semantic tokens), spacing (geometric 0–256), typography (Bricolage Grotesque + Aeonik Fono), motion (6 durations + 19 easings), elevation (placeholder), breakpoints (440/810/1280), grid (16/16/8 columns), iconography (Material Symbols Rounded), z-index (7 layers).
