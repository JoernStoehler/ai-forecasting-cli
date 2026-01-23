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

## File Formats

- **Event Log (JSONL)**: One JSON event per line, append-only
- **Config (YAML)**: API keys, model settings, forecast options
- **Bundle (Markdown)**: System prompt + expert materials

## Development

Clone and ask Claude Code if you have questions about usage, the code, or anything else.

See [CLAUDE.md](./CLAUDE.md) for developer guide and [PROJECT.md](./PROJECT.md) for project status.

## License

MIT
