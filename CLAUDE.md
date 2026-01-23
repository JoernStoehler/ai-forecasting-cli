# Claude Code Developer Guide

**Project:** AI Forecasting - Expert knowledge capture and scenario sampling
**Owner:** Jörn Stöhler
**Current Phase:** Pre-Milestone 1 (setup and planning)

---

## What This Project Is

A system for transferring expert mental models to AI agents, enabling them to sample plausible future scenarios. The key insight: experts have "cached thoughts" that are hard to articulate - we need both the conclusions AND the source materials that shaped those conclusions.

**Read PROJECT.md for the full vision, milestones, and rationale.**

---

## Repository Structure

```
ai-forecasting-cli/
├── PROJECT.md          # Vision, milestones, design principles (read this first)
├── CLAUDE.md           # This file - developer guide for AI agents
├── knowledge/          # Expert knowledge and sources (Milestone 1-2 output)
│   ├── README.md       # How knowledge/ is organized
│   └── (content written by expert)
├── scripts/
│   ├── hello.sh        # Repo overview and sanity checks
│   └── init-session.sh # SessionStart hook (context only, no installs)
├── package.json        # Minimal scaffolding
└── tsconfig.json       # TypeScript config (for future tooling)
```

**What's NOT here (yet):**
- No CLI implementation (will be built in Milestone 3+)
- No scenario generation code (will be built in Milestone 3+)
- No examples/fixtures (will be created alongside tooling)

---

## Working with the Owner

### Jörn Stöhler's Preferences
- **Be direct and literal** - optimize for skimming
- **Use numbered lists** for easy referencing
- **Ask explicit questions** when clarification needed
- **Push back** on unclear requirements or mistakes
- **Use his time wisely** - don't delegate work you can do yourself

### Critical Constraint: Expert Knowledge

**DO NOT write expert domain content.** The `knowledge/` folder will contain Jörn's mental models about AI governance, geopolitics, etc. AI agents cannot fabricate this - it must come from the expert.

What AI agents CAN do:
- Help structure and organize knowledge Jörn provides
- Suggest questions to elicit more detail
- Identify gaps or inconsistencies in documented knowledge
- Curate and annotate source materials Jörn points to
- Build tooling to work with the knowledge base

What AI agents CANNOT do:
- Invent expert beliefs or probability estimates
- Write domain content without explicit expert input
- Assume what the expert thinks about any topic

### Proposed Changes
- Proposals to core docs must be marked `[PROPOSED]`
- Don't overwrite accepted text until Jörn explicitly approves
- Remove `[PROPOSED]` markers only after approval

---

## Current State

**Phase:** Pre-Milestone 1

**What exists:**
- PROJECT.md with full vision and roadmap
- This developer guide
- Minimal package scaffolding
- Empty knowledge/ folder ready for expert content

**What's next:**
- Jörn begins knowledge capture (Milestone 1)
- AI agents can help with structure, questions, organization
- No code to write until Milestone 3

---

## How to Help

### During Milestone 1 (Knowledge Capture)
The expert writes domain content. AI agents support by:
- Asking clarifying questions about mental models
- Suggesting structure for organizing knowledge
- Pointing out gaps: "You mentioned X but not how it relates to Y"
- Helping with formatting and organization
- NOT writing domain content themselves

### During Milestone 2 (Knowledge Enrichment)
- Help find and curate source materials the expert identifies
- Annotate sources with relevance to expert claims
- Organize sources by topic/theme

### During Milestone 3+ (Game-ification and Tooling)
- Build scenario sampling infrastructure
- Implement CLI tools for working with knowledge base
- Test and iterate on prompt engineering
- This is when significant code gets written

---

## Development Environment

Development uses Claude Code Web.

### SessionStart Hook
The `scripts/init-session.sh` hook runs on every session start. It outputs brief context only - no installations (per Claude Code best practices: SessionStart should be fast).

### On-Demand Setup
Run these when needed (not automatically):

```bash
# Install gh CLI (required for PRs, issues, comments)
mkdir -p ~/.local/bin && \
curl -fsSL https://github.com/cli/cli/releases/download/v2.62.0/gh_2.62.0_linux_amd64.tar.gz | \
tar -xzf - -C /tmp && \
mv /tmp/gh_2.62.0_linux_amd64/bin/gh ~/.local/bin/ && \
export PATH="$HOME/.local/bin:$PATH"
```

**Before using `gh` commands:** Run the install above. CCWeb doesn't have gh pre-installed, and the install path is non-obvious. Auth is automatic via `GH_TOKEN` env var.

### Environment Variables
Set in CCWeb session configuration:
- `GITHUB_TOKEN` or `GH_TOKEN` - gh CLI auto-detects these for auth

### Git Workflow
- **Main branch:** For direct commits during setup
- **Feature branches:** For larger changes
- Branch naming: `claude/<description>-<session-id>`
- Commit messages: Clear, concise, imperative mood

---

## Code Conventions (for future development)

### KISS & YAGNI
- Simple, standard, well-known solutions only
- Don't add features beyond what's requested
- Don't refactor code you didn't change
- Delete unused code completely

### Aggressively Prune False Information
- Never document removed features or previous versions
- Only current state matters
- False or misleading information is worse than no documentation

### Progressive Disclosure
- Read what's relevant to your task
- Documentation lives in code where possible
- Extra guidance in: `CLAUDE.md`, `PROJECT.md`

---

## Quick Commands

```bash
# Repo overview and sanity checks
bash scripts/hello.sh
```

Future commands (once tooling is built):
```bash
npm test          # Run tests
npm run typecheck # Type check
npm run dev       # Run CLI in dev mode
```

---

## Key Documents

| Document | Purpose |
|----------|---------|
| `PROJECT.md` | Vision, milestones, design principles - **read first** |
| `CLAUDE.md` | This file - developer guide for AI agents |
| `knowledge/README.md` | How the knowledge base is organized |

---

**Last Updated:** 2026-01-23
**Maintained By:** Claude Code developers
**Owner:** Jörn Stöhler
