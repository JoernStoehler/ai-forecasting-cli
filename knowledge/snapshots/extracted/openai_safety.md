# OpenAI Safety Research and Developments (2023-2025)

## Overview

OpenAI experienced significant turmoil in its AI safety efforts from 2023-2025, including the dissolution of its flagship Superalignment team, mass departures of safety researchers, internal conflicts around commercialization vs safety, and multiple governance restructurings.

---

## 1. Superalignment Team (July 2023 - May 2024)

### Formation and Mission
- **Announced:** July 2023
- **Co-leads:** Ilya Sutskever (Chief Scientist) and Jan Leike
- **Goal:** Solve the problem of aligning superintelligent AI safely within four years
- **Resources:** Promised 20% of OpenAI's compute allocation

OpenAI described superintelligence as "the most impactful technology humanity has ever invented" that "could lead to the disempowerment of humanity or even human extinction."

### Key Research: Weak-to-Strong Generalization

The team's major published research (December 2023) addressed a core superalignment challenge: how can humans supervise AI systems smarter than themselves?

**Key findings:**
- Studied whether small models can supervise large models as an analogy
- Found that strong models trained on weak model labels consistently outperform their weak supervisors
- When supervising GPT-4 with GPT-2-level supervision on NLP tasks, recovered performance between GPT-3 and GPT-3.5
- Implications: (1) naive RLHF could scale poorly to superhuman models, but (2) improved weak-to-strong generalization is feasible

### Dissolution (May 2024)

The Superalignment team was disbanded following the departures of both co-leads:
- The team had been "struggling for compute" according to Leike
- After Sutskever's departure from the board (post-Altman firing), the team lost its internal advocate for compute allocation
- OpenAI announced it would integrate superalignment work "more deeply across its research efforts" rather than maintain a standalone team
- John Schulman was expected to lead alignment efforts going forward

---

## 2. Preparedness Framework

### Version 1 (Beta) - December 2023

OpenAI published a framework for assessing risks from frontier models:

**Risk Categories:**
1. Persuasion
2. Cybersecurity
3. CBRN (chemical, biological, radiological, nuclear)
4. Model autonomy

**Governance Structure:**
- Dedicated Preparedness team led by Aleksander Madry
- Safety Advisory Group (SAG) evaluates evidence and recommends mitigations
- Models with post-mitigation "high" or "critical" risk cannot be deployed
- Models with "critical" pre-mitigation risk trigger security hardening

**Deployment Rules:**
- Only models with appropriately low post-mitigation risk scores can be deployed
- Critical-risk models would not be developed further

### Version 2 - April 2025

Updated framework with:
- Streamlined to two clear thresholds:
  - **High capability:** Could amplify existing pathways to severe harm
  - **Critical capability:** Could introduce unprecedented new pathways to severe harm
- Sharper focus on specific risks
- Stronger requirements for "sufficiently minimizing" risks
- Clearer operational guidance

**Current Focus Areas:**
- Biological and chemical capabilities reducing barriers to weapons creation
- Cybersecurity capabilities enabling scaled cyberattacks

### Reported Concerns

Employees reportedly felt pressured to rush safety evaluations for GPT-4o (codename "Scallion") in spring 2024, with release celebrations planned before the preparedness team completed safety assessments.

---

## 3. Key Departures

### Ilya Sutskever (May 14, 2024)

- **Role:** Co-founder, Chief Scientist, Superalignment co-lead
- **Background:** Board member who voted to fire Altman in November 2023; later publicly regretted that decision
- **Post-OpenAI:** Founded Safe Superintelligence Inc. (SSI) in June 2024 with Daniel Gross and Daniel Levy
- **Nobel connection:** Geoffrey Hinton stated he was "proud" his former student tried to fire Altman

**SSI Details:**
- Mission: Build safe superintelligence as sole focus
- Funding: $1B at $5B valuation (Sept 2024); $2B at $32B valuation (early 2025)
- Investors: Greenoaks, Andreessen Horowitz, Lightspeed, DST Global, Alphabet, Nvidia
- Sutskever became CEO in July 2025 after Daniel Gross departed

### Jan Leike (May 2024)

- **Role:** Superalignment co-lead, Head of Alignment
- **Joined OpenAI:** 2021 (previously at DeepMind)
- **Departure statement:** "Safety culture and processes have taken a backseat to shiny products"

