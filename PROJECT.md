# AI Forecasting CLI

Command-line interface for AI governance scenario simulation. TypeScript, Node.js, Zod, Gemini 2.5 Flash.

**Purpose:** Fast iteration on AI takeoff scenarios and prompts without GUI overhead. Event-sourced architecture enables reproducible simulations and easy forking for research.

---

## Feature Registry

### Core Commands
- ✅ **prepare-prompt** - Transform event log to LLM prompt (for inspection or manual use)
- ✅ **llm** - Call LLM to generate new events from event log
- ✅ **apply** - Validate and append events to event log
- ✅ **validate** - Validate eventlog/bundle/config file formats

### File Formats
- ✅ **Event Log (JSONL)** - One JSON event per line, append-only
- ✅ **Config (YAML)** - API keys, model settings, forecast options
- ✅ **Bundle (Markdown)** - System prompt + expert materials

### Core Engine
- ✅ **Event sourcing** - Pure function reduction from events to state
- ✅ **Zod validation** - Runtime type safety with schema inference
- ✅ **Forecaster adapters** - Gemini (Node), mock

---

## Game Mechanics

### Turn-Based Multi-Actor System

The engine supports multiple actors taking turns to progress the scenario:

**Actors:**
- `game_master` - AI that generates scenario events (world simulation)
- `player` - Human-controlled faction (default: US government)

**Turn Events:**
- `turn-started` - Marks beginning of an actor's turn (includes from/until dates)
- `turn-finished` - Marks end of an actor's turn

**Current Implementation (MVP):**
- Single GM mode: `llm` command always acts as Game Master
- GM progresses scenario autonomously by ~6 months per turn
- Player seat exists in data model but not exposed in CLI yet
- System prompt reserves certain actions for "user-controlled organization"

**Future Expansion:**
See "Roadmap: Multi-Seat Play" below for potential multi-player extensions.

### Information Asymmetry

The system distinguishes between public and hidden information:

**Public News:** `publish-news` command
- Visible to all actors immediately
- Represents public announcements, official policy, known events

**Hidden News:** `publish-hidden-news` command
- GM-only information (fog of war)
- Represents private R&D, classified programs, surprise developments
- Player doesn't see these in their prompt

**Use Cases:**
- Secret capability breakthroughs at labs
- Classified military AI programs
- Private negotiations between governments
- Surprise scenario twists

### Player Interaction Tracking

The system tracks which news items the player interacts with:

**Events:**
- `news-opened` - Player opens a news item (timestamped)
- `news-closed` - Player closes a news item (timestamped)

**Purpose:**
- GM receives aggregated attention data in next prompt
- Enables responsive GMing based on what player focused on
- Not yet exposed in CLI (future feature for interactive mode)

### Randomness & Dice Rolls

Inject controlled variability into scenarios:

**Flow:**
1. GM requests roll: `{"type": "roll-dice", "label": "AI capability jump"}`
2. System generates: `{"type": "dice-rolled", "roll": 73, "at": "...", "label": "..."}`
3. GM sees result in next prompt and incorporates into narrative

**Use Cases:**
- Uncertain capability growth (breakthrough vs incremental)
- Geopolitical crises (escalation vs de-escalation)
- Market reactions (boom vs crash)
- Regulatory outcomes (strict vs lenient)

**Implementation:** Uses deterministic PRNG seeded by history + timestamp

---

## Event & Command Reference

### Commands (Intent → System)

Commands are what the GM outputs (JSON array of objects):

| Command | Purpose | Required Fields | Optional Fields |
|---------|---------|-----------------|-----------------|
| `publish-news` | Publish visible news event | `type`, `date`, `icon`, `title`, `description` | `id` (auto-generated from date+title) |
| `publish-hidden-news` | Publish hidden news (fog of war) | `type`, `date`, `icon`, `title`, `description` | `id` (auto-generated) |
| `patch-news` | Update existing news item | `type`, `targetId`, `date`, `patch` | — |
| `game-over` | End scenario with summary | `type`, `date`, `summary` | — |
| `roll-dice` | Request RNG (1-100) | `type` | `label` (context for roll) |

**Example:**
```json
[
  {
    "type": "publish-news",
    "date": "2025-06-15",
    "icon": "BrainCircuit",
    "title": "OpenAI releases GPT-5",
    "description": "Frontier model achieves 95% on GPQA-diamond..."
  },
  {
    "type": "roll-dice",
    "label": "Regulatory response severity"
  }
]
```

