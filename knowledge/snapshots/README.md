# Data Snapshots

Downloaded data files for AI risk events collection.

## Folder Structure

```
snapshots/
├── epoch/           # Epoch AI model database
├── extracted/       # Markdown extracts from reports
└── README.md        # This file
```

## Downloads

### Epoch AI

| File | Source | Downloaded | Rows | Notes |
|------|--------|------------|------|-------|
| `epoch/notable_models.csv` | epoch.ai/data/notable_ai_models.csv | 2026-01-23 | 8171 | Models meeting notability criteria |

**License:** Creative Commons Attribution
**Updates:** Daily at source

**Columns:** Model, Organization, Publication date, Domain, Task, Parameters, Training compute (FLOP), Training dataset size, Hardware, Accessibility, and ~40 more fields.

## Extracted Content

Markdown extracts from PDFs and reports for AI-friendly processing.

| File | Source | Extracted | Notes |
|------|--------|-----------|-------|
| (none yet) | | | |

## Access Notes

- **Epoch AI:** Direct CSV download works
- **AI Incident Database:** GraphQL API domain-restricted; use Kaggle mirror
- **Stanford HAI:** PDF only; extract key tables to markdown
- **CSET ETO:** Web-based tools; manual extraction needed
