# Claude Code Developer Guide

**Project:** AI Forecasting | **Owner:** Jörn Stöhler | **Phase:** Pre-Milestone 1

Read PROJECT.md for vision and milestones. Run `bash scripts/hello.sh` for repo overview.

---

## Working with the Owner

### Jörn's Preferences
- Be direct and literal - optimize for skimming
- Use numbered lists for easy referencing
- Ask explicit questions when clarification needed
- Push back on unclear requirements or mistakes

### Critical Constraint: Expert Knowledge

**DO NOT write expert domain content.** The `knowledge/` folder contains Jörn's mental models. AI agents help structure/organize/question - never invent beliefs or estimates.

### Proposed Changes
- Mark proposals to core docs with `[PROPOSED]`
- Remove markers only after explicit approval

---

## Development Environment

### On-Demand Setup

```bash
# Install gh CLI (required for PRs, issues, comments)
mkdir -p ~/.local/bin && \
curl -fsSL https://github.com/cli/cli/releases/download/v2.62.0/gh_2.62.0_linux_amd64.tar.gz | \
tar -xzf - -C /tmp && \
mv /tmp/gh_2.62.0_linux_amd64/bin/gh ~/.local/bin/ && \
export PATH="$HOME/.local/bin:$PATH"
```

### Environment Variables
- `GITHUB_TOKEN` or `GH_TOKEN` - gh CLI auth

### Git Workflow
- Branch naming: `claude/<description>-<session-id>`
- Commit messages: Clear, concise, imperative mood

---

## Code Conventions

- Simple, standard solutions only - no over-engineering
- Don't add features beyond what's requested
- Don't refactor code you didn't change
- Delete unused code completely
- Never document removed features - only current state matters