### Events (System Facts)

Events are what gets stored in the event log:

| Event | Source | Purpose | Key Fields |
|-------|--------|---------|-----------|
| `news-published` | From `publish-news` command | Public news item | `id`, `date`, `icon`, `title`, `description` |
| `hidden-news-published` | From `publish-hidden-news` | Hidden news (GM only) | `id`, `date`, `icon`, `title`, `description` |
| `news-patched` | From `patch-news` command | Correction/update to news | `targetId`, `date`, `patch` |
| `news-opened` | Player interaction | Player opened news | `targetId`, `at` (timestamp) |
| `news-closed` | Player interaction | Player closed news | `targetId`, `at` (timestamp) |
| `scenario-head-completed` | Scenario setup | Marks end of initial events | `date` |
| `game-over` | From `game-over` command | Scenario ended | `date`, `summary` |
| `turn-started` | Turn management | Turn begins | `actor`, `from`, `until` (date range) |
| `turn-finished` | Turn management | Turn ends | `actor`, `from`, `until` |
| `dice-rolled` | From `roll-dice` command | RNG result | `roll` (1-100), `at`, `label` |

**Notes:**
- News items use `id` for stable references (e.g., `news-2025-06-15-openai-releases-gpt-5`)
- Icons are Lucide icon names in PascalCase (e.g., "Landmark", "BrainCircuit", "Cpu")
- Dates are `YYYY-MM-DD` format, timestamps are ISO 8601

---

## Testing

### Integration Tests (Primary)
- **Input→output validation** - Test full command pipelines with real CLI
- **Fixtures:** `tests/fixtures/` - Input files (eventlog, bundle, config)
- **Expected:** `tests/expected/` - Expected outputs for assertions
- **Coverage:** All 4 core commands tested (validate, prepare-prompt, apply, llm)

**Why integration over unit:**
- More thorough (tests full pipeline)
- Easier to debug (good stderr/stdout reveals issues)
- Simpler (no mocking, no fine-grained setup)
- Matches use case (CLI transforms files)

### Mock Forecaster
- **Purpose:** Deterministic testing without API calls
- **Implementation:** Returns single `news-published` event with predictable content
- **Location:** `src/core/forecasters/mock.ts`
- **Limitation:** Only tests single-event generation, not streaming or complex multi-event scenarios

### Test Status
- ✅ All 7 integration tests passing
- ✅ TypeScript typechecking passes
- ✅ Commands tested: validate, prepare-prompt, apply, llm
- ✅ Fixtures: basic scenario with eventlog, bundle, config

---

## Development

### Quick Start
```bash
npm install                  # Install dependencies
npm run dev -- --help        # Show CLI help
npm run check                # Typecheck + tests
```

### Common Commands
```bash
npm run typecheck            # Type check without building
npm test                     # Run integration tests
npm test -- --watch          # Watch mode
npm run check                # Typecheck + tests (pre-commit)
npm run build                # Build CLI (TypeScript → dist/)
npm run dev -- <command>     # Run CLI in dev mode (tsx)
```

### Repository Structure
```
src/
  commands/          # CLI command implementations
  io/                # File I/O (JSONL, Markdown, YAML)
  core/              # Core engine
    forecasters/     # Gemini & mock forecasters
    validation.ts    # Zod schemas (source of truth)
    types.ts         # TypeScript types (inferred from schemas)
    events.ts        # Event sourcing logic
    prompt.ts        # Prompt building & projection
    engine.ts        # Main API (createEngine, preparePrompt)
tests/               # Integration tests
examples/            # Example scenarios
  basic/             # Basic scenario (eventlog, config, bundle)
.devcontainer/       # Dev environment config
.claude/skills/      # Claude Code skills
scripts/             # Utility scripts (hello.sh)
```

### Example Workflow

**1. Edit scenario:**
```bash
# Start with basic example
cd examples/basic
nano bundle.md          # Edit system prompt or materials
nano eventlog.jsonl     # Add initial events
```

**2. Generate events:**
```bash
# Preview prompt
npm run dev -- prepare-prompt eventlog.jsonl --format text

# Call LLM (requires GEMINI_API_KEY)
npm run dev -- llm eventlog.jsonl --output new-events.jsonl

# Apply events
npm run dev -- apply eventlog.jsonl new-events.jsonl -i
```

