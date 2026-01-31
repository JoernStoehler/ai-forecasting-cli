# Data Snapshots

Downloaded data files for AI risk events collection.

## Folder Structure

```
snapshots/
├── aiid/                # AI Incident Database (Kaggle mirror)
├── epoch/               # Epoch AI model database
├── extracted/           # Markdown extracts from reports
└── README.md            # This file
```

## Downloads

### Epoch AI

| File | Source | Downloaded | Rows | Notes |
|------|--------|------------|------|-------|
| `epoch/notable_models.csv` | epoch.ai/data/notable_ai_models.csv | 2026-01-25 | 8172 | Models meeting notability criteria |

**License:** Creative Commons Attribution
**Updates:** Daily at source

**Columns:** Model, Organization, Publication date, Domain, Task, Parameters, Training compute (FLOP), Training dataset size, Hardware, Accessibility, and ~40 more fields.

### AI Incident Database

| File | Source | Downloaded | Notes |
|------|--------|------------|-------|
| `aiid/mongodump/incidents.csv` | Kaggle (konradb/ai-incident-database) | 2026-01-25 | 515 incidents |
| `aiid/mongodump/reports.csv` | Kaggle | 2026-01-25 | 98,506 reports |
| `aiid/mongodump/classifications_cset.csv` | Kaggle | 2026-01-25 | CSET harm taxonomy (sparse) |

**License:** CC-BY-SA-4.0
**Note:** Kaggle snapshot may lag behind live database (~1200+ incidents as of late 2025)

## Extracted Content

Markdown extracts from PDFs and reports for AI-friendly processing.

| File | Source | Extracted | Notes |
|------|--------|-----------|-------|
| `extracted/frontier_models_timeline.md` | Epoch AI | 2026-01-23 | 43 frontier models 2020-2025 |
| `extracted/governance_events_2024_2025.md` | Oliver Patel Substack | 2026-01-25 | 150+ governance events |
| `extracted/governance_2023.md` | Multiple | 2026-01-25 | 28 governance events (Bletchley, Biden EO, EU AI Act) |
| `extracted/lab_safety_commitments.md` | AI Lab Watch | 2026-01-25 | Lab commitments + integrity incidents |
| `extracted/ai_incidents_summary.md` | AIID Kaggle | 2026-01-25 | Incident statistics and categories |
| `extracted/capability_trends.md` | Epoch AI Data Insights | 2026-01-25 | April 2024 acceleration, infrastructure scaling |
| `extracted/capability_surprises.md` | Multiple | 2026-01-25 | Unexpected developments 2022-2025 |
| `extracted/safety_research_developments.md` | Multiple (FLI, METR, Anthropic) | 2026-01-25 | Safety research timeline 2023-2025 |
| `extracted/metr_apollo_evals.md` | METR, Apollo Research | 2026-01-25 | Frontier model evaluations, scheming findings |
| `extracted/china_ai_events.md` | ChinAI, Concordia AI | 2026-01-25 | China AI developments 2023-2025 |
| `extracted/forecasting_track_records.md` | Multiple | 2026-01-25 | AI prediction retrospectives, calibration data |
| `extracted/public_opinion_ai.md` | Pew, Gallup, Ipsos | 2026-01-25 | Public attitudes 2022-2025 |
| `extracted/ai_company_valuations.md` | Multiple | 2026-01-25 | Funding rounds and valuations 2022-2025 |
| `extracted/pause_ai.md` | Multiple | 2026-01-25 | Pause AI movement, protests, open letters |
| `extracted/lesswrong_ai.md` | LessWrong | 2026-01-25 | AI safety compilations, field growth |
| `extracted/miri_updates.md` | MIRI | 2026-01-25 | Strategy pivot, Yudkowsky statements |
| `extracted/anthropic_safety.md` | Anthropic | 2026-01-25 | RSP, interpretability, Constitutional AI |
| `extracted/openai_safety.md` | Multiple | 2026-01-25 | Superalignment, departures, governance |
| `extracted/xrisk_forecasting.md` | FRI, Metaculus | 2026-01-25 | XPT, prediction markets, expert surveys |
| `extracted/agi_ruin_technical.md` | MIRI, LessWrong | 2026-01-28 | Yudkowsky's 43-point x-risk argument |
| `extracted/miri_governance_proposal.md` | MIRI TGT, arXiv | 2026-01-28 | International ASI prevention treaty |

## Access Notes

- **Epoch AI:** Direct CSV download works (`curl https://epoch.ai/data/notable_ai_models.csv`)
- **AI Incident Database:** GraphQL API domain-restricted; Kaggle CLI works (`kaggle datasets download -d konradb/ai-incident-database`)
- **MIT AI Incident Tracker:** SharePoint auth required for download
- **Stanford HAI:** PDF only; extract key tables to markdown
- **CSET ETO:** Web-based tools; manual extraction needed

## Source Quality Assessment

| Source | Quality | Coverage | Notes |
|--------|---------|----------|-------|
| Epoch AI | High | Capabilities, compute | Quantitative, daily updates |
| Oliver Patel | High | Governance 2024-2025 | Comprehensive, well-sourced |
| AI Lab Watch | High | Lab dynamics | No longer maintained (Sep 2025) |
| AIID (Kaggle) | High | Incidents | May lag live database |
| FLI AI Safety Index | High | Lab safety practices | 3 editions (Nov 2024, Jul 2025, Dec 2025) |
| METR | High | Dangerous capability evals | Primary evaluator |
