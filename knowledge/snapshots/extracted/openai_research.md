# OpenAI Technical Safety Research (2023-2025)

## Overview

This document covers OpenAI's technical safety research including alignment papers, RLHF work, red teaming, and safety publications before and after the Superalignment team dissolution in May 2024.

---

## 1. Superalignment Initiative (July 2023 - May 2024)

### Formation and Goals
- Launched July 2023 with co-leaders Ilya Sutskever (Chief Scientist) and Jan Leike (Head of Alignment)
- OpenAI committed 20% of compute over four years to solving superintelligence alignment
- Goal: Build "roughly human-level automated alignment researcher" within four years
- Focused on scalable training methods, model validation, and stress-testing alignment pipelines

### Dissolution (May 2024)
- **May 14, 2024**: Ilya Sutskever announced departure from OpenAI
- **May 15, 2024**: Jan Leike resigned and publicly criticized OpenAI
- Leike stated: "Over the past years, safety culture and processes have taken a backseat to shiny products"
- Team had been "struggling for compute" despite promised resources
- Remaining members redistributed across other research teams

### Post-Dissolution Exodus
- By August 2024, nearly half of OpenAI staff focused on long-term AI risks had left
- John Schulman (co-founder, alignment lead post-Superalignment) left for Anthropic in August 2024

---

## 2. Key Alignment Research Papers

