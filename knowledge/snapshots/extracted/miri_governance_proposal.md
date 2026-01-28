# MIRI Governance Proposal: International Agreement to Prevent ASI

## Summary

This extract captures MIRI's proposed governance framework for preventing human extinction from artificial superintelligence. Given their x-risk model (see `agi_ruin_technical.md`), they argue that survival requires international coordination to halt dangerous AI development. This document describes what a survival scenario must include.

---

## The Strategic Landscape

### Four Trajectories for Advanced AI

MIRI's governance research identifies four possible paths:

| Trajectory | Description | MIRI Assessment |
|------------|-------------|-----------------|
| **Off-Switch and Halt** | Global coordination to restrict dangerous AI until safety assured | Preferred - only survival path |
| **US National Project** | American government-led race for superintelligence dominance | High extinction risk |
| **Light-Touch** | Current approach - minimal government intervention | Default extinction |
| **Sabotage Balance** | Nations maintain capability balance through mutual interference | Unstable, high risk |

### Why Governance Is Necessary

Given the technical arguments (AGI Ruin):
1. Alignment cannot be solved with current techniques before dangerous capabilities emerge
2. No single actor stopping development prevents others from continuing
3. First mover with unaligned superintelligence causes extinction for everyone
4. Therefore: coordinated halt is the only survival strategy

---

## The Proposed International Agreement

### Core Commitment

Parties agree to:
> "Not develop, deploy, or seek to develop or deploy artificial superintelligence" and to "not engage in or permit activities that materially advance toward ASI."

### Institutional Framework

**International Superintelligence Agency (ISIA)** with three bodies:

| Body | Composition | Function |
|------|-------------|----------|
| Conference of the Parties | All signatories | Set policy, adopt budgets |
| Executive Council | 15 members (5 permanent UNSC + 10 elected) | Approve inspections |
| Technical Secretariat | Director-General + staff | Implement verification, update definitions |

### Training Restrictions (FLOP Thresholds)

| Threshold | Requirement |
|-----------|-------------|
| >10^24 FLOP training | **Hard ban** - prohibited |
| >10^23 FLOP post-training | **Hard ban** - prohibited |
| 10^22 - 10^24 FLOP training | **Pre-approval required** from ISIA |
| <10^22 FLOP | Permitted (current safe applications) |

**Rationale:** Thresholds set below current frontier models to prevent dangerous capability advancement while preserving access to beneficial narrow AI.

### Hardware Consolidation

All AI chip clusters exceeding **16 H100-equivalents** (~$500,000 in 2025 hardware) must be:
- Located in ISIA-declared facilities
- Subject to international monitoring
- Inventoried and registered every 90 days
- Transferred only with ISIA observation

### Supply Chain Controls

| Control | Mechanism |
|---------|-----------|
| Production monitoring | ISIA oversight of chip fabrication facilities |
| Inter-party transfers | Presumed approved |
| Non-party transfers | Presumed denied, case-by-case approval |
| Manufacturing equipment | Sales to non-parties require approval |

### Verification Methods

The agreement proposes layered verification:
- In-person inspectors at declared facilities
- Tamper-proof cameras
- Power/thermal measurements
- On-chip hardware mechanisms
- Workload declarations
- Rerunning declared workloads for verification

### Enforcement

- Challenge inspections (modeled on Chemical Weapons Convention)
- Whistleblower protections
- Compliance procedures through Executive Council
- Detailed enforcement mechanisms in supplementary annexes

---

## Historical Precedents

The treaty framework draws explicitly from:

| Precedent | Relevant Mechanism |
|-----------|-------------------|
| **NPT** (Nuclear Non-Proliferation Treaty) | International monitoring of dangerous technology |
| **CWC** (Chemical Weapons Convention) | Challenge inspections, verification procedures |
| **INF Treaty** | Bilateral capability restrictions |
| **START Treaties** | Arms reduction with verification |
| **IAEA Safeguards** | International agency oversight model |

---

## Key Technical Governance Questions

MIRI's governance research agenda identifies ~400 research questions, including:

