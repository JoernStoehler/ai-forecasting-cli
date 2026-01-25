# Google DeepMind Safety Research 2023-2025

## Overview

Google DeepMind has significantly expanded its AI safety efforts during 2023-2025, establishing formal safety governance structures, publishing major frameworks, and growing its dedicated safety team. This document covers alignment work, Gemini safety measures, responsible AI initiatives, key papers, team changes, and safety commitments.

---

## 1. Alignment Work

### AGI Safety & Alignment Team

The main team working on technical approaches to existential risk from AI systems has evolved into the **AGI Safety & Alignment team**, which includes:

- **AGI Alignment**: Subteams for mechanistic interpretability and scalable oversight
- **Frontier Safety**: Developing and running dangerous capability evaluations, implementing the Frontier Safety Framework

**Research Focus Areas (2023-2024):**
1. **Amplified Oversight**: Enabling the right learning signal for aligning models to prevent catastrophic risks
2. **Frontier Safety**: Analyzing whether models are capable of posing catastrophic risks
3. **Mechanistic Interpretability**: Potential enabler for both frontier safety and alignment goals

### Misalignment Strategy

DeepMind's April 2025 AGI safety paper outlines two lines of defense against misalignment:
1. **Model-level mitigations**: Amplified oversight and robust training to build aligned models
2. **System-level security**: Monitoring and access control to mitigate harm even if the model is misaligned

Techniques from interpretability, uncertainty estimation, and safer design patterns enhance these mitigations.

### Deceptive Alignment

DeepMind has taken an "industry-leading approach" to proactively addressing deceptive alignment risks -- the risk of an autonomous system deliberately undermining human control. Monitoring involves using AI systems to detect actions that don't align with goals.

---

## 2. Gemini Safety

### Security Safeguards

DeepMind employs **"defense-in-depth"** for Gemini protection:
- Model hardening
- Input/output checks
- System-level guardrails

A white paper (published 2025) outlines how Gemini 2.5 is their "most secure model family to date."

### Automated Red Teaming (ART)

Core to their security strategy:
- Internal Gemini team constantly attacks Gemini in realistic ways to uncover security weaknesses
- Significantly increased protection rate against indirect prompt injection attacks during tool-use
- Model fine-tuned on large datasets of realistic scenarios where ART generates effective indirect prompt injections

### API Safety Features

The Gemini API provides:
- Built-in safety filters for toxic language, hate speech
- Focus on inclusiveness and avoidance of stereotypes
- Adjustable safety settings across 4 dimensions of harm

### Agentic AI Privacy

As AI becomes more agentic, DeepMind invests in:
- Privacy-preserving infrastructure
- Models adapted with privacy techniques
- Goal: unlock advanced capabilities without sacrificing security, privacy, and trust

---

## 3. Responsible AI Initiatives

### Governance Structures

**Responsibility and Safety Council (RSC)**
- Co-chaired by COO Lila Ibrahim and VP Helen King
- Evaluates research, projects, and collaborations against AI Principles

**AGI Safety Council**
- Led by Co-Founder and Chief AGI Scientist Shane Legg
- Works to safeguard processes, systems, and research against extreme risks from AGI

### AI Principles Update (2024)

Three core tenets:
1. Bold Innovation
2. Responsible Development and Deployment
3. Collaborative Progress

### 2024 Responsible AI Progress Report (Released February 2025)

Details advancements in:
- AI governance
- Risk management
- Safety measures

### Industry Collaboration

**Frontier Model Forum (2023)**
- Cross-industry initiative established by DeepMind with other leading labs
- Ensures safe and responsible development of frontier AI models
- Collaborates with Partnership on AI

**Bug Bounty Program**
- Collaborates with security research community across 68 countries
- In 2023: Awarded $10 million to 600+ researchers

---

## 4. Key Papers and Publications

### Major Publication: "An Approach to Technical AGI Safety and Security" (April 2025)

**Authors**: Rohin Shah and 29 co-authors
**Length**: ~80,000 words (145 pages)
**arXiv**: https://arxiv.org/abs/2504.01849

