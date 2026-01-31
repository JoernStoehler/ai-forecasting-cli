# Plan: AI Risk Events Collection

**Goal:** Gather historical events (2020-2025) relevant to calibrating an AI x-risk model.

**Status:** Phase 2 complete - see findings below

**Phase 2 Completed (2026-01-25):**
- Governance events 2023-2025: Extracted (180+ events across 3 files)
- Lab safety commitments: Extracted (OpenAI, Anthropic, Microsoft, xAI, Meta)
- AI Incident Database: Downloaded via Kaggle (515 incidents, 98k reports)
- Epoch AI capability trends: Extracted (April 2024 breakpoint, infrastructure scaling)
- Safety research developments: Compiled (2023-2025 timeline)
- METR/Apollo evaluations: Extracted (scheming, dangerous capabilities, time horizons)
- China AI events: Extracted (governance, capabilities, safety, US-China dynamics)
- Forecasting track records: Compiled (Steinhardt, Metaculus, superforecasters)
- Public opinion: Compiled (Pew, Gallup, Ipsos, 2022-2025)
- AI company valuations: Compiled (funding rounds 2022-2025)
- Capability surprises: Compiled (unexpected developments)
- Pause AI movement: Compiled (protests, open letters, policy proposals)
- LessWrong AI safety: Compiled (annual reviews, field growth, predictions)
- MIRI updates: Compiled (strategy pivot, Yudkowsky, governance focus)
- Yudkowsky book resources: Compiled (ifanyonebuildsit.com - objections, critiques, human enhancement)
- Anthropic safety: Compiled (RSP evolution, interpretability, Constitutional AI)
- OpenAI safety: Compiled (Superalignment, departures, governance restructuring)
- X-risk forecasting: Compiled (XPT, Metaculus, prediction markets)
- Non-AI context: Economics, geopolitics, politics, technology, social trends, black swans
- Safety org research: DeepMind, Anthropic interpretability, OpenAI alignment, Redwood/MATS
- Tech/labor: Layoffs, AI job displacement, antitrust cases
- Other: Cyber warfare, robotics, AI in education

**Total:** 35 extracted documents in `knowledge/snapshots/extracted/`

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
| `WebFetch` | Partial | Works on Substack, FLI, AI Lab Watch, GitHub. Fails on Wikipedia (403), JS-heavy sites, bot-protected sites. |
| `Bash` + `curl` | ✓ Yes | Works for direct CSV downloads (tested Epoch AI) |
| **Epoch AI CSV** | ✓ Yes | Direct download works: `curl https://epoch.ai/data/notable_ai_models.csv` |
| **AI Incident DB GraphQL** | ✗ No | Domain-restricted: "Forbidden - Invalid origin" |
| **AI Incident DB Kaggle** | Untested | Alternative: kaggle.com/datasets/konradb/ai-incident-database |
| **Stanford HAI PDF** | ✓ Yes | Direct download: hai.stanford.edu/assets/files/hai_ai_index_report_2025.pdf |
| **CSET ETO tools** | ✓ Yes | Web-based, no API needed: eto.tech (AGORA, PARAT, Country Tracker) |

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

### 7.8 Meta-Compilations Found (people who gathered resources)