### Verification Feasibility
- Can high-performance chips be effectively monitored?
- What minimal security improvements make current chips verifiable?
- How to detect illicit training runs via power/thermal signatures?

### Threshold Calibration
- What FLOP thresholds prevent dangerous capabilities?
- How do thresholds need to update as algorithms improve?
- How to handle distributed training across jurisdictions?

### Enforcement Robustness
- Can a US-China led coalition enforce restrictions on non-parties?
- What detection capabilities exist for covert programs?
- How to handle breakout scenarios?

---

## The "Off-Switch" Concept

MIRI's minimum ask:

> "Install the 'off-switch' so that if, on some future day, [governments and labs] decide to shut it all down, they will be able to do so."

This means establishing in advance:
1. International AI compute governance frameworks
2. Controls sufficient for halting dangerous AI development
3. Streamlined functional processes for rapid implementation

Even if policymakers don't halt development today, the infrastructure should exist to enable halt if they later choose to.

---

## Coalition Dynamics

### Why US-China Leadership Is Essential

The proposal centers on a US-China led coalition because:
- Together they control the vast majority of frontier AI capability
- Advanced chip manufacturing is highly concentrated (TSMC, Samsung, Intel)
- Cloud compute is concentrated in few providers
- Neither can safely "win" an uncoordinated race

### Dealing with Non-Parties

A coalition controlling advanced chips, fabs, and cloud access can:
- **Deter** illicit programs through credible threat of detection
- **Detect** violations through supply chain monitoring
- **Disrupt** non-compliant programs if necessary

Export controls + verification + do-not-assist rules create enforcement leverage.

---

## From the Book: Specific Policy Positions

### GPU Monitoring Threshold
> "It should be illegal to own more than eight of the most powerful GPUs available in 2024 without international monitoring."

(Note: Frontier training runs today use tens of thousands of GPUs)

### Scope of Halt
> "Shut down any and all AI research and development that could result in superintelligence."

### Exceptions
Narrow AI systems like AlphaFold that demonstrably cannot threaten humanity may continue.

---

## Why This Is Hard

### Political Economy
- Policymakers deal in compromise; existential risk requires absolute restrictions
- AI industry has substantial lobbying power
- National security concerns push toward racing rather than halting
- Public understanding of technical risk is limited

### International Coordination
- US-China trust deficit is severe
- Verification requires unprecedented access
- First-mover temptation creates prisoner's dilemma
- Non-party states could provide sanctuary

### Technical Uncertainty
- Exactly when capabilities become dangerous is uncertain
- Thresholds must be conservative but not unnecessarily restrictive
- Algorithmic progress makes compute thresholds a moving target

---

## MIRI's Theory of Change

1. **Public understanding** of extinction risk must become widespread
2. **Elite opinion** must shift toward recognizing this as serious
3. **Political will** for unprecedented coordination must develop
4. **Infrastructure** for verification and enforcement must be built
5. **International agreement** must be negotiated and implemented

Current MIRI strategy focuses on steps 1-2 (communications, book) while Technical Governance Team works on steps 4-5 (infrastructure research).

---

## Sources

- [MIRI Technical Governance Team](https://techgov.intelligence.org/)
- [An International Agreement to Prevent the Premature Creation of ASI (arXiv:2511.10783)](https://arxiv.org/abs/2511.10783)
- [MIRI TGT Research Page](https://techgov.intelligence.org/research)
- [A Tentative Draft of a Treaty, with Annotations](https://ifanyonebuildsit.com/treaty)
- [MIRI 2024 Communications Strategy](https://intelligence.org/2024/05/29/miri-2024-communications-strategy/)
- [Considerations for Setting FLOP Thresholds](https://techgov.intelligence.org/blog/considerations-for-setting-the-flop-thresholds-in-our-example-international-ai-agreement)
- [AI Governance to Avoid Extinction (arxiv)](https://arxiv.org/html/2505.04592v1)
- [LessWrong: New Report on International Agreement](https://www.lesswrong.com/posts/FA6M8MeQuQJxZyzeq/new-report-an-international-agreement-to-prevent-the)
