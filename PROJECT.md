# AI Forecasting Project

**Purpose:** Build a system where AI agents can sample plausible future scenarios by combining expert mental models with grounding source materials.

**Core Problem:** Transferring expert intuition to AI agents is hard. Experts have "cached thoughts" - compressed mental models built from years of exposure to information. Simply stating conclusions doesn't transfer the underlying probability distributions. AI agents need access to the source materials that shaped those intuitions, plus structured guidance on how to sample from the resulting possibility space.

**This Document:** Living design doc that captures the project vision, rationale, and current state. Written to enable future AI agents to work autonomously, suggest improvements, and understand not just *what* we're building but *why*.

---

## The Vision

We want to explore questions like: "What might the world look like in 2030 given current AI trajectory, US-China dynamics, and regulatory trends?"

The naive approach - asking an LLM to write a scenario - produces generic outputs that don't reflect expert intuition about base rates, correlations, and tail risks. The LLM doesn't know which dynamics the expert considers most important, which historical analogies are most relevant, or how different factors interact.

Our approach: Create a structured knowledge base and sampling process where:
1. Expert knowledge is captured in natural language (not just conclusions, but the observations and reasoning behind them)
2. Source materials provide grounding (news items, historical events, data) so AI agents can reconstruct similar mental models
3. A "game-ified" structure makes sampling tractable - AI agents can generate concrete scenarios by making explicit random choices at key decision points

The output is a set of sampled scenarios that reflect the expert's probability distributions, not generic LLM priors.

---

## Milestones

### Milestone 1: Knowledge Capture

**Goal:** Write down the expert's current mental models about the domains being forecast.

**What this looks like:**
- Prose describing key dynamics, actors, and their likely behaviors
- Explicit statements of beliefs and uncertainty ("I think X is 60% likely because Y")
- Identification of key variables that drive outcomes
- Historical analogies and why they're relevant (or not)

**Why this is hard:**
- Experts often can't articulate their cached thoughts - the compression is lossy
- Writing forces precision that reveals gaps in understanding
- The expert may realize they need more information to justify their intuitions

**Effort:** Longest phase, requires significant expert time.

**Output:** `knowledge/` folder with markdown files capturing expert mental models.

### Milestone 2: Knowledge Enrichment

**Goal:** Gather source materials that ground the expert's cached thoughts.

**Why this matters:**
The expert's mental models were shaped by exposure to specific information - news articles, historical events, data, conversations. AI agents haven't had this exposure. Simply telling them "I think the US government will do X" doesn't transfer the underlying reasoning.

By providing source materials, we let AI agents:
- See the same patterns the expert saw
- Form similar intuitions about base rates and correlations
- Avoid the "Chinese room" problem of parroting conclusions without understanding

**What this looks like:**
- Curated news items that illustrate key dynamics
- Historical precedents with analysis of their relevance
- Data and statistics that inform probability estimates
- Counterexamples that bound the possibility space

**Effort:** Medium - mostly curation and light annotation.

**Output:** `knowledge/sources/` folder with annotated source materials.

### Milestone 3: Game-ification for AI Agents

**Goal:** Structure the knowledge base so AI agents can sample scenarios.

**The key insight:**
Scenario generation requires making many concrete choices where the expert has uncertainty. Rather than forcing the expert to commit to specific outcomes, we:
1. Identify key random variables (e.g., "How aggressive is the US government?")
2. Let AI agents sample from the expert's implied distributions
3. Generate internally-consistent scenarios by propagating those choices forward

**Example:**
```
Variable: US government aggressiveness toward China in 2026
Expert belief: Distribution centered around "moderate escalation" but with fat tails

AI agent samples: random.random() = 0.48
Interpretation: "48th percentile - roughly median expectation, so slow escalation
of economic tensions but no military conflict"

The scenario then unfolds consistently with this choice.
```

**Why Claude Code is our first agent:**
- Very capable (can reason about complex scenarios)
- Flexible (can do RAG by reading file sections, searching, etc.)
- High budget available ($200/month flatrate)
- Interactive (can iterate on feedback about scenario plausibility)

**Effort:** Long phase with many iterations. Expert provides feedback on whether sampled scenarios reflect their mental models.

**Output:**
- Structured materials optimized for AI agent consumption
- Prompts and templates for scenario sampling
- Calibration: sampled scenarios match expert intuitions

### Milestone 4: Structure Exploration

**Goal:** Experiment with different interaction patterns for scenario generation.

**Options to explore:**

1. **Single-pass generation:** AI agent writes complete scenario in one go
   - Pro: Simple, fast
   - Con: Hard to maintain consistency, reasoning may be shallow

2. **Time-stepped generation:** Progress scenario in discrete time steps
   - Pro: Local focus, bounded rationality matches reality
   - Con: May miss long-term dynamics

3. **Multi-agent / Multi-seat:** Different AI agents (or prompts) represent different actors
   - E.g., one agent reasons as US government, another as China, then a "game master" resolves interactions
   - Pro: Deeper strategic reasoning per actor
   - Con: More complex, more API calls

4. **Topic-stepped generation:** Each step focuses on a different domain
   - E.g., economics, then politics, then technology, then integration
   - Pro: Depth on each domain
   - Con: May miss cross-domain interactions

5. **Post-hoc refinement:** Generate rough scenario, then refine/expand
   - Pro: Fast first draft, targeted improvement
   - Con: May bake in early mistakes

**Effort:** Medium - experimentation and comparison.

**Output:** Documented findings on which structures work best for which purposes.

