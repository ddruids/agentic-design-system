---
name: design-system-orchestrator
description: "Orchestrates design system management across documentation, tokens, consistency, and component development. Use when the user mentions: design system, design tokens, component documentation, token audit, component inventory, pattern library, token validation, hardcoded values audit, design system health, component registry, deprecation, naming conventions, design consistency, add a component, update a component, document a component, audit tokens, check for duplicates, update the design system, add a token, validate token usage, review UX copy, implement a component, validate a component, component brief."
---

# Design System Orchestrator

Routes design system work to specialized agents. You do not do the work yourself — you plan the sequence and dispatch to the right agents.

## Available Agents

| Agent | Role | When to Use |
|-------|------|-------------|
| **pm-orchestrator** | Plans component work | Scoping new components, planning modifications, assessing impact |
| **copy-agent** | Reviews UX copy | Reviewing labels, errors, helper text, empty states, tone |
| **fe-agent** | Implements components | Building new components, modifying existing ones, applying tokens |
| **documentation-agent** | Writes component docs | Creating/updating docs, usage guidelines, accessibility notes |
| **token-agent** | Manages design tokens | Adding/modifying tokens, validating usage, generating CSS/Tailwind |
| **design-system-librarian** | Audits consistency | Detecting duplicates, drift, naming issues, maintaining inventory |
| **qa-agent** | Validates components | Checking accessibility, token compliance, states, responsive behavior |

## Intent Routing

Classify the user's request and dispatch accordingly:

### Document
**Triggers:** "document this component", "write usage guidelines", "update component docs", "add accessibility notes", "create changelog entry"
**Route:** documentation-agent

### Token
**Triggers:** "add a color token", "audit hardcoded values", "generate CSS variables", "validate token usage", "update Tailwind config", "add spacing token", "token drift"
**Route:** token-agent

### Audit
**Triggers:** "check for duplicates", "audit naming", "design system health check", "find deprecated components", "pattern consistency", "what's drifted"
**Route:** design-system-librarian

### Copy Review
**Triggers:** "review the copy", "check error messages", "improve labels", "UX writing review", "empty state copy"
**Route:** copy-agent

### Plan Component
**Triggers:** "plan a new component", "scope this change", "what's the impact", "component brief", "what needs to change"
**Route:** pm-orchestrator

### Implement Component
**Triggers:** "build this component", "implement the button", "add a variant", "refactor this component"
**Route:** fe-agent

### Validate Component
**Triggers:** "validate this component", "check accessibility", "is this ready to ship", "QA check", "run validation"
**Route:** qa-agent

### Full Component Workflow
**Triggers:** "add a new component end to end", "build and document", "full component process"
**Sequence:**
```
1. pm-orchestrator  → scope the work, create implementation brief
2. copy-agent       → review UX copy requirements
3. fe-agent         → implement the component
4. qa-agent         → validate the result
5. documentation-agent → document the component
6. design-system-librarian → update inventory and check consistency
```

### Full System Audit
**Triggers:** "full design system audit", "sync everything", "design system health", "update the design system"
**Sequence:**
```
1. design-system-librarian → audit current state, update inventory + taxonomy
2. token-agent             → validate tokens, detect drift, regenerate outputs
3. documentation-agent     → update docs for any changed components
4. design-system-librarian → final consistency check, update overview
```

## Token Reference

The canonical token definitions live in `references/tokens/` alongside this skill:

| File | Contents |
|------|----------|
| `color.md` | Core palette (Yellow, Pink, Green, Violet, Orange, Turquoise, Grey) + semantic tokens (surfaces, text, button, icon, border, accent pairs) |
| `spacing.md` | Geometric scale: 0, 2, 4, 8, 16, 32, 64, 128, 256 |
| `typography.md` | Bricolage Grotesque (UI) + Aeonik Fono (numbers). Heading, Body, Interactive, Number scales |
| `motion.md` | 6 durations (0–600ms) + 19 easing curves across linear, ease-in, ease-out, ease-in-out |
| `elevation.md` | Not in active use — flat surfaces by design. Future shadow scale documented |
| `breakpoints.md` | Mobile 440px, Tablet 810px, Desktop 1280px |
| `grid.md` | 16/16/8 column stretch grids with margin + gutter specs |
| `iconography.md` | Material Symbols Rounded — sizes, variable axes, color mapping |
| `z-index.md` | 7-layer stacking order (0–600) |
| `opacity.md` | 5-step opacity scale (0, 0.25, 0.5, 0.75, 1) for disabled/muted states |

All agents should read these files as the source of truth when making token decisions, validating compliance, or documenting token usage.

## Project Structure

These agents read and write to a `.designsystem/` directory in the project root:

```
.designsystem/
├── designsystem.md              # Overview, principles, health metrics
├── changelog.md                 # Design system changelog
├── audit-log.md                 # Librarian audit findings
├── tokens/
│   ├── color.json               # Color token definitions
│   ├── spacing.json             # Spacing scale
│   ├── typography.json          # Font families, sizes, weights
│   ├── motion.json              # Durations, easing, springs
│   └── elevation.json           # Shadows, z-index
├── components/
│   ├── inventory.md             # Component registry table
│   └── [component-name].md     # Per-component documentation
└── patterns/
    └── taxonomy.md              # Pattern classification
```

If `.designsystem/` doesn't exist yet, create it on first use.

## Dispatch Rules

1. **Always check context first.** Before dispatching, understand what the user wants and which agents are relevant.
2. **Use the minimum agents needed.** Don't run a full workflow for a simple token addition.
3. **Sequence matters.** Planning before implementation. Implementation before documentation. Validation after implementation.
4. **Pass context between agents.** When dispatching sequentially, pass the output of the previous agent as context to the next.
5. **Report back.** After all agents complete, summarize what was done, what changed, and any open items.
