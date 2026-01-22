# AI Forecasting CLI

Command-line interface for AI governance scenario simulation. TypeScript, Node.js, Zod, Gemini 2.5 Flash.

**Purpose:** Fast iteration on AI takeoff scenarios and prompts without GUI overhead. Event-sourced architecture enables reproducible simulations and easy forking for research.

---

## Quick Start

```bash
npm install                      # Install dependencies
npm run dev -- --help            # Show CLI help
npm run check                    # Typecheck + tests
```

**Try the basic example:**
```bash
cd examples/basic

# Preview what the LLM will see
npm run dev -- prepare-prompt eventlog.jsonl --format text

# Generate new events (requires GEMINI_API_KEY)
npm run dev -- llm eventlog.jsonl --output new-events.jsonl

# Apply events to log
npm run dev -- apply eventlog.jsonl new-events.jsonl -i

# Validate files
npm run dev -- validate eventlog.jsonl
```

---

## Core Capabilities

**Commands:**
- `prepare-prompt` - Transform event log to LLM prompt (inspect or use manually)
- `llm` - Call LLM to generate new events from current state
- `apply` - Validate and append events to event log
- `validate` - Validate eventlog/bundle/config file formats

**Game Mechanics:**
- **Turn-based GM mode** - AI Game Master progresses scenario autonomously (~6 months per turn)
- **Information asymmetry** - Public news vs hidden news (fog of war)
- **Controlled randomness** - Dice rolls for uncertain outcomes (capability jumps, crises, regulations)
- **Player tracking** - System tracks which news items player focuses on (future: GM responds to attention)

**Architecture:**
- **Event sourcing** - Append-only log, reproducible state from pure function reduction
- **Type safety** - Zod validation with automatic TypeScript inference
- **Forecaster adapters** - Gemini (production), mock (testing)
- **File formats** - JSONL (events), YAML (config), Markdown (prompts)

---

## How It Works

### Event Sourcing

Every scenario is an append-only event log (JSONL). State is computed by reducing events through pure functions. Same events = same state (reproducible).

**Workflow:**
1. Start with initial events (scenario setup)
2. `prepare-prompt` reduces events to state, builds LLM prompt
3. `llm` calls API, returns commands (intents)
4. `apply` converts commands to events, validates, appends to log
5. Repeat from step 2

### Turn-Based Multi-Actor System

**Actors:**
- `game_master` - AI that generates scenario events (world simulation)
- `player` - Human-controlled faction (default: US government)

**Current Implementation (MVP):**
- Single GM autonomous mode
- GM progresses scenario by ~6 months per turn
- Player seat exists in data model but not exposed in CLI yet

**Future:** See "Roadmap: Multi-Seat Play" for multi-player extensions.

### Information Asymmetry

**Public News:** `publish-news` command
- Visible to all actors immediately
- Official announcements, policy, known events

**Hidden News:** `publish-hidden-news` command
- GM-only information (fog of war)
- Private R&D, classified programs, surprise developments
- Not shown in player prompts

**Use cases:** Secret breakthroughs, classified programs, surprise twists

### Randomness & Dice Rolls

Inject controlled variability:

1. GM requests roll: `{"type": "roll-dice", "label": "AI capability jump"}`
2. System generates result: `{"type": "dice-rolled", "roll": 73, ...}`
3. GM sees result in next prompt, incorporates into narrative

**Use cases:** Uncertain capability growth, geopolitical crises, market reactions, regulatory outcomes

**Implementation:** Deterministic PRNG seeded by history + timestamp

### Architecture Principles

1. **Standalone repository** - Independent project, no webapp dependency
2. **Single package structure** - Flat organization (src/, tests/, examples/)
3. **Event sourcing** - Append-only JSONL logs
4. **Zod schemas first** - Runtime validation, inferred types
5. **Integration tests over unit tests** - More thorough, easier to debug
6. **YAGNI** - Core commands only, add features when proven necessary
7. **stdout/stderr discipline** - stdout for data, stderr for logs

---

## Technical Reference

### Commands (Intent → System)

Commands are what the GM outputs (JSON array):

| Command | Purpose | Required Fields | Optional Fields |
|---------|---------|-----------------|-----------------|
| `publish-news` | Publish visible news | `type`, `date`, `icon`, `title`, `description` | `id` (auto-generated) |
| `publish-hidden-news` | Hidden news (fog of war) | `type`, `date`, `icon`, `title`, `description` | `id` (auto-generated) |
| `patch-news` | Update existing news | `type`, `targetId`, `date`, `patch` | — |
| `game-over` | End scenario | `type`, `date`, `summary` | — |
| `roll-dice` | Request RNG (1-100) | `type` | `label` (context) |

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
| `news-published` | `publish-news` | Public news | `id`, `date`, `icon`, `title`, `description` |
| `hidden-news-published` | `publish-hidden-news` | Hidden news | `id`, `date`, `icon`, `title`, `description` |
| `news-patched` | `patch-news` | Update news | `targetId`, `date`, `patch` |
| `news-opened` | Player interaction | Player opened news | `targetId`, `at` |
| `news-closed` | Player interaction | Player closed news | `targetId`, `at` |
| `scenario-head-completed` | Scenario setup | End of initial events | `date` |
| `game-over` | `game-over` | Scenario ended | `date`, `summary` |
| `turn-started` | Turn management | Turn begins | `actor`, `from`, `until` |
| `turn-finished` | Turn management | Turn ends | `actor`, `from`, `until` |
| `dice-rolled` | `roll-dice` | RNG result | `roll` (1-100), `at`, `label` |