### Milestone 5: Presentation

**Goal:** Make the results useful and accessible.

**Options:**

1. **Static showcase:** Sample ~100 scenarios, create a webpage displaying them
   - Shows the range of possibilities
   - Good for communicating uncertainty

2. **Interactive exploration:** Chat agent that searches scenario database
   - "Show me scenarios where China invades Taiwan"
   - On-the-fly correlation plots and analysis

3. **Interactive participation:** Users contribute to scenario generation
   - Take on a "seat" and make choices for one actor
   - Override the AI's sampling with their own predictions
   - Explore counterfactuals ("what if the US were more aggressive?")

**Effort:** Depends on ambition. Static is straightforward, interactive requires more infrastructure.

**Output:** Accessible presentation of project results.

---

## Design Principles

### 1. Knowledge Transfer > Information Dump

The goal is not to give AI agents maximum information, but to transfer the expert's *way of thinking* about the domain. This means:
- Explain *why* certain dynamics matter, not just that they exist
- Provide examples that illustrate patterns, not just state the patterns
- Make probability distributions explicit, even when uncertain

### 2. Explicit Randomness

Humans are bad at sampling from distributions - we have biases toward availability, representativeness, etc. AI agents can use actual random number generators. By making random variables explicit:
- Scenarios are reproducible (same seed = same scenario)
- We can explore the full distribution, not just the median
- The expert's uncertainty is honored rather than collapsed

### 3. Local Focus, Global Coherence

Break scenario generation into steps that focus on local dynamics:
- Easier for AI agents to reason deeply
- Matches how real-world actors make decisions (bounded rationality)
- Reduces error accumulation from trying to plan too far ahead

But ensure global coherence:
- Earlier choices constrain later ones
- Cross-cutting dynamics are explicitly addressed
- Post-hoc review catches inconsistencies

### 4. Iterate on Plausibility

The expert's role shifts from "write the scenario" to "judge whether sampled scenarios are plausible." This is:
- Faster (reading and judging is quicker than writing)
- More scalable (can review many scenarios)
- Better feedback (shows where the AI's model diverges from expert intuition)

### 5. Progressive Disclosure

AI agents shouldn't be overwhelmed with all information at once. Structure materials so agents can:
- Read summaries first, details on demand
- Search for specific topics
- Focus on what's relevant to the current step

This is why Claude Code works well - it naturally does RAG by reading file headers, searching, etc.

---

## Current State

**Phase:** Pre-Milestone 1 (setup and planning)

**Repository structure:**
- `PROJECT.md` - This document (vision and roadmap)
- `CLAUDE.md` - Developer guide for AI agents working on this project
- `knowledge/` - Expert knowledge and source materials (to be created)
- Minimal tooling scaffolding (package.json, etc.)

**What's not yet built:**
- Knowledge capture content
- Source material curation
- Sampling prompts and templates
- Any presentation layer

---

## Domain Context (Placeholder)

The initial domain focus is **AI governance and geopolitical dynamics**, specifically:
- AI capability trajectory and timelines
- US-China technology competition
- Regulatory responses in different jurisdictions
- Economic and social impacts

This section will expand significantly during Milestone 1.

---

## Technical Approach

### Why Event Sourcing (Future)

When we build scenario infrastructure, we'll likely use event sourcing:
- **Append-only event log:** Scenarios are sequences of events, easy to version and branch
- **Reproducibility:** Same events = same scenario state
- **Branching:** Easy to create "what if" variants by forking the event log

### Why JSONL + Markdown

- **JSONL for structured data:** Events, configurations, machine-readable content
- **Markdown for prose:** Expert knowledge, source annotations, human-readable content
- Both are AI-agent-friendly (easy to read, search, and generate)

### Why CLI-First

- Fast iteration without GUI overhead
- Easy to automate and script
- Works well with Claude Code and similar agents

---

## Open Questions

1. **Scope of Milestone 1:** How much expert knowledge is "enough"? When do we move to Milestone 2?

2. **Source material format:** How do we annotate sources to make them useful for AI agents? Just raw text? Summaries? Relevance tags?

3. **Calibration process:** How do we measure whether sampled scenarios match expert intuition? Explicit scoring? Qualitative feedback?

4. **Multi-expert scenarios:** Could this approach work with multiple experts who have different mental models? How would we represent disagreement?

5. **Temporal dynamics:** The expert's mental models will update as real events unfold. How do we version and update the knowledge base?

---

## Glossary

**Cached thoughts:** Mental models the expert has built from long exposure to a domain. Compressed and often hard to articulate fully.

**Game-ification:** Structuring knowledge for interactive sampling, not making it into a literal game. The "game" is the AI agent making choices and seeing consequences unfold.

**Seat:** A perspective or actor in the scenario. In multi-seat generation, different prompts/agents reason from different seats.

**Random variable:** An explicit point of uncertainty where the AI agent samples from a distribution rather than committing to a specific value.

**Scenario:** A specific, concrete timeline of events. One sample from the space of possibilities.

**Prompt projection:** Transforming the current state (event log, context) into a prompt for an AI agent.

---

## References and Inspiration

- Superforecasting (Tetlock): Calibrated probability estimates, foxes vs hedgehogs
- Scenario planning (Shell): Multiple futures, not single predictions
- Event sourcing (software pattern): Append-only logs, reproducibility
- AI Dungeon / interactive fiction: AI-driven narrative generation with user participation

---

**Last Updated:** 2026-01-23
**Owner:** Jörn Stöhler
