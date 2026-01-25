# AI Capability Trends 2020-2025

Source: Epoch AI Data Insights + Notable Models Database
Downloaded: 2026-01-25
License: Creative Commons Attribution (Epoch AI)

---

## Key Findings

### Capability Acceleration (April 2024 Breakpoint)

| Metric | Pre-April 2024 | Post-April 2024 | Change |
|--------|----------------|-----------------|--------|
| Epoch Capabilities Index growth | ~8 points/year | ~15 points/year | **+90% acceleration** |
| Training compute doubling time | - | 7 months | - |
| Cluster power consumption doubling | - | 13 months | - |

**Key finding:** April 2024 marked a clear inflection point in AI capability progress, with the rate nearly doubling.

---

### Frontier Model Geography

| Finding | Detail |
|---------|--------|
| US dominance | Every frontier model since 2023 has originated from US |
| China lag | Average 7 months behind (range: 4-14 months) |
| DeepSeek exception | DeepSeek-R1 (Jan 2025) narrowed open-weight gap significantly |

---

### Compute Scale Milestones

| Threshold | First Model | Date | Models at Scale (as of late 2025) |
|-----------|-------------|------|----------------------------------|
| 10²⁵ FLOP | GPT-4 | Mar 2023 | 30+ models |
| Rate of new 10²⁵ models | - | 2024 | ~2 per month |

---

### Infrastructure Growth

| Metric | Trend |
|--------|-------|
| Global AI computing capacity | 2x every 7 months (3.3x annually) |
| Training cluster sizes | 20x increase since 2016 |
| Peak power consumption (2025) | 280 MW (xAI Colossus) |
| Power consumption growth | 21x since 2019 peak |

---

## Frontier Models by Year (from separate extract)

| Year | Count | Notable Models |
|------|-------|----------------|
| 2020 | 4 | GPT-3 175B, GShard |
| 2021 | 8 | Megatron-Turing NLG 530B, Gopher |
| 2022 | 5 | PaLM 540B, GPT-3.5 |
| 2023 | 9 | GPT-4, Claude 2, Gemini 1.0 Ultra |
| 2024 | 11 | Claude 3 Opus, GPT-4o, Llama 3.1-405B, Grok-2 |
| 2025 | 6+ | GPT-4.5, Grok 3, Grok 4, Llama 4 Behemoth |

---

## Benchmark Reliability

- Model rankings correlate at **0.79 median** across 16 benchmarks
- Suggests genuine capability differences, not measurement artifacts
- Implies benchmark-based predictions have validity

---

## Surprising Developments (for forecasting calibration)

### Exceeded Expectations
1. **April 2024 acceleration:** Progress rate nearly doubled (not widely predicted)
2. **DeepSeek-R1 (Jan 2025):** Closed gap to frontier faster than expected for open-weight
3. **Reasoning models (o1, o3):** Novel capability class emerged in 2024
4. **Open model narrowing:** Gap to frontier narrowed to ~3 months (was wider)

### Matched Expectations
1. Scaling laws continued to hold
2. US maintained frontier leadership
3. Multimodal convergence (text + vision + audio)

### Below Expectations
1. (Less documented - need to compare against 2022-2023 predictions)

---

## Data Access

```bash
# Download notable models database
curl -o notable_models.csv "https://epoch.ai/data/notable_ai_models.csv"

# Available datasets:
# - notable_ai_models.csv (8172 models meeting notability criteria)
# - all_ai_models.csv (larger, all models)
# - frontier_models.csv (top-10 compute at release)
# - large_scale_ai_models.csv (>10²³ FLOP)
```

---

## Sources

- [Epoch AI Data Insights](https://epoch.ai/data-insights)
- [Epoch AI Notable Models](https://epoch.ai/data/notable_ai_models.csv)
- See also: frontier_models_timeline.md for year-by-year frontier model list