**Notes:**
- News items use stable IDs (e.g., `news-2025-06-15-openai-releases-gpt-5`)
- Icons are Lucide names in PascalCase (e.g., "Landmark", "BrainCircuit")
- Dates are `YYYY-MM-DD`, timestamps are ISO 8601

### File Formats

**Event Log (JSONL):**
- One JSON event per line
- Append-only, git-friendly, streamable
- Example: `examples/basic/eventlog.jsonl`

**Config (YAML):**
- API keys, model settings, forecast options
- Example: `examples/basic/config.yaml`

**Bundle (Markdown):**
- System prompt + expert materials
- Human-readable, easy to edit
- Example: `examples/basic/bundle.md`

---

## Development

### Common Commands

```bash
npm run typecheck            # Type check without building
npm test                     # Run integration tests
npm test -- --watch          # Watch mode
npm run check                # Typecheck + tests (pre-commit)
npm run build                # Build CLI (dist/)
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
    types.ts         # TypeScript types (inferred)
    events.ts        # Event sourcing logic
    prompt.ts        # Prompt building & projection
    engine.ts        # Main API
tests/               # Integration tests
  fixtures/          # Input files
  expected/          # Expected outputs
examples/            # Example scenarios
  basic/             # Basic scenario
.devcontainer/       # Dev environment
.claude/skills/      # Claude Code skills
scripts/             # Utility scripts
```

### Testing

**Integration tests (primary approach):**
- Input→output validation with real CLI
- Test full command pipelines
- No mocking, simpler than unit tests
- Easier to debug (good stderr/stdout)

**Status:**
- ✅ All 7 integration tests passing
- ✅ TypeScript typechecking passes
- ✅ All 4 commands tested (validate, prepare-prompt, apply, llm)

**Mock forecaster:**
- Deterministic testing without API calls
- Returns single predictable event
- Location: `src/core/forecasters/mock.ts`
- Limitation: Only tests single-event generation

---

## Status & Roadmap

### Current (2026-01-22)

**MVP Complete:**
- ✅ All 4 core commands functional (prepare-prompt, llm, apply, validate)
- ✅ Event sourcing with validation (10 event types, 5 command types)
- ✅ Gemini API integration
- ✅ Markdown bundle format
- ✅ Integration tests passing
- ✅ Single GM autonomous mode
- ✅ Pushed to GitHub: https://github.com/JoernStoehler/ai-forecasting-cli

**Known gaps:**
- Player seat not exposed in CLI (data model supports it)
- Single scenario example (basic)

**Immediate focus:** Use the tool for actual scenario development, identify pain points

---

### Next Up

- Scenario init - Quick scaffolding for new scenarios
  - Generate template files (eventlog.jsonl, bundle.md, config.yaml)
  - Get new users productive quickly

### Under Consideration

### Multi-Seat Play

Enable player actions and GM responses. Currently GM-only limits interactivity.

**Questions:**
- Start with 2-seat (GM + player) or jump to N-seat?
- Strict turn alternation or free-form?

**Why valuable:** Research on human-AI coordination, player agency in scenarios

**Approach:**
1. Two-seat MVP - GM and single player, separate bundles
2. Later: N-seat with multiple factions (`us_government`, `china`, `deepmind`, etc.)
3. Eventually: Agent-based simulation (LLM agents for all factions, batch runs)

**Dependencies:**
- Turn handoff mechanism
- Player command for issuing faction decisions

---

- Event log diff - Compare scenario branches
  - Question: Is git diff enough or need semantic diff (news items added/changed)?
  - Useful when forking scenarios to experiment

- Event log stats - Quick metrics (event counts, date range, actors)

- Timeline export - Convert log to readable format (Markdown timeline, HTML)
  - Why postponed: Can read JSONL directly for now

- Recording & replay - Deterministic testing with API tapes
  - Record actual API responses, replay for tests
  - Why uncertain: Unclear if worth complexity vs manual testing
  - See `docs/cassette-replay.md` for draft design

### Dropped

- Web UI - GUI for scenario editing
  - Decided: CLI-first sufficient, webapp exists separately
  - Revisit if CLI workflow proves inadequate

---

**Last Updated:** 2026-01-22
**Owner:** Jörn Stöhler
