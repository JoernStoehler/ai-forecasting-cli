# Plan: AI Risk Events Collection

**Goal:** Gather historical events (2020-2025) relevant to calibrating an AI x-risk model.

**Status:** Phase 1 complete - see findings below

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

---

## 7. Phase 1 Findings (2026-01-23)

### 7.1 What Exists - High Quality Sources

| Source | Coverage | Access | Quality | Notes |
|--------|----------|--------|---------|-------|
| **[AI Lab Watch](https://ailabwatch.org/resources/commitments)** | Lab safety commitments, RSPs | WebFetch ✓ | High | Tracks commitments + whether labs followed through. Covers Anthropic, OpenAI, DeepMind, Meta, xAI. Excellent for governance/lab dynamics. |
| **[Oliver Patel's AI Governance Year-in-Review](https://oliverpatel.substack.com/p/ai-governance-in-2025-a-year-in-review)** | 2025 governance events | WebFetch ✓ | High | Month-by-month timeline, 70+ milestones, 8 thematic categories, downloadable PDF, hyperlinked sources. |
| **[FLI AI Safety Index](https://futureoflife.org/ai-safety-index-winter-2025/)** | Company safety practices | WebFetch ✓ | High | 35 indicators, 8 companies, 3 editions (Nov 2024, Jul 2025, Dec 2025). Good longitudinal data. |
| **[Epoch AI Capabilities Index](https://epoch.ai/data-insights)** | Capability trends, benchmarks | WebFetch ✓ | High | Quantitative data on progress rates. Key finding: ~2x acceleration in April 2024. |
| **[Import AI Newsletter](https://importai.substack.com/)** | Weekly AI news since 2016 | WebFetch ✓ | High | 440+ issues. Jack Clark (Anthropic co-founder). Good for capability announcements. |
| **[AI Incident Database](https://incidentdatabase.ai/)** | AI harms, failures | GraphQL API, CSV snapshots | High | 1000+ incidents. Requires API access (site uses JS rendering). Snapshots at `/research/snapshots/`. |
| **[METR Common Elements of Safety Policies](https://metr.org/common-elements)** | Lab safety framework comparison | WebFetch ✓ | High | Systematic comparison of Anthropic, OpenAI, DeepMind safety frameworks. |

### 7.2 What Exists - Medium Quality Sources

| Source | Coverage | Access | Quality | Notes |
|--------|----------|--------|---------|-------|
| **General AI timelines** (various) | Major milestones | WebSearch | Medium | Multiple exist (e.g., theainavigator.com, silenteight.com). Cover obvious events (GPT-4, ChatGPT, DALL-E) but lack x-risk framing. |
| **Wikipedia Timeline of AI** | Historical milestones | Blocked (403) | Medium | Can't WebFetch directly. Would need manual access. |
| **[timelines.issarice.com/wiki/Timeline_of_AI_safety](https://timelines.issarice.com/wiki/Timeline_of_AI_safety)** | AI safety history | Blocked (bot check) | Unknown | Has bot protection, couldn't assess. |

### 7.3 Tool Accessibility Results

| Tool | Works? | Notes |
|------|--------|-------|
| `WebSearch` | ✓ Yes | Fast, effective for finding sources |
| `WebFetch` | Partial | Works on Substack, FLI, AI Lab Watch. Fails on Wikipedia (403), JS-heavy sites (AI Incident Database), bot-protected sites (issarice). |
| GraphQL API | Untested | AI Incident Database has public API at `/api/graphql` - would need to test |
| CSV downloads | Available | AI Incident Database offers weekly snapshots - would need to download via Bash |

### 7.4 Coverage Assessment by Category

| Category | Existing coverage | Gaps |
|----------|-------------------|------|
| **Capability jumps** | Good (Epoch AI, Import AI, general timelines) | Need to extract specific surprising events vs expected progress |
| **Governance/policy** | Excellent (Oliver Patel, AI Lab Watch) | 2025 well-covered; earlier years may need more work |
| **Safety research** | Partial (FLI Index, METR) | No good timeline of safety research breakthroughs/failures |
| **Incidents/failures** | Excellent (AI Incident Database) | Need API/CSV access to extract systematically |
| **Lab dynamics** | Good (AI Lab Watch, news) | RSP commitments tracked; internal dynamics harder |
| **Public discourse** | Poor | No good compilation found. Would need original research. |

### 7.5 Key Findings for X-Risk Calibration

From Phase 1 searches, notable events/patterns that surfaced:

**Capabilities:**
- April 2024 breakpoint: Epoch AI found ~2x acceleration in capability progress (8→15 points/year on their index)
- Reasoning models (o1, o3) emerged as significant capability jump
- Open model gap narrowed to ~1 year behind frontier

**Governance:**
- EU AI Act: first provisions applicable Feb 2025, GPAI rules Aug 2025
- US: Biden EO (Oct 2023) → rescinded by Trump (Jan 2025) → state-led regulation (38 states, ~100 measures in 2025)
- International: Bletchley Summit (Nov 2023) → Seoul Summit (May 2024) → Paris Action Summit (Feb 2025)
- Limited "Brussels effect" - other jurisdictions not following EU's comprehensive approach

**Safety commitments:**
- Anthropic RSP (Sep 2023) → revised (Oct 2024) with weaker pre-commitment structure
- OpenAI Superalignment team dissolved (May 2024) after 20% compute commitment (Jul 2023)
- Safety testing time reportedly shrank from months to days (FT, Apr 2024)
- Only 3 of 7 major firms do substantive dangerous capability testing

**Incidents:**
- AI Incident Database: 100 new incidents logged Aug-Oct 2025 alone (IDs 1153-1253)
- Categories: deepfakes, scams, data exposures, disinformation, youth-risk cases

### 7.6 Recommended Phase 2 Approach

1. **Start with best sources:**
   - AI Lab Watch → extract governance/lab dynamics events
   - Oliver Patel → extract 2025 governance events (then search for 2020-2024 equivalents)
   - Epoch AI → extract capability milestone data
   - AI Incident Database → download CSV snapshot, filter for x-risk-relevant incidents

2. **Fill gaps:**
   - Safety research timeline: Search EA Forum, Alignment Forum, arXiv
   - Public discourse: May need original research via WebSearch for surveys/polls

3. **API key needs:**
   - **None required** for current sources (all public/free)
   - AI Incident Database GraphQL is public, no auth mentioned
   - CSV snapshots downloadable without auth

### 7.7 Notable Absences (for absence documentation)

Things we looked for but didn't find good compilations of:
- Timeline of alignment research breakthroughs/failures
- Compilation of "AI safety researcher predictions vs outcomes"
- Tracking of AI company valuation/funding tied to safety events
- Public opinion shift data over time
- China AI safety/governance developments (ChinAI newsletter exists but didn't assess)

---

**Next step:** Begin Phase 2 systematic collection, starting with AI Lab Watch and Oliver Patel's governance timeline.
