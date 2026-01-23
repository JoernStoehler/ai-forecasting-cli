# AI Forecasting CLI

Command-line interface for the AI forecasting game engine. Build and simulate AI governance scenarios using LLM-based game masters.

## Quick Start

```bash
# Install dependencies
npm install

# Run development mode
npm run dev -- --help

# Build for production
npm run build

# Run typecheck and tests
npm run check
```

## Core Commands

### 1. `prepare-prompt` - Inspect LLM Prompt

Transform event log to LLM prompt (for inspection or manual LLM use).

```bash
npm run dev -- prepare-prompt eventlog.jsonl --bundle bundle.md --format text | less
```

### 2. `llm` - Call LLM

Call LLM to generate new events from current event log.

```bash
export GEMINI_API_KEY=your_key_here
npm run dev -- llm eventlog.jsonl --config config.yaml > new-events.jsonl
```

### 3. `apply` - Apply Events

Apply new commands/events to event log (validates, normalizes, appends).

```bash
npm run dev -- apply eventlog.jsonl new-events.jsonl --in-place
```

### 4. `validate` - Validate Files

Validate file formats and schemas.

```bash
npm run dev -- validate eventlog.jsonl
npm run dev -- validate bundle.md
npm run dev -- validate config.yaml
```

## Example Workflow

```bash
cd examples/basic

# Validate files
npm run dev -- validate eventlog.jsonl

# Inspect prompt
npm run dev -- prepare-prompt eventlog.jsonl --bundle bundle.md --format text | less

# Call LLM
export GEMINI_API_KEY=your_key_here
npm run dev -- llm eventlog.jsonl --config config.yaml > new-events.jsonl

# Review and apply
cat new-events.jsonl
npm run dev -- apply eventlog.jsonl new-events.jsonl --in-place
```

## Development Environments

This project supports both local and web-based development with Claude Code.

### Local (Devcontainer)

Pre-configured environment with all tools installed. Open in VS Code with Dev Containers extension.

```bash
# Open in VS Code devcontainer (automatically configured)
# Dependencies and tools (Node.js, gh CLI) pre-installed
npm test
```

### Web (Claude Code Web)

Work from anywhere without local setup. Visit [claude.ai/code](https://claude.ai/code).

**First-time setup:**
1. Connect GitHub account and install Claude GitHub App on this repo
2. Set environment variables in session configuration:
   - `GITHUB_TOKEN` - Required for `gh` CLI (PR creation, comments, etc.)
   - `GEMINI_API_KEY` - Optional (uses mock forecaster if not set)

**How it works:**
- Repository cloned fresh each session (default branch)
- Dependencies auto-install via SessionStart hook
- `gh` CLI installed and authenticated automatically
- Specify branch if needed: "Check out the feature-x branch and..."

Both environments run identical code and have the same capabilities.

## File Formats

- **Event Log (JSONL)**: One JSON event per line, append-only
- **Config (YAML)**: API keys, model settings, forecast options
- **Bundle (Markdown)**: System prompt + expert materials

## Development

See [CLAUDE.md](./CLAUDE.md) for developer guide.

See [PROJECT.md](./PROJECT.md) for feature registry and project status.

## License

MIT