**Key findings:**
- Addresses AGI "at least as capable as humans at most cognitive tasks"
- Forecasts AGI could arrive by 2030
- Warns of "severe harm" that can "permanently destroy humanity" without safeguards

**Four risk categories identified:**
1. **Misuse**: Users intentionally cause harm
2. **Misalignment**: AI knowingly acts against developer intent
3. **Mistakes**: Unintentional harmful outputs
4. **Structural risks**: Harms from multi-agent dynamics

**Caveat**: The paper explicitly states it is "a roadmap rather than a solution, as there remain many open research problems to address."

### Notable Research Papers

| Paper | Authors | Publication | Notes |
|-------|---------|-------------|-------|
| "Detecting hallucinations in large language models using semantic entropy" | Sebastian Farquhar (lead) | Nature | Explores how model output consistency predicts false answers |
| Causal world models for agent robustness | DeepMind team | ICLR 2024 | Honorable Mention for Best Paper |

### Mechanistic Interpretability Tools

**Gemma Scope (July 2024)**
- Released by DeepMind's mechanistic interpretability team (led by Neel Nanda)
- Tool to help researchers understand what happens when AI generates output
- Gemma and autoencoders are open-source
- Partnered with Neuronpedia platform for demos

**Tracr (2023)**
- TRAnsformer Compiler for RASP
- Translates programs into neural network models
- Intended for mechanistic interpretability research

**2025 Development**: DeepMind researchers announced they were deprioritizing work on sparse autoencoders (SAEs) after disappointing results -- SAEs underperformed simple baselines on detecting harmful intent in user inputs.

---

## 5. Team Changes

### Leadership Structure

**AGI Safety & Alignment Leadership Team:**
- **Anca Dragan** - Head of AI Safety and Alignment (named February 2024; former UC Berkeley EECS Associate Professor)
- **Rohin Shah** - Research lead
- **Allan Dafoe** - Frontier Safety
- **Dave Orr** - Operations/coordination
- **Shane Legg** - Executive Sponsor (DeepMind Co-Founder & Chief AGI Scientist)

### Team Growth

The safety team has grown significantly:
- 39% growth in one year
- 37% growth the following year
- Active hiring continues (as of late 2024)

### Notable Departures

**Geoffrey Hinton (May 2023)**
- "Godfather of AI" resigned from Google
- Left to warn about AI risks
- Sparked broader "talent migration" -- reportedly 142 key AI researchers left Google's AI teams in subsequent months

**Employee Whistleblower Letter (June 2024)**
- 13 employees from OpenAI and DeepMind signed letter "A Right to Warn about Advanced Artificial Intelligence"
- 2 signatories from Google DeepMind
- Alleged companies prioritize financial gains while avoiding oversight

**Broader Talent Exodus**
- 16 former DeepMinders launched their own ventures in 12 months vs. 7 the previous year
- Some employees cite uncertainty about whether research projects survive "productization" push
- "Morale was low among some people more on the frontier research side" -- former 7-year employee

### Non-Compete Concerns (2025)

Google DeepMind enforces non-compete clauses extending up to 12 months with continued salary ("paid garden leave"). Some former employees describe this as an "abuse of power."

---

## 6. Safety Commitments

### Frontier Safety Framework

**Version History:**
- v1: Introduced 2024
- v2: Updated based on collaboration with industry, academia, government
- v3: Published 2025 -- "most comprehensive approach yet"

**Key Components:**

1. **Critical Capability Levels (CCLs)**: Capability thresholds where frontier AI may pose heightened risk of severe harm absent mitigations

2. **Recommendations for Heightened Security**: Identify where strongest efforts to curb exfiltration risk are needed

3. **Deployment Mitigations Procedure**: Preventing misuse of critical capabilities

4. **Deceptive Alignment Risk**: Addressing risk of autonomous systems deliberately undermining human control

5. **Harmful Manipulation CCL (2025)**: New capability level for AI models with powerful manipulative capabilities that could systematically change beliefs

