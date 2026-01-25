# AI Lab Safety Commitments & Integrity Incidents

Source: AI Lab Watch (ailabwatch.org)
Downloaded: 2026-01-25
Note: Site no longer actively maintained as of September 2025; historical data preserved

---

## Safety Commitments Timeline

### White House Voluntary Commitments (2023-2024)

**July 2023 (Initial)**
- **Companies:** Amazon, Anthropic, Google, Inflection, Meta, Microsoft, OpenAI
- **Commitments:**
  - Red-teaming for misuse, societal risks, and national security concerns
  - AI safety research including interpretability and robustness
  - Information sharing on dangerous capabilities and safeguards
  - Cybersecurity and insider threat protections for model weights
  - Bug bounty programs for vulnerability disclosure
  - Public reporting on model capabilities, limitations, and safety evaluations

**September 2023 (Expansion)**
- **Additional companies:** Adobe, Cohere, IBM, Nvidia, Palantir, Salesforce, Scale AI, Stability AI

**July 2024**
- **Additional company:** Apple

**Status Assessment:**
- Red-teaming/reporting commitments: Technically met, varying quality
- Bug bounty commitments: Partially met
- Information sharing: Limited transparency
- Model weight security: Limited transparency

---

### AI Seoul Summit (May 2024)

**Commitment:** 16 companies pledged to establish responsible scaling policies by February 2025

**Status:** "Many did so" per METR tracking

---

### Company-Specific Commitments

#### Anthropic

| Date | Commitment | Status |
|------|------------|--------|
| Sep 2023 | Responsible Scaling Policy (RSP) | Revised Oct 2024 with weaker pre-commitment structure |
| Ongoing | CEO implied commitment to "not meaningfully advance the frontier with a launch" | Unclear timeline; Claude 3 release caused confusion |
| Ongoing | Non-publication of capabilities research to avoid acceleration | Active |
| 2024-2025 | Long-Term Benefit Trust governance structure | Established; shareholder override provisions exist |

#### OpenAI

| Date | Commitment | Status |
|------|------------|--------|
| Jul 2023 | 20% of compute for superintelligence alignment over 4 years | **Unfulfilled** - Superalignment team dissolved May 2024 |
| Feb 2023 | Independent audits before releasing new systems | **Removed** April 2025 without changelog notation |
| 2023 | Superalignment team establishment | **Dissolved** May 2024 |

#### Microsoft

| Date | Commitment | Status |
|------|------------|--------|
| Jul 2023 | White House voluntary commitments | Red-teaming for undesired content only (not dangerous capabilities) |
| Oct 2023 | Deployment Safety Board with capability thresholds | GPT-4 tested without DSB notification |

#### xAI

| Date | Commitment | Status |
|------|------------|--------|
| Feb 2025 | Draft Risk Management Framework | **Violated same week** - deployed model violating own RMF |
| Feb 2025 | 3-month timeline to final RMF | **6-month delay** - final released Aug 2025 |

---

## Integrity Incidents Timeline

### OpenAI

| Date | Incident | Category |
|------|----------|----------|
| Nov 2023 | Board fired Sam Altman for lying and manipulation; used Helen Toner's research as pretext for her removal | Governance/Leadership Ethics |
| 2023-2024 | Required departing staff to sign NDAs preventing criticism; threatened vested equity; misrepresented timeline (7 days vs 60 days) | Employment Ethics/Transparency |
| 2024 | Denied compute promised to Superalignment team; recruited based on commitment but failed delivery | Safety/Resource Allocation |
| 2024 | Fired Leopold Aschenbrenner allegedly for sharing internal security memo with board | Retaliation/Whistleblower Protection |
| ~2023 (disclosed 2024) | Major internal messaging hack unreported to government; took over a year to emerge | Security/Transparency Failure |

### Microsoft

| Date | Incident | Category |
|------|----------|----------|
| 2023 | Deployed GPT-4 as test without notifying Deployment Safety Board; initially denied occurrence | Safety Process Violation |
| 2023 | Claimed White House commitment compliance but only conducted red-teaming for undesired content, not dangerous capabilities | Safety/Commitment Non-Compliance |

### xAI

| Date | Incident | Category |
|------|----------|----------|
| Feb-Aug 2025 | Published draft RMF; deployed model violating RMF same week; delayed final framework 6 months | Safety Framework/Transparency |
| Apr-May 2025 | Allegedly misrepresented datacenter power generation claims to communities | Community Relations/Honesty |

### Anthropic

| Date | Incident | Category |
|------|----------|----------|
| ~2023 | Leadership suggested commitment to not push model frontier; later released Claude 3 creating confusion | Strategic Transparency |
| 2024 | Used non-disparagement clauses in severance; NDAs hid existence of terms; acknowledged conflict with mission | Employment Ethics |

### Meta

| Date | Incident | Category |
|------|----------|----------|
| ~2023 | Attempted to conceal LibGen training data use in legal proceedings | Transparency/Research Ethics |

---

## Key Observations

### Commitment Tracking Patterns

1. **Commitment erosion:** Initial commitments often revised or abandoned (OpenAI Superalignment, Anthropic RSP revisions)
2. **Transparency gaps:** Security practices and information sharing poorly documented
3. **Enforcement absence:** No external accountability for broken commitments
4. **Process violations:** Safety boards and review processes bypassed (Microsoft DSB)

### X-Risk Implications

| Finding | Implication for X-Risk Modeling |
|---------|--------------------------------|
| Safety testing time shrank from months to days (FT, Apr 2024) | Race dynamics accelerating, less time for detection |
| Only 3 of 7 major firms do substantive dangerous capability testing | Most labs not systematically looking for dangerous capabilities |
| Superalignment team dissolved after 20% compute commitment | Long-term safety research deprioritized under competitive pressure |
| OpenAI hack unreported for 1+ year | Security incidents may be significantly underreported |
| xAI violated own RMF same week as publishing | Self-governance mechanisms may be for optics only |

---

## Sources

- [AI Lab Watch - Commitments](https://ailabwatch.org/resources/commitments)
- [AI Lab Watch - Integrity Incidents](https://ailabwatch.org/resources/integrity)
- [METR - Common Elements of Safety Policies](https://metr.org/common-elements)
