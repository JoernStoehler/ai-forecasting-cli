# AI Forecasting Track Records and Prediction Retrospectives

Research compiled: January 2025

---

## Table of Contents
1. [Jacob Steinhardt's ML Forecasting Project](#1-jacob-steinhardts-ml-forecasting-project)
2. [Metaculus AI Predictions](#2-metaculus-ai-predictions)
3. [Superforecaster Performance on AI](#3-superforecaster-performance-on-ai)
4. [Expert Surveys (AI Impacts)](#4-expert-surveys-ai-impacts)
5. [GPT-4 Pre-Release Predictions](#5-gpt-4-pre-release-predictions)
6. [ForecastBench Results](#6-forecastbench-results)
7. [Key Takeaways](#7-key-takeaways)

---

## 1. Jacob Steinhardt's ML Forecasting Project

**Source:** [Bounded Regret Blog](https://bounded-regret.ghost.io/scoring-ml-forecasts-for-2023/)

### Project Setup (August 2021)
Steinhardt's research group commissioned forecasts for state-of-the-art performance on ML benchmarks. Forecasters predicted SOTA for June 30th of 2022, 2023, 2024, and 2025.

### MATH Benchmark Results

| Date | Predicted | Actual | Notes |
|------|-----------|--------|-------|
| Baseline (2021) | - | 6.9% | Starting point |
| June 2022 | 12.7% (forecasters) | **50.3%** | 4x underestimate |
| June 2022 | ~13% (superforecasters) | **50.3%** | Rated >20% "extremely unlikely" |
| June 2023 | Steinhardt: 41st percentile | **69.6%** | Steinhardt slightly overestimated |
| 2025 | 52% (2021 prediction) | Achieved in 2022 | **3 years early** |

### MMLU Benchmark Results

| Date | Predicted | Actual | Notes |
|------|-----------|--------|-------|
| Baseline (2021) | - | 44% | Starting point |
| June 2022 | 57% (forecasters) | **68%** | Underestimate |
| June 2023 | Steinhardt: 66th percentile | **86.4%** (GPT-4) | Steinhardt slightly underestimated |

### Forecaster Rankings (Steinhardt's Assessment)
> "Metaculus >= me > XPT AI experts > XPT superforecasters > Hypermind superforecasters"

### Key Finding
- ML researchers, superforecasters, and most observers were surprised by progress in LLMs in 2022-2023
- True performance consistently landed in the **far right tail** of predicted distributions
- AI domain experts outperformed generalist superforecasters on AI-specific questions

---

## 2. Metaculus AI Predictions

**Sources:** [Metaculus AI Track Record](https://www.metaculus.com/notebooks/16708/exploring-metaculuss-ai-track-record/), [Q1 2025 AI Benchmark](https://www.metaculus.com/aib/2025/q1/)

### Community Track Record on AI Questions
- 64 resolved binary questions (10,497 forecasts by 2,052 users)
- 88 resolved continuous questions (13,683 predictions by 1,114 users)
- Community Brier score on binary AI questions: **0.207** (significantly better than chance/0.25)

### AI Forecasting Tournament Results (2024-2025)

| Quarter | Human vs. Bot Performance | Best Bot | Notes |
|---------|--------------------------|----------|-------|
| Q3 2024 | Pros won (p=0.00001) | metac-gpt-4o (4th) | Head-to-head: -11.3 |
| Q4 2024 | Pros won | metac-o1-preview (6th) | Head-to-head: -8.6 |
| Q1 2025 | Pros won | metac-o1 (1st) | Bot improved to 1st |
| Q2 2025 | - | o3 leading among baselines | Clear trend: newer models outperform older |

### Future Projections
- "When Will AI Be Amongst Best Forecasters on Metaculus": Median prediction **February 2028**
- Best forecasting bots reaching superforecaster levels: Median **mid-2026** (80% CI: Oct 2025 - 2030)

---

## 3. Superforecaster Performance on AI

**Sources:** [Forecasting Research Institute](https://forecastingresearch.substack.com/p/what-experts-and-superforecasters), [ForecastBench](https://www.forecastbench.org/)

### General Superforecaster Track Record
- Good Judgment Project: Top forecasters performed **30% better** than intelligence community analysts with classified access
- The Economist (2023): All 8 superforecaster predictions for 2023 were correct
- Financial Times (Feb 2023): Superforecasters beat readers on 8/9 questions
- Federal Reserve (July 2024): Consistently outperformed markets predicting Fed moves

### AI-Specific Performance (ForecastBench, October 2025)

| Forecaster Type | Brier Score | Notes |
|-----------------|-------------|-------|
| Superforecasters | 0.081 | Best human performance |
| GPT-4.5 | 0.101 | 25% worse than superforecasters |
| General public (median) | ~0.12 | Dropped from #2 to #22 in one year |

### Interpretation
- Superforecasters capture **68%** of possible improvement (from 0.25 baseline to 0 perfect)
- GPT-4.5 captures **60%** of possible improvement
- LLMs now "officially more accurate than the median human forecaster"

### Projected Parity
- LLM-superforecaster parity: **Late 2026** (95% CI: December 2025 - January 2028)
- LLM performance improves ~0.016 Brier points per year

### AI Catastrophe Risk Disagreement
Forecasting Research Institute experiment:
- 11 superforecasters: Average **0.1%** probability of AI catastrophe this century
- 11 AI experts: Average **20%** probability
- Finding: Both groups "almost perfectly immune to evidence or arguments against their beliefs"

---

## 4. Expert Surveys (AI Impacts)

**Sources:** [AI Impacts 2022 Survey](https://aiimpacts.org/2022-expert-survey-on-progress-in-ai/), [AI Impacts 2023 Survey](https://wiki.aiimpacts.org/ai_timelines/predictions_of_human-level_ai_timelines/ai_timeline_surveys/2023_expert_survey_on_progress_in_ai)

### Timeline Prediction Evolution

| Survey Year | 50% HLMI by | 10% HLMI by | FAOL 50% | Sample |
|-------------|-------------|-------------|----------|--------|
| 2016 | 2061 (45 years) | - | 2090 | ~350 ML researchers |
| 2022 | 2060 (38 years) | - | 2080 | ~700 AI researchers |
| 2023 | **2047** (24 years) | **2027** | - | 2,778 AI researchers |

HLMI = High-Level Machine Intelligence; FAOL = Full Automation of Labor

### Key Shifts
- 2016 to 2022: Only **1 year** change (2061 -> 2060)
- 2022 to 2023: **13 years** shorter (2060 -> 2047)
- Cause: "Rapid advances in AI development... prompting many individuals to update their expectations"

### Risk Estimates (2023 Survey)
- Median probability of human extinction (or similar) from advanced AI: **5%** (one variant got 10%)
- Finding is "robust across question variants"

### Accuracy Considerations
- Experts showed no special forecasting skill
- Subject-matter expertise != forecasting accuracy
- Past surveys show "signs that these experts are not accurate forecasters"
- However, aggregate distributions may still be informative even if individual predictions are not

### Historical Context
- Michie's 1972 survey: <1/3 expected human-level AI by 1992; median ~50 years away
- This conflicts with perception that early AI predictions were "shockingly optimistic"
- Moravec's compute-based estimate (crossed threshold in 2008): No AGI materialized

---

## 5. GPT-4 Pre-Release Predictions

**Sources:** [LessWrong Retrospective](https://www.lesswrong.com/posts/iQx2eeHKLwgBYdWPZ/retrospective-on-gpt-4-predictions-after-the-release-of-gpt)

### Predictions vs. Reality (February 2023 -> March 2023)

| Aspect | Predicted | Actual | Error |
|--------|-----------|--------|-------|
| Performance vs GPT-3 | 179.7% better | 196.8% better | ~8.7% (accurate) |
| MMLU errors | ~20% wrong | 13.6% wrong | Predicted 50% more errors |
| Architecture | Dense, text-only transformer | **Multimodal** (text + images) | Wrong on multimodality |
| Parameters | ~175B | Similar range | Roughly correct |
| Context window | 8k tokens | 8k/32k tokens | Correct |
| Compute (FLOP) | 5.63e24 | **2.2e25** | 4x underestimate |
| Release date | 50% by May 2023 (Metaculus) | **March 14, 2023** | Earlier than expected |
| Training time | 1-6 months | 4-7 months | Slight underestimate |

### GPT-4 Actual Performance
- Bar Exam: Top 10% of test takers (90th percentile)
- SAT: 1410 (94th percentile)
- LSAT: 163 (88th percentile)
- For comparison, GPT-3.5: 82nd, 40th, and 10th percentiles respectively

### OpenAI's Own Forecasting
- GPT-4 training was "unprecedentedly stable"
- First large model where OpenAI could accurately predict training performance ahead of time

---

## 6. ForecastBench Results

**Source:** [ForecastBench](https://www.forecastbench.org/)

### Leaderboard Evolution (2024-2025)

| Time Period | Superforecasters | Best LLM | Public Median Rank |
|-------------|------------------|----------|-------------------|
| July 2024 | 0.068 Brier | Claude 3.5: 0.119 | #2 |
| October 2025 | 0.081 Brier | GPT-4.5: 0.101 | #22 |

### Methodology
- 1,000 auto-generated forecasting questions
- Questions about future events with no known answer at submission (contamination-free)
- Categories: ACLED, DBnomics, FRED, Yahoo Finance, Wikipedia time series
- LLMs use basic prompting without news access

### Caveats
- GPT-4.5 (Feb 2025) shares no questions with July 2024 superforecasters
- Relative performance is extrapolated through intermediate models
- Sophisticated prompting, fine-tuning, or real-time info would likely improve LLM performance

---

## 7. Key Takeaways

### Systematic Biases Observed

1. **Underestimation of LLM progress (2021-2023)**
   - All forecaster types underestimated MATH and MMLU progress
   - True outcomes consistently in far-right tail of distributions
   - 50% MATH achieved 3 years ahead of predictions

2. **Expert vs. Generalist performance**
   - AI domain experts > generalist superforecasters on AI questions
   - But AI experts still show no unusual forecasting skill overall

3. **Rapid timeline compression**
   - Expert AGI timelines shortened 13 years in just 1 year (2022-2023)
   - Driven by ChatGPT surprise; experts "just as surprised as everyone else"

4. **Persistent disagreement on risk**
   - Orders of magnitude difference between AI safety researchers and skeptics
   - Neither group updates easily on contrary evidence

### What Works

1. **Prediction markets and aggregation** (Metaculus, Hypermind)
   - Hypermind: Only 1% average underestimate over 8.5 years
   - Aggregation outperforms individual experts

2. **Domain expertise + forecasting training**
   - Steinhardt (ML researcher with forecasting awareness) outperformed pure superforecasters on AI

3. **Human-AI collaboration**
   - LLM assistants improved human forecasting accuracy by 24-41%
   - Tetlock: LLMs "can improve human reasoning even in contexts outside training data"

### Current State (January 2025)

- LLMs approaching superforecaster performance (25% gap with GPT-4.5)
- Projected parity: Late 2026 (wide confidence interval)
- Bridgewater's AIA Forecaster (multi-agent LLM) claims to match superforecasters on benchmarks

---

## Sources

### Primary Research
- [Bounded Regret - AI Forecasting: Two Years In](https://bounded-regret.ghost.io/scoring-ml-forecasts-for-2023/)
- [Bounded Regret - AI Forecasting: One Year In](https://bounded-regret.ghost.io/ai-forecasting-one-year-in/)
- [Metaculus AI Track Record](https://www.metaculus.com/notebooks/16708/exploring-metaculuss-ai-track-record/)
- [ForecastBench](https://www.forecastbench.org/)
- [AI Impacts Surveys](https://aiimpacts.org/ai-timeline-surveys/)

### Analysis and Commentary
- [Language Models Surprised Us](https://www.planned-obsolescence.org/language-models-surprised-us/)
- [LessWrong - GPT-4 Predictions Retrospective](https://www.lesswrong.com/posts/iQx2eeHKLwgBYdWPZ/retrospective-on-gpt-4-predictions-after-the-release-of-gpt)
- [Forecasting Research Institute Substack](https://forecastingresearch.substack.com/)
- [80,000 Hours - Shrinking AGI Timelines](https://80000hours.org/2025/03/when-do-experts-expect-agi-to-arrive/)

### Academic/Institutional
- [Open Philanthropy - Key Writings on AI](https://www.openphilanthropy.org/research/key-writings-on-ai-development-from-open-philanthropy-staff/)
- [FHI - Errors, Insights and Lessons of Famous AI Predictions](https://www.fhi.ox.ac.uk/wp-content/uploads/FAIC.pdf)
- [ForecastBench Paper (ICLR 2025)](https://arxiv.org/abs/2409.19839)
