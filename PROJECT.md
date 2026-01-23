# AI Forecasting CLI

Command-line interface for AI governance scenario simulation. 

**Purpose:** Fast iteration on AI takeoff scenarios and prompts without GUI overhead. Event-sourced architecture enables reproducible simulations and easy forking for research.
LLM-friendly UX allows automation of intellectual labor involved in scenario writing.

**PROJECT.md:** Living design doc that tracks the features we actively want, and the instrumental decisions made to realize them.

## Features

- Iterative Scenario Writing: We separate background domain knowledge material from the concrete scenario. The scenario is iteratively refined by progressing the scenario time, which leads to appending new events to the event log.
  - Alternative: Instead of progressing time, we could also refine by inserting or expanding upon events, or we could edit by replacing or removing events. However, we find it best to imitate a progression of time, since that allows us to focus on local short-time dynamics and actors with bounded rationality who do not plan ahead so much that forecasting across long-time horizons becomes easier than short-term horizons. Concretely this means we do not focus as much on long-term stylistic facts, e.g. counter-cultures, but either neglect them or let them emerge from the short-term dynamics that also give rise to them in reality.
  - Alternative: We could try to write scenarios in one go. This is definitely feasible, i.e. all cognitive labor of turning abstract expert domain knowledge into overly concrete sampled scenario timelines can be delegated to modern LLMs and ai agents in particular. One important aspect here is to focus the agent on small subtasks, i.e. to focus on a local goal, to reason through it, to write the result, and then focus on the next local goal. Modern agents do have both the capability to follow tasks that were broken down into subtasks, and to break tasks down, so e.g. Claude Code would be a good fit for this. Additionally, agents can selectively read background material as needed, which prevents them from being overwhelmed by a large corpus of information at once. We focus in this project on the simplest agent-design where we externally steer the focus-reason-write loop and externally select the reading material. This is mainly due to the resulting increase in speed, and reduction in api costs, which allows for more experiments.
- Files: 
  - Event Log (JSONL): Append-only event log that records all events in the scenario. This is the source of truth for the scenario state.
  - Config (YAML): Configuration file that contains API keys, model settings, and other options related to scaffolding and not directly to the domain content.
  - Bundle (Markdown): Human-writeable and -readable file that contains the system prompt and expert background material.
  - Prompt (JSON): Input for a text-to-text LLM, including the input text and output schema. Low-level file suitable for turning 1:1 into API calls.
  - LLM Output (JSON): Raw output from the LLM, usually a JSON array of command objects.
- CLI Commands:
  - `prepare-prompt`: Transforms the event log into an LLM prompt. Also takes of course a config and bundle file as input. Writes the prompt file.
  - `llm`: Calls the LLM with the prepared prompt, writes the raw output file.
  - `apply`: Validates the LLM output commands, reduces them into events that are appended to the event log.
  - `validate`: Validates the syntax of any of the files.
  - The focus-reason-write loop then corresponds to running `prepare-prompt` (focus) and `llm` (reason + write), followed by an apply step to refocus on the updated scenario state.
- Architecture:
  - Event Sourcing: Append-only event log, pure function reduction of commands into events, and a pure projection of events into a prompt. We do not per-se have a state that we reduce, only the prompt projection, which we also do not need to cache since we are not performance-constrained.
  - Type Safety: Zod validation with automatic TypeScript inference.
  - Simple LLM Adapters: text-to-text, no streaming or chat roles needed. The prompt format is universal enough to be used with any LLM, or even be used with a command line AI agent such as claude code that directly reads the prompt file and write an output file.
  - Handwritten and recorded LLM outputs for automated testing without API calls.
  - Mainly integration tests, since we do not have much that needs unit testing.

### Multi-Seat Play

- In order to more accurately simulate strategic actors, we can split the focus of the scenario writer into multiple steps, each corresponding to a different "actor" in the scenario. The term "actor" or "seat" is taken loosely here, we group decision moments together that share some general behavioral pattern, often due to shared goals or beliefs. Roughly speaking, we can think of a "seat" as a writer who predicts how a principal agent with some objective and some (irrational/boundedly rational) behavioral impulses will act in the scenario. Example seats that may be worth separating from other seats include e.g. the US government versus the Chinese government, or governments versus private companies versus consumers. In order to merge insights from multiple seats, we let the seats express high-level agendas, which are collected, and then we let a single predictor writer turn these high-level agendas into overly concrete events. The writer can thus focus on both bringing different dynamics and agendas together via lower-level interaction effects, while the actors themselves can focus on strategic reasoning of one faction, while viewing the agendas set by other factions as part of a high-level game-theoretic environment.
- The default modes of play are:
  - Single Predictor / Lone Writer / GM self-play: the focus is on predicting all active actors at once. This is the simplest mode with fewest LLM calls, but also forces a single LLM to reason through various perspectives and dynamics in one reasoning pass.
  - Single Predictor with Highlighted Player Seat: we move one especially interesting faction into a separate seat, and let the predictor focus on predicting the other factions, and the interaction with the player's high-level agendas into lower-level events.
  - Single Predictor with Multiple Highlighted Seats: we move multiple interesting factions into separate seats, potentially with overlap or gaps, and let the predictor close the gaps, resolve overlap, and finally fill in the low-level interactions into concrete events.

## Event Types

