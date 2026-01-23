# Plan: AI Risk Events Collection

**Goal:** Gather historical events (2020-2025) relevant to calibrating an AI x-risk model.

**Status:** Draft plan for review

---

## 1. Sources of "Things That Happened"

### 1.1 Existing Compilations (check if work is done for us)

| Source | What it covers | Access method |
|--------|----------------|---------------|
| [AI Incident Database](https://incidentdatabase.ai/) | AI harms, failures, near-misses | WebFetch, has API |
| Wikipedia AI timelines | Major capability milestones, releases | WebFetch |
| [Import AI newsletter](https://importai.substack.com/) | Weekly AI news summaries since 2016 | WebFetch archive |
| [ChinAI newsletter](https://chinai.substack.com/) | China AI developments | WebFetch archive |
| CSET reports | Policy, governance, technical analysis | WebFetch |
| AI lab blogs | Capability announcements, safety work | WebFetch |
| [AI Alignment Newsletter](https://rohinshah.com/alignment-newsletter/) | Safety research summaries | WebFetch archive |

**First action:** WebSearch for "AI timeline 2020-2025" and "AI safety events timeline" to find if someone has already compiled what we need.

### 1.2 Primary Sources by Category

| Category | Primary sources | Why it matters for x-risk |
|----------|-----------------|---------------------------|
| **Capability jumps** | Lab announcements, benchmarks, papers | Calibrates timelines, surprise factor |
| **Governance/policy** | Government announcements, legislation texts | Reveals regulatory speed, international coordination |
| **Safety research** | arXiv, lab safety blogs, alignment forum | Shows what problems are/aren't being solved |
| **Incidents/failures** | AI Incident Database, news reports | Reveals failure modes, response patterns |
| **Lab dynamics** | News, interviews, leaks | Reveals competitive pressures, safety culture |
| **Public discourse shifts** | Surveys, media coverage trends | Affects political feasibility of interventions |

### 1.3 Tools Available

| Tool | Best for | Cost/speed |
|------|----------|------------|
| `WebSearch` | Finding sources, checking if compilations exist | Fast, low cost |
| `WebFetch` | Reading specific pages, extracting events | Medium cost |
| `Task(Explore)` | Systematic multi-source gathering | Higher cost, more thorough |
| `Task(general-purpose)` | Complex research with judgment calls | Highest cost, most flexible |

**Strategy:** Start with WebSearch to find existing compilations. Only do original research where compilations are missing or low-quality.

---

## 2. Search Steering & Triage

### 2.1 Triage Hierarchy

```
Level 0: Skip entirely
  - Events that don't distinguish between x-risk hypotheses
  - Events already extremely well-known (GPT-3 release date)
  - Events from low-quality sources we can't verify

Level 1: One-line mention only
  - Events that confirm expected dynamics (weak update)
  - Events where details don't matter, just that it happened

Level 2: Paragraph summary + source link
  - Events that surprised informed observers
  - Events that distinguish between competing models
  - Events that bound what's possible (capability demos, policy precedents)

Level 3: Deep write-up
  - Events that shift probability mass significantly
  - Events with complex implications requiring analysis
  - Events expert specifically wants detailed for future reference
```

### 2.2 Triage Questions (decision tree)

For each candidate event, ask:

1. **Relevance:** Does this inform beliefs about AI x-risk pathways?
   - No → Level 0 (skip)
   - Tangentially → Level 1 (one-line)
   - Directly → Continue

2. **Surprise:** Would informed observers have predicted this with >80% confidence?
   - Yes → Level 1 (confirms priors, weak update)
   - No → Continue

3. **Discriminativeness:** Does this distinguish between competing hypotheses about how AI risk unfolds?
   - No → Level 1
   - Yes → Level 2 or 3

4. **Implications:** Are the implications non-obvious or contested?
   - No → Level 2
   - Yes → Level 3

### 2.3 Budget Allocation

Suggested time/cost allocation:

- **50%** Finding and reviewing existing compilations
- **30%** Filling gaps in categories poorly covered by existing work
- **15%** Deep write-ups for Level 3 events
- **5%** Quality review and consistency checks

---

## 3. Documentation Format

### 3.1 Progressive Disclosure Structure

```
events/
├── index.md              # 1-sentence per event, categorized, links to details
├── by-category/
│   ├── capabilities.md   # Events in that category
│   ├── governance.md
│   ├── incidents.md
│   └── ...
├── deep-dives/           # Level 3 detailed write-ups
│   └── [event-slug].md
└── search-log.md         # What was searched, what was/wasn't found
```

### 3.2 Event Entry Template

```markdown
## [Event Name] (YYYY-MM-DD)

**Category:** [capabilities|governance|incidents|safety-research|lab-dynamics|discourse]
**Level:** [1|2|3]
**Confidence:** [high|medium|low] - How confident are we this happened as described?

**What happened:** [1-3 sentences, factual]

**Why it matters for x-risk modeling:** [1-3 sentences, implications]
- Updates on: [which beliefs/parameters this informs]
- Distinguishes: [which hypotheses this helps discriminate between]

**Surprise factor:** [expected|somewhat-surprising|very-surprising] given informed observer priors at the time

**Sources:** [links with brief annotation of source quality]
```

### 3.3 Writing Style Conventions

**DO:**
- Use precise, standard terminology (define non-standard terms)
- State confidence levels explicitly ("probably", "reportedly", "confirmed")
- Spell out implications - don't assume reader will connect dots
- Quantify where possible ("3 months after X", "~$10B", "top-5 lab")
- Distinguish fact from interpretation with clear markers

**DON'T:**
- Use hedging that obscures meaning ("may have implications")
- Assume context ("following the incident" - which incident?)
- Editorialize without flagging it as interpretation
- Use jargon without definition

### 3.4 Absence Documentation

**Critical:** Document what was searched for but not found.

```markdown
## Search Log Entry

**Query:** [what we searched for]
**Sources checked:** [list]
**Date range:** [YYYY-MM to YYYY-MM]
**Result:** [found X items | found nothing notable]

**Notable absences:** [things we expected to find but didn't]
- Expected: [description]
- Implication of absence: [what does NOT finding this suggest?]
```

This enables readers to update on absence, not just presence.

---

## 4. Quality Control

### 4.1 Drift Prevention

**Problem:** Quality degrades over time as fatigue sets in, standards slip.

**Solutions:**

1. **Template enforcement:** Every entry must follow template
2. **Periodic review passes:** After every ~20 entries, review all for consistency
3. **Fresh-perspective review:** Use `Task()` subagent to review with prompt:
   ```
   Review these event entries for: consistency, precision of language,
   whether implications are spelled out, whether confidence is stated.
   Flag entries that don't meet the standard.
   ```
4. **Explicit quality checklist** before marking entry complete:
   - [ ] Follows template structure
   - [ ] Confidence stated
   - [ ] Sources linked and annotated
   - [ ] Implications spelled out
   - [ ] Surprise factor assessed
   - [ ] No hedging without substance

### 4.2 Avoiding Reader Fallacies

**Problem:** Readers over-update on presence, under-update on absence.

**Solutions:**

1. **Explicit search coverage:** State what categories/time-ranges were searched
2. **Base rate anchoring:** For each category, note expected frequency
   - "We found 3 major governance events in 2023. For comparison, we expected ~2-5."
3. **Absence highlighting:** Dedicated section for "things we looked for but didn't find"
4. **Denominator visibility:** When listing events, show denominator
   - "5 capability surprises (out of ~50 major releases reviewed)"

### 4.3 Ensuring Strong Updates

**Problem:** Avoid collecting noise that permits only weak updates.

**Filters:**

1. **Source quality bar:** Primary sources or high-quality secondary (named journalists, official announcements). No anonymous aggregators, no Twitter rumors without verification.

2. **Discriminativeness requirement:** Each Level 2+ event must answer: "Which hypotheses does this distinguish between?" If answer is "none really", demote to Level 1.

3. **Non-obviousness requirement:** If every informed observer would have predicted this, it's Level 1 at most.

---

## 5. Execution Plan

### Phase 1: Survey existing work (low cost)

1. WebSearch for existing AI timelines, compilations
2. Assess coverage and quality of what exists
3. Identify gaps we need to fill

### Phase 2: Systematic collection (medium cost)

1. For each category, work through sources chronologically
2. Apply triage questions to each candidate event
3. Write entries at appropriate level

### Phase 3: Deep dives (higher cost)

1. Identify events deserving Level 3 treatment
2. Write detailed analysis with expert input

### Phase 4: Quality review

1. Consistency pass across all entries
2. Fresh-perspective review via subagent
3. Absence documentation completion
4. Final expert review

---

## 6. Open Questions for Expert

1. **Time range:** 2020-2025 seems reasonable, or different bounds?

2. **Category weighting:** Should we go deeper on some categories than others?

3. **Existing compilations:** Are there specific sources you trust that we should start with?

4. **Surprise calibration:** When assessing "surprise factor", what reference class of observers? ("AI safety researchers", "ML practitioners", "informed public"?)

5. **Level 3 candidates:** Are there specific events you already know deserve deep treatment?

---

**Next step:** If this plan looks reasonable, I'll start Phase 1 by searching for existing compilations.
