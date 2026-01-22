# Claude Code Developer Guide

**Project:** AI Forecasting CLI - Command-line tool for LLM-based scenario simulation
**Owner:** Jörn Stöhler
**Tech Stack:** TypeScript, Node.js, Zod, Gemini 2.5 Flash

---

## Project Overview

Command-line interface for the AI forecasting game engine. Enables fast iteration on scenarios and prompts without GUI overhead. Modular architecture for easy forking and modification.

**Project Structure:**
Monorepo with npm workspaces:
- `packages/cli/` - CLI tool implementation
  - `packages/cli/src/commands/` - CLI commands (prepare-prompt, llm, apply, validate)
  - `packages/cli/src/io/` - File I/O (JSONL, JSON, YAML)
  - `packages/cli/src/engine/` - Copied game engine (event sourcing, forecaster adapters)
  - `packages/cli/tests/` - Integration tests (input→output)
  - `packages/cli/examples/` - Example scenarios
- `.devcontainer/` - Minimal dev environment (Node.js, git, gh, ripgrep, jq)
- `.claude/skills/` - Claude Code skills (git-worktrees, maintain-environment, write-skills, write-project-file)
- `scripts/` - Utility scripts (hello.sh, worktree management)
- Root config files (package.json with workspace scripts)

---

## Quick Start

### First Steps
1. **Run hello script:** `bash scripts/hello.sh` - Prints repo map and sanity checks
2. **Install dependencies:** `npm install`
3. **Run CLI:** `npm run dev -- --help`
4. **Run tests:** `npm test`

### Development Workflow
```bash
# Typecheck
npm run typecheck

# Run integration tests
npm test

# Run CLI in dev mode
npm run dev -- <command> [args]

# Build for distribution
npm run build
```

---

## Architecture

### Event Sourcing
- **Append-only event log** (JSONL format)
- **Pure function reduction** from events to state
- **Reproducible state** - same events = same state

### Type Safety
- **Strict TypeScript** throughout
- **Runtime validation** with Zod as single source of truth
- **Zod schema inference** - types derived automatically

### Isomorphic Engine
- Engine copied from webapp (packages/webapp/src/engine/)
- Runs in Node.js (CLI) and browser (webapp)
- Forecaster adapters: Node (Gemini), mock, replay

---

## Code Conventions

### KISS & YAGNI
- Simple, standard, well-known solutions only
- Don't add features beyond what's requested
- Don't refactor code you didn't change
- Don't add error handling for impossible scenarios
- Delete unused code completely (no comments like "// removed")

### Progressive Disclosure
- Read what's relevant to your task
- Documentation lives in code (literate programming style)
- Extra guidance in: `CLAUDE.md`, `PROJECT.md`, `.claude/skills/`

### Aggressively Prune False Information
- Never document removed features or previous versions
- Only current state matters
- False or misleading information is worse than no documentation

---

## Testing

### Integration Tests (Primary)
- **Input→output validation** - test full command pipelines
- **Fixtures:** `packages/cli/tests/fixtures/` - input files
- **Expected:** `packages/cli/tests/expected/` - expected outputs
- **Test file:** `packages/cli/tests/integration.test.ts`

**Why integration over unit:**
- More thorough (tests full pipeline)
- Easier to debug (good stderr/stdout reveals issues)
- Simpler (no mocking, no fine-grained setup)
- Matches use case (CLI transforms files)

### Running Tests
```bash
# All tests
npm test

# Watch mode
npm test -- --watch

# Specific test
npm test -- apply
```

---

## Key Files & Documentation

### Essential Reading
- [`README.md`](./README.md) - Quick start guide
- [`PROJECT.md`](./PROJECT.md) - **Complete project overview** (features, status, roadmap)
- [`packages/cli/README.md`](./packages/cli/README.md) - CLI usage documentation

### Engine Code
- `packages/cli/src/engine/` - Copied from webapp (event sourcing, forecasters, validation)
- `packages/cli/src/engine/index.ts` - Main engine API (createEngine, preparePrompt, aggregate)
- `packages/cli/src/engine/schemas.ts` - Zod validation schemas (source of truth)

### CLI Implementation
- `packages/cli/src/index.ts` - CLI entry point (commander.js)
- `packages/cli/src/commands/` - Command implementations
- `packages/cli/src/io/` - File I/O adapters (JSONL, JSON, YAML)

---

## Development Environment

Environment is pre-configured with minimal dependencies via `.devcontainer/`.

### Git Workflow
- **Main branch:** For direct commits
- **Feature branches:** For new features (create PR)
- Branch naming: `claude/<description>-<session-id>`
- Commit messages: Clear, concise, imperative mood

---

## Working with the Owner

### Jörn Stöhler's Preferences
- **Be direct and literal** - optimize for skimming
- **Use numbered lists** for easy referencing
- **Ask explicit questions** when clarification needed
- **Push back** on unclear requirements or mistakes
- **Use his time wisely** - don't delegate work you can do yourself

### Proposed Changes
- Proposals to core docs must be marked `[PROPOSED]`
- Don't overwrite accepted text until Jörn explicitly approves
- Remove `[PROPOSED]` markers only after approval

---

## Common Tasks

### Adding a New Command
1. Create command file in `packages/cli/src/commands/`
2. Implement command following existing patterns (prepare-prompt, llm, apply, validate)
3. Register command in `packages/cli/src/index.ts`
4. Add tests in `packages/cli/tests/integration.test.ts`
5. Update documentation (packages/cli/README.md, PROJECT.md)
6. Run full test suite before committing

### Fixing a Bug
1. Write a failing test that reproduces the bug
2. Fix the bug
3. Verify test now passes
4. Check no regressions (run full test suite)
5. Commit with clear message

### Improving Tests
1. Review test files for gaps
2. Add tests with new fixtures/expected outputs
3. Update test README if patterns change

---

## Technical Details

### Environment Variables
```bash
# Required for Gemini API (production)
GEMINI_API_KEY=your_key_here

# Optional: use mock forecaster (testing)
# (configured in config.yaml, not env var)
```

### Build Commands
```bash
npm run build              # Build CLI (TypeScript → dist/)
npm run dev                # Run CLI in dev mode (tsx)
npm run typecheck          # Type check without building
npm run test               # Run integration tests
npm run check              # Typecheck + tests
```

### File Formats
- **JSONL (event logs):** One JSON object per line, newline-delimited
- **YAML (config):** API keys, model settings, forecast options
- **JSON (bundle):** System prompt + materials

---

## Getting Help

### Resources
- **PROJECT.md** - Feature registry, status, roadmap
- **Code itself** - Literate programming, documentation in code
- **Skills** - `.claude/skills/` for specific tasks (git worktrees, environment maintenance)

### Questions?
- Check documentation first (PROJECT.md, README.md)
- Review existing code for patterns
- Ask Jörn directly if ambiguous or blocked

---

## Current State (2026-01-22)

### What Works ✅
- Core 3 commands (prepare-prompt, llm, apply)
- Utility command (validate)
- Integration tests (input→output)
- Example scenarios

### What's In Progress ⚠️
- Initial setup and implementation

### Future Features (YAGNI) ❌
- Scaffolding commands (init, build-bundle)
- Replay/recording commands
- Export/diff/stats commands

---

**Last Updated:** 2026-01-22
**Maintained By:** Claude Code developers
**Owner:** Jörn Stöhler