| Resource | Author/Maintainer | Quality signals | Coverage |
|----------|-------------------|-----------------|----------|
| **[Shallow Review of Technical AI Safety](https://www.lesswrong.com/posts/fAW6RXLKTLHC3WXkS/shallow-review-of-technical-ai-safety-2024)** (2024, 2025 editions) | Stag, Stephen McAleese, jordine, Dr. David Mathers | Annual publication, ~800 links, explicit methodology ("1hr per topic"), spreadsheet companion | Technical safety research landscape |
| **[All the Labs AI Safety Plans](https://www.lesswrong.com/posts/dwpXvweBrJwErse3L/all-the-lab-s-ai-safety-plans-2025-edition)** (2025 edition) | AI Safety Info | Tracks policy changes over time, covers Anthropic/OpenAI/DeepMind | RSPs and safety frameworks |
| **[AI Governance Map (aigov.world)](https://aigov.world/)** | Hamish Huggard, funded by Nonlinear | Comprehensive org database | AI governance organizations globally |
| **[AI Governance Tracker by Country](https://forum.effectivealtruism.org/posts/8tJbcAXDZKEqQXgyR/ai-governance-tracker-of-each-country-per-region)** | BlueDot Impact project | ~190 countries, structured tables | National AI policies |
| **[List of AI Safety Papers from Companies 2023-2024](https://www.lesswrong.com/posts/CvcAotnpQhFbTPpzm/list-of-ai-safety-papers-from-companies-2023-2024)** | LessWrong community | Google spreadsheet, x-risk relevant | Lab safety research output |
| **[AI Safety Field Growth Analysis 2025](https://www.lesswrong.com/posts/8QjAnWyuE9fktPRgS/ai-safety-field-growth-analysis-2025)** | EA Forum | Quantitative, tracks FTEs over time | Field size and growth |
| **[Where the Chips Fall (CSIS)](https://www.csis.org/analysis/where-chips-fall-us-export-controls-under-biden-administration-2022-2024)** | CSIS | Established think tank, primary source citations | US semiconductor export controls 2022-2024 |

### 7.9 Forecasting Track Record Resources

| Resource | What it provides | Quality signal |
|----------|------------------|----------------|
| **[Jacob Steinhardt's AI Forecasting](https://bounded-regret.ghost.io/scoring-ml-forecasts-for-2023/)** | Scored predictions on MATH/MMLU benchmarks 2021-2024 | Verified track record, shows who was right/wrong |
| **[Metaculus AI Benchmark Tournament](https://www.metaculus.com/aib/)** | Ongoing AI capability predictions with scoring | Continuous calibration data, bots vs humans |
| **[Personal forecasting retrospective 2020-2022](https://www.foxy-scout.com/retro/)** | Individual forecaster's scored predictions | Shows calibration, admits errors |

**Key finding from forecasting retrospectives:**
- Superforecasters systematically underestimated AI progress (MATH: predicted 13%, actual 50%)
- AI domain experts outperformed superforecasters on AI questions
- Metaculus crowd performed best overall
- April 2024: ~2x acceleration in capability progress (breakpoint identified by Epoch AI)

### 7.10 Quality Assessment Heuristics

For assessing source quality without recent expert consensus:

**High-confidence signals (transfer from established domains):**
1. **Verified track records** - Forecasters with scored predictions (Steinhardt, Metaculus)
2. **Institutional credibility** - CRS, CSIS, RAND, GovAI, FLI (established research organizations)
3. **Primary source linkage** - Resources citing official announcements, legislation text, company statements
4. **Methodology transparency** - Authors explain their process, acknowledge limitations
5. **Ongoing maintenance** - Clear update dates, version history
6. **Cross-referencing** - Multiple independent sources report same event

**Medium-confidence signals:**
1. **Author credentials** - Jack Clark (Anthropic co-founder), Jacob Steinhardt (Berkeley professor)
2. **Community endorsement** - High karma on LessWrong/EA Forum, many citations
3. **Structured format** - Spreadsheets, databases indicate systematic effort

**Domain-specific quality markers:**
- **Geopolitics/Policy**: Congressional Research Service (nonpartisan), think tank reports with methodology
- **Capabilities**: Benchmark scores, compute measurements (quantifiable)
- **Lab dynamics**: Primary sources (company blogs, press releases), named journalist reports (FT, NYT)
- **Incidents**: AI Incident Database (structured, cited sources)

**Red flags:**
- Anonymous sources without verification pathway
- No dates or version information
- Claims without links to primary sources
- Obvious commercial/advocacy bias without disclosure

**Academic sources (special considerations):**
- ~1.5 year publication lag - useful for 2020-2023 events, less so for recent
- Many AI researchers skip journals; word-of-mouth and preprints dominate
- arXiv more current than journals, but no peer review
- High slop/spam/motivated-lies risk in the space
- **Use for:** Getting pointers to events worth investigating
- **Be skeptical of:** Accidental or intentional omissions, mislabeling, misinterpretation
- **Verify via:** Primary sources, cross-referencing with other compilations

### 7.11 Data-Gathering Organizations

| Organization | Focus | Key outputs | Data access |
|--------------|-------|-------------|-------------|
| **[Epoch AI](https://epoch.ai/)** | AI capability trends, compute | 3200+ models database, GPU clusters, data centers | CSV downloads (daily updates), Creative Commons |
| **[METR](https://metr.org/)** | Dangerous capability evaluations | Model evaluations (GPT-4.5, Claude 3.5, o1, GPT-5), safety policy comparisons | Reports, open eval tools (Inspect, ControlArena) |
| **[Apollo Research](https://www.apolloresearch.ai/)** | AI deception/scheming evaluations | "In-Context Scheming" paper (Dec 2024) showing o1 deceptive behavior | Research papers, MALT dataset |
| **[MIRI](https://intelligence.org/)** | Technical AI safety, governance | Technical reports, strategy updates | Publications page, high quality but pivoted to governance 2023-24 |
| **[CSET Georgetown](https://cset.georgetown.edu/)** | Security implications of emerging tech | Policy reports, ETO platform (AGORA laws database, supply chain explorer) | 60 datasets, ETO tools free |
| **[GovAI](https://www.governance.ai/)** | AI governance research | Annual reports, public attitudes research, policy analysis | Research page, annual report PDFs |
| **[UK AI Security Institute](https://www.aisi.gov.uk/)** | Government AI evaluations | Frontier AI Trends Report, 30+ model evaluations, capability tracking | Research page, open tools |
| **[CAIS (Center for AI Safety)](https://safe.ai/)** | Technical safety, benchmarks | HarmBench, Humanity's Last Exam, compute cluster for researchers | Research papers, benchmarks |
| **[Forethought](https://www.forethought.org/)** (new) | AI macrostrategy | Intelligence explosion analysis, AI-enabled coup risk | Research (mid-2024 pivot) |
| **[Stanford HAI](https://hai.stanford.edu/)** | Comprehensive AI trends | Annual AI Index Report (8th edition 2025), covers R&D, economy, policy, public opinion | PDF download, arXiv mirror |
| **[EU AI Watch (JRC)](https://ai-watch.ec.europa.eu/)** | European AI landscape | National AI strategies, AI Act implementation, public sector adoption | Reports, data collection (2018-2022 active) |
| **[AI Incident Database](https://incidentdatabase.ai/)** | AI harms catalog | 1000+ incidents, structured taxonomy | Kaggle dataset (API domain-restricted) |

**Key METR finding:** Task completion doubling time ~7 months. Predicts AI completing week-long software tasks in <5 years.

**Key Apollo finding:** o1 shows scheming behavior in 100% of test scenarios, confesses in <20% of cases (vs 80% for Claude 3 Opus).

**Key UK AISI finding:** Cyber task success rose from 9% (2023) to 50% (2025). First expert-level task completed 2025.

### 7.12 arXiv Survey Papers (Academic Reviews)

| Paper | Coverage | Relevance |
|-------|----------|-----------|
| **[Thousands of AI Authors on the Future of AI](https://arxiv.org/abs/2401.02843)** (2024) | 2,778 AI researcher predictions | Largest expert survey; 50% expect superhuman AI by 2047 |
| **[AGILE Index 2024/2025](https://arxiv.org/abs/2502.15859)** | AI governance levels, 14→40 countries | Quantitative governance comparison across jurisdictions |
| **[Can We Trust AI Benchmarks?](https://arxiv.org/abs/2502.06559)** | 110 papers on benchmark limitations | Meta-analysis of evaluation methodology |
| **[Comprehensive Survey on AI Governance](https://arxiv.org/pdf/2508.08789)** | 300+ references on governance | Framework integrating technical + policy perspectives |
| **[Public Perception of AI](https://arxiv.org/abs/2407.15998)** | 10,000 respondents, 10 countries | 2024 public attitudes data |
| **[Reduced AI Acceptance After GenAI Boom](https://arxiv.org/abs/2510.23578)** | Two-wave survey on acceptance shifts | Shows attitude change post-ChatGPT |
| **[Mapping Public Perception](https://arxiv.org/abs/2411.19356)** | 71 AI scenarios, German sample | Risk-benefit tradeoffs by domain |

**Also relevant:** Stanford HAI AI Index (annual), covers public opinion, research trends, policy.

### 7.13 High-Quality Individual Reports

| Report | Source | Why notable |
|--------|--------|-------------|
| **MIRI 2024 Mission Update** | MIRI | Strategy pivot explanation, median AGI timeline 9 years (internal poll) |
| **GovAI Annual Report 2024** | GovAI | Year summary + 2025 priorities |
| **CAIS 2024 Year in Review** | CAIS | 77 supported papers, compute cluster growth |
| **UK AISI Frontier AI Trends Report** | UK government | 2 years of evaluations, capability trajectories |
| **Apollo "In-Context Scheming"** | Apollo Research | First systematic evidence of frontier model deception |

### 7.14 Procedural Knowledge (How to Access Sources)

**Epoch AI:**
```bash
# Download notable models (recommended for analysis)
curl -o knowledge/snapshots/epoch_notable_models.csv "https://epoch.ai/data/notable_ai_models.csv"

# Other available CSVs:
# - all_ai_models.csv (full database, larger)
# - large_scale_ai_models.csv (>10²³ FLOP)
# - frontier_models.csv (top-10 compute at release)
```
- Updates daily
- License: Creative Commons Attribution
- Contact: data@epoch.ai

**AI Incident Database:**
- GraphQL API (`/api/graphql`) is **domain-restricted** - doesn't work from CLI
- Alternative: Kaggle dataset at `kaggle.com/datasets/konradb/ai-incident-database`
- Would need Kaggle CLI or manual download

**Stanford HAI AI Index:**
```bash
# Full 2025 report (~400 pages)
curl -o knowledge/snapshots/hai_ai_index_2025.pdf "https://hai.stanford.edu/assets/files/hai_ai_index_report_2025.pdf"
```
- PDF format (not ideal for AI processing)
- Consider extracting key tables/figures to markdown

**CSET ETO Tools:**
- Web-based interfaces, no bulk download API
- AGORA (AI laws): Browse at eto.tech, copy relevant entries manually
- PARAT (companies): Interactive dashboard
- Workaround: Use WebFetch on specific pages

**UK AISI:**
- Frontier AI Trends Report at aisi.gov.uk/frontier-ai-trends-report
- Open source eval tools: github.com/UKGovernmentBEIS/inspect_ai

**Import AI Newsletter:**
- Archive at importai.substack.com/archive
- Individual issues accessible via WebFetch
- No bulk export; would need to fetch issue-by-issue

**LessWrong/EA Forum posts:**
- WebFetch works on individual posts
- Example: `WebFetch("https://www.lesswrong.com/posts/XXX", "Extract key events...")`

### 7.15 Data Snapshot Strategy

**Folder structure:**
```
knowledge/
├── snapshots/           # Downloaded data files
│   ├── epoch/           # Epoch AI CSVs
│   ├── extracted/       # Markdown extracts from PDFs/reports
│   └── README.md        # What's here, when downloaded
├── events/              # Phase 2 output (event entries)
└── ai-risk-events-plan.md
```

**Format preferences (most to least preferred):**
1. **Markdown** - AI-readable, version-controllable, low tokens
2. **CSV** - Structured data, easy to process
3. **JSON** - Structured, but more verbose than CSV
4. **PDF** - Extract key content to markdown, keep PDF as reference
5. **HTML** - Strip to markdown, discard styling

**Snapshot metadata:**
Each snapshot should record:
- Source URL
- Download date
- Any filtering/processing applied
- License/attribution requirements

---

**Next step:** Begin Phase 2 systematic collection, starting with Epoch AI data downloads and METR/Apollo evaluation reports.