We use a modular event system, i.e. below we define mostly self-contained single-purpose event records that can be appended to the event log.
We use by default a time granularity of year-month, i.e. YYYY-MM, since we do not want to force writers to order the commands they write down to the day-level, and since the day-level has little relevance.
We use stable IDs for events that may be referenced later.
We track authorship not as part of the events, since that's verbose, and instead we usually add an event at the start and end of any seat's turn.

- Something Happened and is publicly known
  ```typescript
  interface NewsEvent {
    type: "news";
    date: string; // YYYY-MM
    heading: string;
    content: string;
  }
  ```
  In the prompt projection, the NewsEvents are shown basically 1:1.

- Notes taken that are not publicly known
  ```typescript
  interface NoteEvent {
    type: "note";
    date: string; // YYYY-MM
    heading: string;
    content: string;
    visibleToSeats: string[]; // which seats can see this note
  }
  ```
  In the prompt projection, the NoteEvents are not shown only to some seats.

- We help LLMs with unbiased randomness by providing percentile prng numbers. In order to receive dice roll as part of the prompt projection, a random variable needs to be defined, which is then automatically filled in by the system.
  ```typescript
  interface RandomVariableDefinitionEvent {
    type: "random-variable-definition";
    name: string; // unique name
    description: string;
    visibleToSeats: string[]; // which seats can see this variable
  }
  ```
  For example, many scenarios define a "capability progress" RV that describes what percentile of the predictor's expectations is realized by the scenario in the current time step. A percentile of 50 means the median path is taken, while a percentile of 90 means that the predictor sees 10% of paths as faster and 90% of paths as slower than how he continues the scenario.
  ```typescript
  interface RandomVariableValueEvent {
    type: "random-variable-value";
    name: string; // must match definition
    percentile: number; // 1-100
  }
  ```
  The system appends the RandomVariableValueEvent automatically at the end of any actor's turn. The variable's PRNGs are independent, e.g. with seed = hash(scenario seed, variable name) or similar.

- If the end of the scenario is reached, the predictor can append a marker.
  ```typescript
  interface ScenarioEndEvent {
    type: "scenario-end";
    date: string; // YYYY-MM
    reason: string; // short description of what concretely is designated as the end of the scenario
  }
  ```
  Usually no more events are written after this event.

- We also have markers, usually auto-generated, to indicate lifecycle phases.
  ```typescript
  interface TimeStepStartEvent {
    type: "time-step-start";
    from: string; // YYYY-MM
    until: string; // YYYY-MM
  }
  interface SeatStartEvent {
    type: "seat-start";
    seat: string; // seat name
  }
  interface SeatEndEvent {
    type: "seat-end";
    seat: string; // seat name
  }
  ```

## Command Types

### Game Master Commands

The game master basically directly writes to the event log, with few constraints.

- publish a NewsEvent
  ```typescript
  interface PublishNewsCommand {
    type: "publish-news";
    date: string; // YYYY-MM
    heading: string;
    content: string;
  }
  ```
- publish a NoteEvent
  ```typescript
  interface PublishNoteCommand {
    type: "publish-note";
    date: string; // YYYY-MM
    heading: string;
    content: string;
    visibleToSeats: string[]; // which seats can see this note
  }
  ```
- define a RandomVariable
  ```typescript
  interface DefineRandomVariableCommand {
    type: "define-random-variable";
    name: string; // unique name
    description: string;
    visibleToSeats: string[]; // which seats can see this variable
  }
  ```
- end the scenario
  ```typescript
  interface EndScenarioCommand {
    type: "end-scenario";
    date: string; // YYYY-MM
    reason: string; // short description of what concretely is designated as the end of the scenario
  }
  ```
- a noop that can extend the reasoning capabilities of LLMs
  ```typescript
  interface ThinkCommand {
    type: "think";
    scratchpad: string; // internal reasoning notes
  }
  ```

### Seat Commands

Seats issue high-level agendas, and not low-level events.

- a noop that can extend the reasoning capabilities of LLMs
  ```typescript
  interface ThinkCommand {
    type: "think";
    scratchpad: string; // internal reasoning notes
  }
  ```
- publish a note event; the note will always be visible to the seat itself
  ```typescript
  interface PublishNoteCommand {
    type: "publish-note";
    date: string; // YYYY-MM
    heading: string;
    content: string;
    visibleToSeats: string[]; // which additional seats can see this note
  }
  ```

The game master then interprets the notes received from all seats, and turns them into low-level events.

## Test Cases

TBD; list different properties of the system, and what test cases give us confidence that the system works as intended.

## Development

Dual environment support for flexible development workflow:

- **Local Devcontainer:** Pre-configured environment (`.devcontainer/`) with persistent filesystem and pre-installed tools (Node.js, gh CLI, git). Ideal for maintaining OAuth mounts and iterating quickly.

- **Claude Code Web:** Cloud-based development at [claude.ai/code](https://claude.ai/code). Fresh clone each session with automatic setup via SessionStart hook (`.claude/settings.json`). Set `GITHUB_TOKEN` and `GEMINI_API_KEY` in session environment variables.

- **Environment Parity:** `scripts/init-session.sh` detects environment via `CLAUDE_CODE_REMOTE` and installs web-specific dependencies (gh CLI). Both environments run identical code and support full workflow (test, commit, PR, push).

See [README.md](README.md) for quick start and [CLAUDE.md](CLAUDE.md) for detailed developer guide.

## Notes and Next Steps

TBD; scratchpad for planning what to do next.

## Rejected Ideas

TBD; noteworthy ideas and why they were abandoned.