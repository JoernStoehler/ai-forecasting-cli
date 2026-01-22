# AI Forecasting CLI

Command-line interface for AI governance scenario simulation. TypeScript, Node.js, Zod, Gemini 2.5 Flash.

## Feature Registry

### Core Commands
- ❌ **prepare-prompt** - Transform event log to LLM prompt (for inspection or manual use)
- ❌ **llm** - Call LLM to generate new events from event log
- ❌ **apply** - Validate and append events to event log
- ❌ **validate** - Validate eventlog/bundle/config file formats

### File Formats
- ❌ **Event Log (JSONL)** - One JSON event per line, append-only
- ❌ **Config (YAML)** - API keys, model settings, forecast options
- ❌ **Bundle (JSON)** - System prompt + expert materials

### Engine (Copied from Webapp)
- ❌ **Event sourcing** - Pure function reduction from events
- ❌ **Zod validation** - Runtime type safety with schema inference
- ❌ **Forecaster adapters** - Node (Gemini), mock, replay

### Testing
- ❌ Integration tests (input→output)
- ❌ Test fixtures and expected outputs
- ❌ Mock forecaster for deterministic testing

### Examples
- ❌ Basic scenario (eventlog, config, bundle)
- ❌ Scenario with materials

## Test Status

- ❌ Integration tests not yet written
- ❌ Manual testing not yet possible (CLI not implemented)

## Development

### Quick Start
```bash
npm install
npm run dev -- --help
npm run check
```

### Common Commands
```bash
npm run typecheck          # Type check without building
npm test                   # Run integration tests
npm run check              # Typecheck + tests
npm run build              # Build CLI (TypeScript → dist/)
npm run dev -- <command>   # Run CLI in dev mode
```

### Repository Structure
- `packages/cli/` - CLI tool implementation
- `.devcontainer/` - Minimal dev environment
- `.claude/skills/` - Claude Code skills
- `scripts/` - Utility scripts (hello.sh, worktree management)

## Post-MVP Roadmap

### Scaffolding Commands (YAGNI)
- `init` - Scaffold new scenario directory
- `build-bundle` - Build bundle.json from materials/*.md

### Other Ideas (YAGNI)
- `replay` - Record/playback from tape files
- `diff` - Compare two event logs
- `export` - Convert eventlog to other formats
- `stats` - Show event log statistics

**Rationale:** Start minimal (core 3 + validate), add features only when proven necessary through actual use.

## Architecture Decisions

1. **Standalone Repository** - Clean separation from GUI code, easier to fork
2. **TypeScript + Node.js** - Reuse 100% of existing engine without rewriting
3. **JSONL Event Logs** - Append-friendly, streamable, git-friendly
4. **YAML Config** - Human-friendly configuration format
5. **stdout/stderr Discipline** - stdout for structured data, stderr for logs/errors
6. **Commander.js** - Standard CLI framework with built-in help
7. **Copy Engine First** - Start with copied code, refactor to shared package later if needed
8. **Core 3 + Validate Only** - Minimal MVP, add features later as needed (YAGNI)
9. **Integration Tests Over Unit Tests** - More thorough, easier to debug, matches use case

## Status

**Current Phase:** Initial setup and implementation (2026-01-22)

**Next Steps:**
1. Copy engine code from webapp
2. Set up CLI package.json and tsconfig.json
3. Implement core commands
4. Create examples and tests
5. Push to GitHub

---

**Last Updated:** 2026-01-22
**Owner:** Jörn Stöhler
