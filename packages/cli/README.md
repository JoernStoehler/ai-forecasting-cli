# @ai-forecast/cli

Command-line interface for the AI forecasting game engine.

## Installation

```bash
npm install
npm run build
```

## Usage

### Core Commands

```bash
# Inspect LLM prompt
ai-forecast prepare-prompt eventlog.jsonl --bundle bundle.json --format text

# Call LLM to generate events
export GEMINI_API_KEY=your_key_here
ai-forecast llm eventlog.jsonl --config config.yaml

# Apply events to event log
ai-forecast apply eventlog.jsonl new-events.jsonl --in-place

# Validate files
ai-forecast validate eventlog.jsonl
```

### Global Options

- `--verbose, -v`: Enable verbose output (to stderr)
- `--quiet, -q`: Suppress all output except result
- `--help, -h`: Show help

## Development

```bash
# Run in dev mode
npm run dev -- --help

# Typecheck
npm run typecheck

# Run tests
npm test
```

## File Formats

### Event Log (JSONL)
One JSON event per line:
```jsonl
{"type":"news-published","date":"2025-01-01","icon":"Landmark","title":"...","description":"..."}
{"type":"turn-started","actor":"player","from":"2025-11-01","until":"2025-12-31"}
```

### Config (YAML)
```yaml
api:
  key_env: GEMINI_API_KEY
  model: gemini-2.5-flash

forecast:
  temperature: 1.0
  seed: null
  max_events: 10

materials:
  bundle: ./bundle.json
```

### Bundle (JSON)
```json
{
  "version": "1.0",
  "created_at": "2026-01-22T12:00:00Z",
  "system_prompt": "SYSTEM ROLE: ...",
  "materials": [
    {"id": "doc-1", "title": "Title", "body": "Content..."}
  ]
}
```

## Examples

See `examples/` directory for working scenarios.