**Criticisms posted on X:**
- "I gradually lost trust in OpenAI leadership"
- "Much more of our bandwidth should be spent getting ready for the next generations of models"
- "My team has been sailing against the wind... struggling for compute"
- Called for more focus on: security, monitoring, preparedness, safety, adversarial robustness, alignment, confidentiality, societal impact

**Post-OpenAI:** Joined Anthropic to lead team on scalable oversight, weak-to-strong generalization, and automated alignment research. Reports to Chief Science Officer Jared Kaplan.

**Recognition:** TIME 100 Most Influential in AI (2023, 2024)

### Daniel Kokotajlo (April 2024)

- **Role:** Governance team, GPT-4 adversarial tester
- **Departure reason:** "Lost confidence that [OpenAI] would behave responsibly around the time of AGI"
- **Financial sacrifice:** Forfeited 85% of family net worth to avoid signing non-disparagement agreement
- **Quote:** "I joined with substantial hope that OpenAI would rise to the occasion... It slowly became clear to many of us that this would not happen"

### William Saunders (February 2024)

- **Role:** Alignment team (became Superalignment team) since 2021
- **Tenure:** 3 years at OpenAI

### Other Notable Departures

Additional safety-focused departures in 2024:
- Leopold Aschenbrenner
- Cullen O'Keefe
- Pavel Izmailov

**Scale:** Of approximately 30 staffers working on AGI safety issues, only about 16 remained by August 2024 - nearly half the team gone.

---

## 4. Internal Conflicts

### November 2023 Board Crisis

**The Firing (November 17, 2023):**
- Board voted to remove Sam Altman as CEO
- Statement: "The board no longer has confidence in his ability to continue leading OpenAI"
- Ilya Sutskever delivered the news to Altman

**Board's Rationale (revealed May 2024 by Helen Toner):**
- Board not informed before ChatGPT launch (Nov 2022); learned via Twitter
- Altman didn't disclose he owned the OpenAI startup fund
- Toner: "For years, Sam had made it really difficult for the board... withholding information, misrepresenting things... in some cases outright lying"
- Allegations of "psychological abuse" from two executives with documentation
- Altman provided "inaccurate information about the small number of formal safety processes"

**Employee Revolt:**
- 745 of 770 employees signed letter threatening mass resignation
- Sutskever publicly apologized for his role
- Altman reinstated November 22, 2023
- Board members involved in firing stepped down

### Commercialization vs Safety Tension

Two competing tribes within OpenAI:
1. **Safety-first:** Serve humanity, not shareholders; original nonprofit mission
2. **Commercial:** Traditional Silicon Valley approach - use investor money to rapidly release products

Sources indicate Altman had been at odds with board members over "hasty commercialization" with board worried he wasn't taking AI risks seriously enough.

### SB 1047 Opposition (2024)

OpenAI opposed California's AI safety bill SB 1047:
- Former employees Kokotajlo and Saunders called this "disappointing but not surprising"
- They wrote: "Sam Altman, our former boss, has repeatedly called for AI regulation. Now, when actual regulation is on the table, he opposes it"
- Characterized OpenAI as in a "reckless" race for dominance

---

## 5. NDA and Whistleblower Controversy (2024)

### The Problem

OpenAI used restrictive exit agreements requiring:
- Lifetime non-disparagement clauses
- Keeping the NDA's existence secret
- Departing employees risked losing vested equity if they refused to sign

### SEC Complaint (July 2024)

Whistleblowers filed SEC complaint alleging illegal NDAs:
- Confidentiality requirements blocking disclosure to authorities
- Requirement to waive SEC whistleblower compensation
- Non-disparagement clauses without exemption for securities violations
- Need for company consent to disclose to federal authorities

### Response

**Sam Altman:** Said he was "very sorry" and "genuinely embarrassed"; claimed restrictive provisions "should never have been something we had"

**Congressional:** Senator Grassley stated OpenAI's policies "cast a chilling effect on whistleblowers' right to speak up"

**Legislative Impact:** Contributed to introduction of the AI Whistleblower Protection Act (AI WPA), bipartisan bill introduced by Sen. Grassley

---

## 6. Safety Governance Restructuring

### Safety and Security Committee (May 2024)

Formed after Superalignment dissolution:
- **Initial members:** Bret Taylor (Chair), Adam D'Angelo, Nicole Seligman, Sam Altman
- **Technical/policy experts:** Aleksander Madry (Preparedness), Lilian Weng (Safety Systems), John Schulman (Alignment Science), Matt Knight (Security), Jakub Pachocki (Chief Scientist)