**3. Iterate:**
```bash
# Validate after manual edits
npm run dev -- validate eventlog.jsonl

# Continue simulation
npm run dev -- llm eventlog.jsonl --temperature 1.0 --output next-events.jsonl
```

---

## Architecture Decisions

1. **Standalone Repository** - Completely independent project, no relation to webapp
2. **Single Package Structure** - Flat, simple organization with src/, tests/, examples/
3. **TypeScript + Node.js** - Type-safe implementation with runtime validation
4. **Event Sourcing** - Append-only log, pure function reduction to state
5. **JSONL Event Logs** - Append-friendly, streamable, git-friendly, one event per line
6. **Markdown Bundles** - Human-readable format for prompts and materials (not JSON)
7. **YAML Config** - Human-friendly configuration format
8. **stdout/stderr Discipline** - stdout for structured data, stderr for logs/errors
9. **Commander.js** - Standard CLI framework with built-in help
10. **Zod Schemas First** - Runtime validation, types inferred automatically
11. **Integration Tests Over Unit Tests** - More thorough, easier to debug, matches use case
12. **YAGNI Principle** - Core 3 commands + validate only, add features when proven necessary

---

## Roadmap

### Current Phase: MVP Complete (2026-01-22)

**What works:**
- ✅ All 4 core commands functional
- ✅ Event sourcing with validation
- ✅ Gemini API integration
- ✅ Markdown bundle format
- ✅ Integration tests passing
- ✅ Single GM autonomous mode

**Known limitations:**
- Player seat not exposed in CLI (data model supports it)
- No turn-based interaction commands yet
- No recording/replay of API responses
- Single scenario example (basic)

### Post-MVP Ideas (YAGNI)

**Only add when proven necessary through actual use.**

#### Scaffolding Commands
- `init` - Scaffold new scenario directory with template files
  - Generate eventlog.jsonl, bundle.md, config.yaml
  - Interactive prompts for scenario parameters

#### Analysis Commands
- `diff` - Compare two event logs (show added/removed/modified events)
- `stats` - Show event log statistics (event counts, date range, actors)
- `export` - Convert eventlog to other formats (Markdown timeline, HTML, JSON timeline)

#### Multi-Seat Play

**Goal:** Enable player actions and multi-faction scenarios

**Phase 1: Two-Seat (GM + Player)**
- Add `player` command for player actions
  - Player specifies objectives, policies, resource allocation
  - Separate bundle-player.md with player-specific instructions
- Alternating turns with explicit handoff
- Example: Player sets US AI policy agenda, GM simulates world response

**Phase 2: Multi-Player**
- Expand `actor` enum beyond `player`/`game_master`
  - Example actors: `us_government`, `china`, `deepmind`, `openai`, `un`
- Each seat has own bundle (e.g., bundle-china.md, bundle-deepmind.md)
- Parallel or sequential turn-taking
- Coalition mechanics, private communication channels

**Phase 3: Agent-Based Simulation**
- LLM agents for each faction (no human players)
- Run full scenarios autonomously
- Batch mode for multiple runs with different seeds
- Statistical analysis of outcomes

#### Recording & Replay
- Record actual API responses to "tape" files (JSON)
- Replay tapes for deterministic testing
- Useful for debugging streaming behavior and stdout/stderr
- See `docs/cassette-replay.md` for draft design

---

## Status

**Current Phase:** Codebase simplified and ready for use (2026-01-22)

**Completed:**
- ✅ Foundation (single package, devcontainer, docs, core engine, examples)
- ✅ I/O adapters (JSONL, Markdown, YAML)
- ✅ All 4 core commands implemented and tested
- ✅ Simplified codebase (removed dead code, flattened structure, markdown bundles)
- ✅ Event sourcing with 10 event types, 5 command types
- ✅ Turn system data model (not yet exposed in CLI)
- ✅ Pushed to GitHub: https://github.com/JoernStoehler/ai-forecasting-cli

**Immediate Next Steps:**
1. Use the tool for actual scenario development
2. Identify pain points in workflow
3. Add features only when proven necessary (YAGNI)
4. Consider multi-seat play if collaboration patterns emerge

**Ready for:** Rapid iteration on AI takeoff scenarios and prompt engineering.

---

**Last Updated:** 2026-01-22
**Owner:** Jörn Stöhler
