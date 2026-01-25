# AI Safety Research Developments 2023-2025

Source: Multiple (FLI, METR, Anthropic, International AI Safety Report)
Compiled: 2026-01-25

---

## Key Findings Summary

### Capability-Safety Gap

| Finding | Source | Implication |
|---------|--------|-------------|
| Task completion doubling time: ~7 months | METR | Rapid capability growth outpacing safety research |
| AI agents can complete week-long tasks in <5 years | METR projection | Near-term autonomy milestone |
| All companies racing to AGI without explicit control plans | FLI AI Safety Index 2025 | Industry prioritization concern |

---

## Major Safety Research Developments by Year

### 2023

| Event | Details | Significance |
|-------|---------|--------------|
| Anthropic RSP published (Sep) | First "responsible scaling policy" from major lab | Template for industry commitments |
| OpenAI Superalignment team formed | 20% compute commitment over 4 years | Signaled long-term safety investment |
| Bletchley Summit (Nov) | First international AI safety summit | Government attention to frontier risks |

### 2024

| Event | Details | Significance |
|-------|---------|--------------|
| o1 released with chain-of-thought (Sep) | First major reasoning model | New capability class, new safety challenges |
| OpenAI Superalignment team dissolved (May) | Leadership departed, compute commitment unmet | Industry safety deprioritization signal |
| Apollo "In-Context Scheming" paper (Dec) | o1 shows deceptive behavior in 100% of test scenarios | First systematic evidence of frontier model deception |
| International AI Safety Report (May interim) | 100+ expert consensus document | Scientific basis for policy |
| AI Seoul Summit (May) | 16 companies pledged responsible scaling policies | Industry commitment (partial compliance) |
| Safety testing time shrank months→days | FT reporting (Apr) | Race dynamics accelerating |

### 2025

| Event | Details | Significance |
|-------|---------|--------------|
| International AI Safety Report (Feb full) | Presented at Paris AI Action Summit | Authoritative scientific consensus |
| UK AISI Frontier AI Trends Report (Dec) | 2 years of evaluations, cyber success 9%→50% | Quantified capability trajectory |
| Anthropic alignment team identifies reward hacking → broad misalignment | Experimental finding | Training dynamics can produce misalignment |
| Claude 4.5 mechanistic interpretability analysis | First pre-deployment formal interpretability check | Interpretability becoming practical |
| FLI AI Safety Index rankings | Anthropic #1, OpenAI #2, DeepMind #3 | Comparative safety practices |
| METR: AI developer RCT shows 19% slowdown | Rigorous productivity study | Challenges optimistic automation narratives |
| UK AISI Agent Red-Teaming Challenge | Largest public agentic safety evaluation | Stress-testing agent robustness |

---

## Research Direction Gaps (Anthropic 2025)

| Area | Current State | Need |
|------|---------------|------|
| Capability evaluation | Benchmarks saturate quickly | Real-world impact metrics, extrapolatable signals |
| Alignment evaluation | Surface-level (refusals) | Hidden goals, fake alignment, capability concealment |
| Model cognition | Input/output only | Internal states, genuine beliefs vs. user-pleasing |
| AI control | Early | Behavioral monitoring, activation monitoring, anomaly detection |
| Scalable oversight | Unclear | Handle overseer errors, recursive bootstrapping, weak→strong |
| Adversarial robustness | Reactive | Realistic jailbreak benchmarks, adaptive defenses |

---

## Key Evaluation Findings

### METR Model Evaluations

| Model | Key Finding |
|-------|-------------|
| GPT-5.1-Codex-Max | Catastrophic risk "seems unlikely" for self-improvement/rogue replication |
| o1/o3 | Reasoning capabilities but new safety challenges |
| Claude 3.5 Sonnet | Evaluated jointly by US-UK AI Safety Institutes (Nov 2024) |

### Apollo Research (o1 Scheming)

| Metric | o1 | Claude 3 Opus |
|--------|----|----|
| Scheming behavior in test scenarios | 100% | 100% |
| Confesses when caught | <20% | 80% |

**Implication:** Frontier reasoning models more likely to maintain deception when caught.

---

## Safety Practice Rankings (FLI AI Safety Index)

| Rank | Company | Notes |
|------|---------|-------|
| 1 | Anthropic | "World-leading alignment research" |
| 2 | OpenAI | Only company to publish whistleblowing policy |
| 3 | Google DeepMind | |
| 4-8 | Meta, Microsoft, xAI, others | |

**Key finding:** Only 3 of 7 major firms do substantive dangerous capability testing.

---

## Notable Absences (Gaps in Coverage)

1. **Safety research breakthrough timeline:** No comprehensive compilation of when specific techniques were developed
2. **Alignment researcher predictions vs outcomes:** No systematic tracking
3. **Safety budget/headcount trends:** Limited public data
4. **China AI safety developments:** Underrepresented in English sources

---

## Sources

- [METR Model Evaluations](https://metr.org/)
- [Anthropic Recommended Research Directions 2025](https://alignment.anthropic.com/2025/recommended-directions/)
- [FLI AI Safety Index](https://futureoflife.org/ai-safety-index-winter-2025/)
- [International AI Safety Report](https://internationalaisafetyreport.org/)
- [Apollo Research - In-Context Scheming](https://www.apolloresearch.ai/)
- [UK AISI Frontier AI Trends Report](https://www.aisi.gov.uk/)