### Seoul Frontier AI Safety Commitments (February 2024)

At the UK-South Korea AI summit, Google signed commitments to:
- Publicly report models' capabilities and risk assessments
- Disclose whether outside organizations (e.g., government AI safety institutes) were involved in testing

### UK AI Security Institute Partnership

- Partnership since November 2023 (AISI inception)
- Committed to testing most capable models
- Goal: Equip governments, industry, and society with scientific understanding of AI risks

### 2025 Goals

By end of 2025, the team aims to:
- Publish a GDM roadmap for AGI safety extending beyond current Frontier Safety Framework capabilities
- Draft roadmap already developed internally for research planning

---

## 7. Controversies

### Gemini 2.5 Pro Safety Report Delay (August 2025)

**Incident**: 60 UK lawmakers signed an open letter accusing Google DeepMind of violating AI safety commitments with Gemini 2.5 Pro release.

**Issue**: When released in March 2025, the company failed to publish a model card detailing key information about testing and construction.

**Google DeepMind Response**: Company stands by "transparent and testing and reporting processes" and claims to fulfill Seoul Frontier AI Safety Commitments. Models undergo "rigorous safety checks, including by UK AISI and other third-party testers."

---

## Sources

- [AGI Safety and Alignment at Google DeepMind - Alignment Forum](https://www.alignmentforum.org/posts/79BPxvSsjzBkiSyTq/agi-safety-and-alignment-at-google-deepmind-a-summary-of)
- [Taking a responsible path to AGI - Google DeepMind](https://deepmind.google/blog/taking-a-responsible-path-to-agi/)
- [DeepMind Safety Research - Medium](https://deepmindsafetyresearch.medium.com/agi-safety-and-alignment-at-google-deepmind-a-summary-of-recent-work-8e600aca582a)
- [An Approach to Technical AGI Safety and Security - arXiv](https://arxiv.org/abs/2504.01849)
- [Introducing the Frontier Safety Framework - Google DeepMind](https://deepmind.google/discover/blog/introducing-the-frontier-safety-framework/)
- [Updating the Frontier Safety Framework - Google DeepMind](https://deepmind.google/blog/updating-the-frontier-safety-framework/)
- [Strengthening the Frontier Safety Framework - Google DeepMind](https://deepmind.google/blog/strengthening-our-frontier-safety-framework/)
- [Responsibility & Safety - Google DeepMind](https://deepmind.google/responsibility-and-safety/)
- [Advancing Gemini's Security Safeguards - Google DeepMind](https://deepmind.google/blog/advancing-geminis-security-safeguards/)
- [Responsible AI: 2024 Report - Google Blog](https://blog.google/innovation-and-ai/products/responsible-ai-2024-report-ongoing-work/)
- [Google DeepMind releases paper on AGI safety - Google Blog](https://blog.google/technology/google-deepmind/agi-safety-paper/)
- [Anca Dragan named Head of AI Safety - UC Berkeley EECS](https://eecs.berkeley.edu/news/anca-dragan-named-head-of-ai-safety-and-alignment-at-google-deepmind/)
- [UK Lawmakers Accuse Google of Breaking AI Safety Pledge - Time](https://time.com/7313320/google-deepmind-gemini-ai-safety-pledge/)
- [Employees Say OpenAI and Google DeepMind Hiding Dangers - Time](https://time.com/6985504/openai-google-deepmind-employees-letter/)
- [DeepMind's new way to look inside AI's mind - MIT Technology Review](https://www.technologyreview.com/2024/11/14/1106871/google-deepmind-has-a-new-way-to-look-inside-an-ais-mind/)
- [Why top AI talent is leaving DeepMind - Sifted](https://sifted.eu/articles/deepmind-talent)
- [Google DeepMind garden leave concerns - HR Grapevine](https://www.hrgrapevine.com/us/content/article/2025-04-10-google-deepmind-garden-leave-sparks-debate-around-employee-mobility)

---

*Last updated: January 2025*