### Independent Board Oversight (September 2024)

Restructured to remove CEO:
- Sam Altman removed from safety committee
- **New chair:** Zico Kolter (CMU ML Department Director)
- **Members:** Adam D'Angelo, Gen. Paul Nakasone, Nicole Seligman
- Authority to delay model releases

### Corporate Restructuring (October 2025)

- OpenAI Foundation (nonprofit) retains control of OpenAI Group (PBC)
- Safety and Security Committee under exclusive nonprofit control
- Committee can veto releases deemed unsafe even when internal thresholds allow release
- Delaware AG: "OpenAI committed to a governance structure... that requires primacy for safety and security"

---

## 7. Safety Research Publications

### System Cards
- GPT-4 System Card
- GPT-4o System Card
- OpenAI o1 System Card
- o3-mini
- GPT-4.5
- GPT-5.2-Codex System Card

### Key Research Areas
- **Safe-completions:** Alternative to refusal training; maximizes helpfulness while adhering to safety constraints
- **Open-weight LLM safety:** Research on worst-case frontier risks, adversarial misuse
- **Weak-to-strong generalization:** Core superalignment research

### Voluntary Commitments (July 2023)

OpenAI joined leading AI labs in voluntary commitments for safety, security, and trust, particularly focused on frontier risks ahead of the AI Safety Summit.

---

## Sources

- [CNBC - OpenAI dissolves Superalignment team](https://www.cnbc.com/2024/05/17/openai-superalignment-sutskever-leike.html)
- [Fortune - OpenAI 20% compute commitment never fulfilled](https://fortune.com/2024/05/21/openai-superalignment-20-compute-commitment-never-fulfilled-sutskever-leike-altman-brockman-murati/)
- [OpenAI - Introducing Superalignment](https://openai.com/index/introducing-superalignment/)
- [OpenAI - Weak-to-strong generalization](https://openai.com/index/weak-to-strong-generalization/)
- [OpenAI - Updated Preparedness Framework](https://openai.com/index/updating-our-preparedness-framework/)
- [OpenAI - Preparedness Framework Beta PDF](https://cdn.openai.com/openai-preparedness-framework-beta.pdf)
- [OpenAI - Safety and Security Committee](https://openai.com/index/openai-board-forms-safety-and-security-committee/)
- [Wikipedia - Removal of Sam Altman from OpenAI](https://en.wikipedia.org/wiki/Removal_of_Sam_Altman_from_OpenAI)
- [CNBC - Former board member explains Altman firing](https://www.cnbc.com/2024/05/29/former-openai-board-member-explains-why-ceo-sam-altman-was-fired.html)
- [TIME - Sam Altman leaving safety committee](https://time.com/7022026/sam-altman-safety-committee/)
- [CNBC - Jan Leike joins Anthropic](https://www.cnbc.com/2024/05/28/openai-safety-leader-jan-leike-joins-amazon-backed-anthropic.html)
- [Fortune - OpenAI AGI safety exodus](https://fortune.com/2024/08/26/openai-agi-safety-researchers-exodus/)
- [LessWrong - Sutskever and Leike resign](https://www.lesswrong.com/posts/JSWF2ZLt6YahyAauE/ilya-sutskever-and-jan-leike-resign-from-openai-updated)
- [CNBC - Ilya Sutskever announces SSI](https://www.cnbc.com/2024/06/19/openai-co-founder-ilya-sutskever-announces-safe-superintelligence.html)
- [TechCrunch - SSI $32B valuation](https://techcrunch.com/2025/04/12/openai-co-founder-ilya-sutskevers-safe-superintelligence-reportedly-valued-at-32b/)
- [TechCrunch - Whistleblowers accuse OpenAI of illegal NDAs](https://techcrunch.com/2024/07/13/whistleblowers-accuse-openai-of-illegally-restrictive-ndas/)
- [Washington Post - OpenAI safety risks whistleblower SEC](https://www.washingtonpost.com/technology/2024/07/13/openai-safety-risks-whistleblower-sec/)
- [TechCrunch - Former employees on SB 1047](https://techcrunch.com/2024/08/23/disappointed-but-not-surprised-former-employees-speak-on-openais-opposition-to-sb-1047/)