### Weak-to-Strong Generalization (December 2023)
- **Paper**: "Weak-to-Strong Generalization: Eliciting Strong Capabilities With Weak Supervision" ([arXiv:2312.09390](https://arxiv.org/abs/2312.09390))
- **Core question**: Can small models supervise large models? (analogy for humans supervising superhuman AI)
- **Key finding**: GPT-2-level model can elicit close to GPT-3.5-level performance from GPT-4
- **Limitation**: Naive finetuning far from recovering full capabilities; RLHF may scale poorly without further work
- **Authors**: Collin Burns, Pavel Izmailov, Jan Leike, Ilya Sutskever, et al.
- $10M grants program launched to support related research

### Deliberative Alignment (December 2024)
- **Paper**: "Deliberative Alignment: Reasoning Enables Safer Language Models" ([arXiv:2412.16339](https://arxiv.org/abs/2412.16339))
- Teaches reasoning LLMs explicit safety specifications in text
- Models use chain-of-thought (CoT) to reason about policies before responding
- Used to align o-series reasoning models
- Achieves precise policy adherence without human-labeled CoTs

### Process Reward Models / "Let's Verify Step by Step" (May 2023)
- **Paper**: "Let's Verify Step by Step" ([arXiv:2305.20050](https://arxiv.org/abs/2305.20050))
- Process supervision (rewarding each reasoning step) outperforms outcome supervision (rewarding final answer)
- Process-supervised model achieves 78% on MATH test set
- Released PRM800K dataset: 800,000 step-level human feedback labels
- **Alignment benefit**: Process supervision "incurs a negative alignment tax" - safer AND better performance
- Foundation for o1 reasoning models

### InstructGPT / RLHF Foundation (March 2022)
- **Paper**: "Training language models to follow instructions with human feedback" ([arXiv:2203.02155](https://arxiv.org/abs/2203.02155))
- Foundational RLHF methodology used in ChatGPT
- 1.3B InstructGPT outperformed 175B GPT-3 on helpfulness, honesty, harmlessness
- Three-stage training: SFT → Reward Model → PPO fine-tuning
- Acknowledged limitations: still produces toxic/biased outputs, hallucinations

---

## 3. Red Teaming Research and Practice

### External Red Teaming White Paper (2024-2025)
- **Publication**: "OpenAI's Approach to External Red Teaming for AI Models and Systems" ([arXiv:2503.16431](https://arxiv.org/abs/2503.16431))
- Covers team composition, access levels, guidance, risk assessment outcomes
- Uses red teaming for novel risk discovery, mitigation stress testing, safety metric development

### Automated Red Teaming
- **Paper**: "Diverse and Effective Red Teaming with Auto-Generated Rewards and Multi-Step Reinforcement Learning" (2024)
- Addresses challenge of generating tactically diverse automated attacks
- Automated methods excel at scale but historically struggled with diversity

### Red Teaming Network (2023)
- Open call announced 2023, applications closed December 1, 2023
- Invites domain experts for ongoing model safety improvement

### Model-Specific Red Teaming Examples

| Model | Red Team Size | Duration | Focus Areas |
|-------|---------------|----------|-------------|
| GPT-4o | 100+ external experts | March-June 2024 | 45 languages, 29 countries |
| o1 | External cohort | Aug-Dec 2024 | Deceptive alignment, cyber, CBRN |
| Operator | 20+ countries, 24 languages | 2025 | Adversarial inputs, safety measures |

---

## 4. Preparedness Framework

### Initial Framework (December 2023)
- Risk assessment process for frontier models
- Four risk categories: **Persuasion, Cybersecurity, CBRN, Model Autonomy**
- Four risk levels: Low, Medium, High, Critical
- **Deployment rule**: Only post-mitigation "medium" or below can be deployed
- **Development rule**: Only post-mitigation "high" or below can continue development

### Updated Framework (April 2025)
- Streamlined to two capability thresholds:
  - **High capability**: Could amplify existing pathways to severe harm
  - **Critical capability**: Could introduce unprecedented new pathways
- Current focus areas:
  1. Long-range Autonomy
  2. Sandbagging (intentional underperformance)
  3. Autonomous Replication and Adaptation
  4. Undermining Safeguards
  5. Nuclear and Radiological

### Partnerships
- U.S. AI Safety Institute (US AISI)
- UK AI Security Institute (UK AISI)
- Pre-deployment evaluations conducted for o1 and subsequent models

---

## 5. Model Specification (Model Spec)

### Purpose
- Defines how OpenAI models should behave
- Complements usage policies and safety protocols
- Published under CC0 1.0 (public domain)

### Core Principles
1. Maximize helpfulness and freedom for users
2. Minimize harm
3. Human safety and human rights are paramount

### Version History (2025)
- **February 2025**: Initial public release
- **April 2025**: Update
- **September 2025**: Update
- **October 2025**: Update
- **December 2025**: Teen safety protections added

### Teen Safety Update (December 2025)
Four guiding commitments:
1. Put teen safety first
2. Promote real-world support
3. Treat teens like teens (not condescending, not as adults)
4. Extra caution on body image, disordered eating

---

## 6. System Cards and Safety Evaluations

### Published System Cards
| Model | Release Date | Key Safety Findings |
|-------|-------------|---------------------|
| GPT-4o | 2024 | Three categories Low, persuasion borderline Medium |
| o1 | Sept 2024 | Comprehensive deceptive alignment testing |
| o3-mini | 2025 | Preparedness evaluations included |
| o3/o4-mini | April 2025 | Joint Anthropic-OpenAI evaluation |
| GPT-5.1-Codex-Max | Nov 2025 | Agentic safety measures |
| GPT-5.2 | Dec 2025 | Latest safety documentation |

### Safety Evaluations Hub (May 2024)
- Centralized repository for safety evaluation methods
- Public transparency initiative

---

## 7. Scalable Oversight Research

### Core Approaches
1. **Recursive Reward Modeling (RRM)**: Train models to assist human evaluation
2. **Debate**: Adversarial agents expose logical inconsistencies for weak evaluators
3. **Iterated Amplification**: Recursive task decomposition for complex evaluation

### Current Status
- Debate and amplification remain active research areas
- Practical challenge: breaking all problems into simple subtasks is difficult
- Focus on novel human-AI interfaces for control, verification, auditing

---

## 8. Safety Committee and Governance (Post-May 2024)

### Safety Committee Formation (May 2024)
Formed after Superalignment dissolution to oversee safety processes:
- Sam Altman (CEO)
- Bret Taylor (Board Chair)
- John Schulman (Alignment Science Lead - until Aug 2024)
- Aleksander Madry (Head of Preparedness)
- Lilian Weng (Head of Safety Systems)
- Matt Knight (Security Chief)
- Jakub Pachocki (Chief Scientist)

Initial mandate: 90-day evaluation of processes and safeguards

### External Advisors
- Rob Joyce (former NSA cybersecurity official)
- John Carlin (former DOJ official)

---

## 9. External Validation and Industry Collaboration

### Anthropic-OpenAI Joint Evaluation (Summer 2025)
- Mutual evaluation of public models using in-house misalignment evaluations
- Focus areas: sycophancy, whistleblowing, self-preservation, misuse support
- **Finding**: o3 and o4-mini "aligned as well or better" than Anthropic models
- **Concern areas**: GPT-4o and GPT-4.1 showed concerning misuse behavior
- All models (except o3) struggled with sycophancy

### International AI Safety Report (2025)
- OpenAI contributed o3 early test results
- Participated in international frontier AI safety discussions

---

## 10. Key Personnel Transitions (2024-2025)

| Person | Former Role | Departure | New Position |
|--------|-------------|-----------|--------------|
| Ilya Sutskever | Co-founder, Chief Scientist | May 2024 | Safe Superintelligence Inc. |
| Jan Leike | Head of Alignment, Superalignment co-lead | May 2024 | Anthropic |
| John Schulman | Co-founder, Alignment Science Lead | Aug 2024 | Anthropic → Thinking Machines Lab (2025) |
| Miles Brundage | AGI Readiness Advisor | Oct 2024 | - |

---

## 11. Research Grants and Open Science

### Superalignment Fast Grants
- $10M grants program for weak-to-strong generalization research
- Targets graduate students, academics, independent researchers

### Open Source Releases
- PRM800K dataset (800K step-level feedback labels)
- Weak-to-strong generalization experiment code
- Model Spec (CC0 public domain)

---

## 12. Chain-of-Thought Monitoring (2024-2025)

### Reasoning Model Oversight
- Testing signal utility in agent chain-of-thoughts during training
- GPT-4o effective at monitoring for reward hacking in coding environments
- Hidden CoT provides opportunity to "read the mind" of reasoning models
- Assumes CoT is faithful and legible

### Paper: "Monitoring Reasoning Models for Misbehavior"
- Documents CoT monitoring approaches for frontier models
- Addresses risks of CoT-based oversight

---

## Summary Timeline

| Date | Event |
|------|-------|
| Mar 2022 | InstructGPT paper published |
| May 2023 | "Let's Verify Step by Step" (process supervision) |
| Jul 2023 | Superalignment team launched |
| Dec 2023 | Weak-to-strong generalization paper; Preparedness Framework beta |
| May 2024 | Superalignment dissolved; Safety Committee formed |
| Aug 2024 | John Schulman leaves for Anthropic |
| Oct 2024 | Miles Brundage leaves |
| Dec 2024 | Deliberative alignment paper |
| Feb 2025 | Model Spec public release |
| Apr 2025 | Preparedness Framework v2 |
| Summer 2025 | Anthropic-OpenAI joint evaluation |
| Dec 2025 | GPT-5.2 system card; Teen safety Model Spec update |

---

## Sources

- [OpenAI Safety & Responsibility](https://openai.com/safety/)
- [OpenAI Alignment Research Blog](https://alignment.openai.com/)
- [Introducing Superalignment](https://openai.com/index/introducing-superalignment/)
- [Weak-to-Strong Generalization](https://openai.com/index/weak-to-strong-generalization/)
- [Deliberative Alignment](https://openai.com/index/deliberative-alignment/)
- [Let's Verify Step by Step](https://openai.com/index/improving-mathematical-reasoning-with-process-supervision/)
- [OpenAI's Approach to External Red Teaming](https://arxiv.org/abs/2503.16431)
- [Preparedness Framework](https://cdn.openai.com/pdf/18a02b5d-6b67-4cec-ab64-68cdfbddebcd/preparedness-framework-v2.pdf)
- [Model Spec](https://model-spec.openai.com/)
- [GPT-4o System Card](https://openai.com/index/gpt-4o-system-card/)
- [OpenAI o1 System Card](https://openai.com/index/openai-o1-system-card/)
- [InstructGPT Paper (arXiv:2203.02155)](https://arxiv.org/abs/2203.02155)
- [Anthropic-OpenAI Joint Evaluation Findings](https://alignment.anthropic.com/2025/openai-findings/)
- [CNBC: OpenAI dissolves Superalignment team](https://www.cnbc.com/2024/05/17/openai-superalignment-sutskever-leike.html)
- [TechCrunch: John Schulman leaves for Anthropic](https://techcrunch.com/2024/08/05/openai-co-founder-leaves-for-anthropic/)
