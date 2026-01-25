# AI Incident Database Summary

Source: AI Incident Database (incidentdatabase.ai) via Kaggle
Downloaded: 2026-01-25
License: CC-BY-SA-4.0

---

## Dataset Overview

| Metric | Count |
|--------|-------|
| Total incidents | 515 |
| Total reports | 98,506 |
| Date range | 1983-2023 |

**Note:** Kaggle snapshot may lag behind live database. Live database reports 1,200+ incidents as of late 2025.

---

## Incidents by Year

| Year | Count | Notes |
|------|-------|-------|
| Pre-2010 | 16 | Historical AI failures |
| 2010-2014 | 29 | Early ML era |
| 2015 | 24 | Deep learning expansion |
| 2016 | 41 | |
| 2017 | 47 | |
| 2018 | 42 | |
| 2019 | 37 | |
| 2020 | 78 | Pandemic + AI deployment surge |
| 2021 | 65 | |
| 2022 | 90 | Generative AI emergence |
| 2023 | 45 | (partial year in snapshot) |

---

## Notable Incident Categories (from AIID taxonomy)

Based on AI Lab Watch reporting (Aug-Oct 2025 sample of 100 incidents):
- Deepfakes
- Scams and fraud
- Data exposures
- Disinformation
- Youth-risk cases

---

## Key Files in Snapshot

```
aiid/mongodump/
├── incidents.csv          # 515 incidents with dates, titles, deployers, developers, harmed parties
├── reports.csv            # 98,506 reports linked to incidents
├── classifications_cset.csv  # CSET harm taxonomy classifications (sparse in this export)
├── entities.bson          # Organizations involved
└── submissions.csv        # Pending submissions
```

---

## Sample Incidents (for x-risk relevance assessment)

### Autonomous Vehicle Incidents
- **Incident 4 (2018-03-18):** Uber AV killed pedestrian in Arizona
- **Incident 23 (2017-11-08):** Las Vegas self-driving bus collision on first day

### AI System Failures
- Various algorithmic decision-making failures in healthcare, criminal justice, hiring

### Generative AI Incidents (2022+)
- Deepfakes, misinformation, copyright issues
- Chatbot harms and jailbreaks

---

## Access Notes

- **Kaggle download:** Works via CLI with authentication
- **Live API:** GraphQL at incidentdatabase.ai/api/graphql (domain-restricted from CLI)
- **MIT Tracker:** Classifies AIID incidents by risk taxonomy (requires SharePoint auth for download)

---

## X-Risk Relevance

| Category | Relevance | Coverage in Database |
|----------|-----------|---------------------|
| Autonomous systems failures | High | Good - multiple vehicle incidents |
| AI-enabled fraud/scams | Medium | Good - growing category |
| Algorithmic discrimination | Medium | Good - many documented cases |
| Deepfakes/disinformation | Medium-High | Growing - recent years |
| AI safety incidents at labs | High | Limited - mostly deployment harms |
| Dangerous capability demonstrations | High | Limited - not the database's focus |

**Key limitation:** AIID focuses on harms from deployed AI, not on dangerous capability evaluations or lab safety incidents. For those, see METR and Apollo Research evaluations.

---

## Sources

- [AI Incident Database](https://incidentdatabase.ai/)
- [Kaggle Dataset](https://www.kaggle.com/datasets/konradb/ai-incident-database)
- [MIT AI Incident Tracker](https://airisk.mit.edu/ai-incident-tracker)
