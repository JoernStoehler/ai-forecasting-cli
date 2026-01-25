# Major Cyber Attacks and Cyber Warfare 2020-2025

## State-Sponsored Attacks

### Russian Operations

**SolarWinds Supply Chain Attack (2019-2020)**
- **September 2019**: Russian Foreign Intelligence Service (SVR) first accessed SolarWinds network
- **February 20, 2020**: SUNBURST malware deployed into Orion software update
- **December 8, 2020**: FireEye discovered they were victims of a nation-state attack
- **December 13, 2020**: CISA released emergency directive for federal agencies
- **January 5, 2021**: US intelligence formally accused Russia
- **April 15, 2021**: US expelled 10 Russian diplomats and imposed sanctions
- **Impact**: ~18,000 customers received compromised software; federal agencies including Treasury, Commerce, Homeland Security, and State Department breached
- **Attribution**: Russian Foreign Intelligence Service (SVR)

**NotPetya Attack (June 2017)**
- **June 27, 2017**: NotPetya malware spread across Ukraine via MeDoc accounting software update
- Used EternalBlue exploit (leaked NSA tool)
- Actually a destructive wiper disguised as ransomware - no decryption possible
- **Impact**: $10+ billion in damages (White House estimate); 80% of infections in Ukraine
- Affected Maersk (20% of global shipping), FedEx, Merck
- Ukraine's Chernobyl radiation monitoring went offline
- **October 2020**: US indicted 6 Russian GRU officers (Sandworm group)

**Ukraine Cyber Warfare (2022-2024)**
- **February 23, 2022**: GRU launched data-wiping attacks one day before invasion
- **February 24, 2022**: Viasat satellite attack at 3:02 AM, one hour before ground invasion
- **October 10, 2022**: Sandworm attacked Ukrainian power grid, causing nationwide outage synchronized with missile strikes
- **December 12, 2023**: Kyivstar (largest mobile carrier) attack wiped nearly all systems, disabled 40% of infrastructure
- **2024**: Russian cyberattacks on Ukraine surged 70% (4,315 incidents targeting government, energy, defense)

### Chinese Operations

**Microsoft Exchange Server Hack (January-March 2021)**
- **January 3, 2021**: Hafnium began exploiting zero-day vulnerabilities in Exchange Server
- **March 2, 2021**: Microsoft released emergency patches
- **Impact**: ~250,000 servers compromised globally; 30,000 US organizations, 7,000 UK servers
- European Banking Authority, Norwegian Parliament breached
- **July 19, 2021**: US, UK, EU, NATO formally attributed to China's Ministry of State Security
- **Attribution**: Hafnium (Silk Typhoon) - Chinese state-sponsored APT

**Volt Typhoon Critical Infrastructure Campaign (2021-2024)**
- **Active since mid-2021**: Targeting US critical infrastructure for pre-positioning
- **May 24, 2023**: Microsoft publicly disclosed campaign
- Targeted: communications, manufacturing, utilities, transportation, maritime, government, IT, education
- Uses "living-off-the-land" techniques via compromised SOHO routers
- **January 2024**: FBI disrupted botnet by removing malware from US routers
- **January 31, 2024**: FBI Director Wray called it "the defining threat of our generation"
- **March 25, 2024**: US and UK imposed sanctions on Chinese hackers
- Maintained access to some victim networks for 5+ years

**Salt Typhoon Telecom Breach (2024)**
- **September 2024**: First reports emerged of severe telecom compromise
- Breached 9 US telecom companies: AT&T, Verizon, T-Mobile, Spectrum, Lumen, others
- Accessed metadata (call/text timestamps, phone numbers) of 1+ million users
- Obtained audio recordings of calls from Trump, JD Vance, Harris campaign staff
- Gained access to "lawful intercept" wiretap backdoors
- **December 30, 2024**: AT&T and Verizon announced hackers ejected from networks
- **January 17, 2025**: Treasury sanctioned Sichuan Juxinhe Network Technology Co.
- Called "worst telecom hack in our nation's history" by Anne Neuberger

**Other Chinese Campaigns (2024-2025)**
- **July 2025**: Chinese hackers exploited SharePoint vulnerabilities to breach US government agencies
- **2024**: Attacks on Taiwan doubled to 2.4 million daily attempts
- APT groups: Linen Typhoon (APT27), Violet Typhoon (APT31) active

---

## Major Ransomware Attacks

### Colonial Pipeline (May 2021)
- **May 7, 2021**: DarkSide ransomware group attacked Colonial Pipeline via compromised VPN password
- Colonial provides 45% of East Coast fuel
- Pipeline shutdown: May 7-12, 2021
- Stole 100 GB of data in two hours
- **Impact**: Fuel shortages, panic buying, price spike to 2014 highs
- Federal emergency declared for 17 states + DC
- **Ransom**: $4.4 million (75 Bitcoin) paid within hours
- **June 7, 2021**: DOJ recovered 64 bitcoins (~$2.4M)
- Led to Biden's Executive Order on Improving Nation's Cybersecurity

### Kaseya VSA Attack (July 2021)
- **July 2, 2021**: REvil exploited zero-day in Kaseya VSA (CVE-2021-30116)
- Supply chain attack through MSP software
- **Impact**: 800-1,500 businesses affected; Coop Sweden closed ~800 stores
- **Ransom demand**: $70 million for universal decryptor
- **July 23, 2021**: Kaseya received decryptor from unnamed third party
- **October 8, 2021**: Ukrainian national Yaroslav Vasinskyi arrested in Poland
- DIVD had warned Kaseya of vulnerabilities months before attack

### MOVEit Breach (May-June 2023)
- **May 27, 2023**: Cl0p began exploiting SQL injection zero-day (CVE-2023-34362)
- **May 31, 2023**: Progress Software disclosed vulnerability
- **June 5, 2023**: Cl0p publicly claimed responsibility
- **Impact**: 2,700+ organizations breached; 93.3 million individuals' data exposed
- Victims: BBC, British Airways, US Department of Energy, Louisiana/Oregon DMV
- Notable for abandoning encryption - pure data extortion
- **Attribution**: Cl0p (Russian-affiliated ransomware gang)

### Change Healthcare (2024)
- ALPHV/BlackCat ransomware attack
- **Impact**: Largest healthcare data breach in history; 192.7 million individuals affected
- Confirmed in 2025

### UK Healthcare (June 2024)
- Ransomware attack on blood testing company
- 7 London hospitals suffered serious disruption
- 800+ planned operations rearranged
- Blood transfusions cancelled

### UK Retailers Campaign (2025)
- Coordinated ransomware attacks on Marks & Spencer, Co-op, Harrods
- M&S: Crippled IT infrastructure, online orders suspended for weeks
- M&S market value dropped 700+ million GBP

### Jaguar Land Rover (August 2025)
- Most economically damaging UK cyber incident in history
- **Cost**: 1.9 billion GBP estimated
- Production halted for 5 weeks
- 5,000+ businesses affected

### St. Paul, Minnesota (July 2025)
- Interlock ransomware group
- City declared state of emergency
- City hall offline 2+ weeks

---

## Critical Infrastructure Attacks

### Power Grid Attacks on Ukraine
- **December 2015**: First cyberattack to successfully take down power grid
- 230,000 customers lost power for 6 hours
- **December 2016**: Attack cut 1/5 of Kyiv's power consumption for 1 hour
- **October 2022**: Sandworm attack caused nationwide outage
- Power outage synchronized with mass missile strikes
- Average Ukrainian household: 5 cumulative weeks without electricity (Oct-Dec 2022)
- 41/94 high-voltage substations damaged or destroyed
- Generation capacity fell from 37.6 GW to 13.6 GW

### Telecommunications
- **December 2023**: Kyivstar (Ukraine) - 40% infrastructure disabled
- **2024**: Salt Typhoon compromised 9 major US telecoms

### Water Infrastructure
- **December 2025**: Romania's national water authority - 1,000 computers offline via BitLocker ransomware

### 2025 Critical Infrastructure Statistics
- 4,701 ransomware incidents globally (Jan-Sep 2025), up from 3,219 in 2024
- 50% (2,332 attacks) targeted critical infrastructure sectors
- 34% year-over-year increase
- Manufacturing sector: 61% surge (520 to 838 incidents)
- 45 new ransomware groups observed; 85 total active threat actors

---

## AI-Enabled Cyber Attacks

### AI-Enhanced Phishing (2024-2025)
- 202% increase in phishing emails (H2 2024)
- 703% increase in credential phishing (H2 2024)
- 82.6% of phishing emails now use AI technology
- 78% of people open AI-generated phishing emails
- 21% click on malicious content
- 46% rise in AI-generated phishing content (Microsoft Cyber Signals 2025)
- 25% increase in messages bypassing traditional filters (SlashNext)

### Voice Cloning and Deepfakes
- 442% increase in voice phishing attacks (2023-2024)
- Q1 2025: 179 deepfake incidents (surpassed all 2024 by 19%)
- Deepfakes now 6.5% of all fraud attacks (2,137% increase from 2022)
- **January 2024**: Hong Kong finance firm lost $25 million to deepfake CFO impersonation
- **April 2024**: LastPass employee targeted by AI voice clone of CEO (unsuccessful)
- Q1 2025: $200+ million in deepfake-enabled fraud losses

### AI-Powered Malware
- 41% of ransomware families include AI components for adaptive payload delivery (2025)
- AI malware can adapt in real-time, analyzing security measures
- **November 13, 2025**: Anthropic reported first documented large-scale autonomous AI cyberattack

### Overall AI Attack Trends (2025)
- 47% global increase in AI-enabled cyber attacks
- Average AI-powered data breach cost: $5.72 million (+13% YoY)
- 78% of CISOs report "significant impact" from AI-powered threats
- 86% of cyber leaders experienced at least one AI-related incident
- 87% of security professionals face AI-driven threats

---

## Key Threat Groups

### Russian
- **Sandworm (GRU Unit 74455)**: NotPetya, Ukraine power grid attacks
- **APT29/Cozy Bear (SVR)**: SolarWinds
- **DarkSide**: Colonial Pipeline
- **REvil/Sodinokibi**: Kaseya, supply chain attacks
- **Cl0p/TA505**: MOVEit breach

### Chinese
- **Hafnium/Silk Typhoon (MSS)**: Microsoft Exchange
- **Volt Typhoon**: US critical infrastructure pre-positioning
- **Salt Typhoon (MSS)**: US telecom espionage
- **Linen Typhoon (APT27)**: SharePoint exploits
- **Violet Typhoon (APT31)**: Government targeting

---

## Policy and Regulatory Responses

### US Government Actions
- **May 2021**: Biden Executive Order on Improving Nation's Cybersecurity
- **2021**: Creation of Cyber Safety Review Board
- **January 2024**: FBI disrupted Volt Typhoon botnet
- **2024-2025**: Sanctions against Chinese and Russian entities
- **2025**: FCC proposed mandatory cybersecurity requirements for telecoms

### International Coordination
- **April 2021**: US expelled Russian diplomats, sanctioned 32 individuals/entities
- **July 2021**: US, UK, EU, NATO jointly attributed Exchange hack to China
- **March 2024**: US/UK sanctions on Chinese infrastructure hackers
- **May 2025**: US, UK, France, Germany advisories on Russian cyber campaigns

---

## Sources

- [CSIS Significant Cyber Incidents](https://www.csis.org/programs/strategic-technologies-program/significant-cyber-incidents)
- [CISA Official Alerts](https://www.cisa.gov/stopransomware/official-alerts-statements-cisa)
- [NPR - SolarWinds Hack](https://www.npr.org/2021/04/16/985439655/a-worst-nightmare-cyberattack-the-untold-story-of-the-solarwinds-hack)
- [CISA - Colonial Pipeline Response](https://www.cisa.gov/news-events/news/attack-colonial-pipeline-what-weve-learned-what-weve-done-over-past-two-years)
- [Microsoft - Volt Typhoon](https://www.microsoft.com/en-us/security/blog/2023/05/24/volt-typhoon-targets-us-critical-infrastructure-with-living-off-the-land-techniques/)
- [CISA - Volt Typhoon Advisory](https://www.cisa.gov/news-events/cybersecurity-advisories/aa24-038a)
- [Salt Typhoon - Wikipedia](https://en.wikipedia.org/wiki/Salt_Typhoon)
- [Washington Post - Salt Typhoon](https://www.washingtonpost.com/national-security/2024/10/06/salt-typhoon-china-espionage-telecom/)
- [CISA - MOVEit Vulnerability](https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-158a)
- [Stanford FSI - Russian Cyber Operations Ukraine](https://fsi.stanford.edu/sipr/russian-cyber-operations-against-ukrainian-critical-infrastructure)
- [Mandiant - Ukraine Power Grid Attack](https://cyberscoop.com/sandworm-russia-ukraine-grid/)
- [Infosecurity Magazine - Top Cyber Attacks 2025](https://www.infosecurity-magazine.com/news-features/top-10-cyberattacks-of-2025/)
- [Tech Advisors - AI Cyber Attack Statistics](https://tech-adv.com/blog/ai-cyber-attack-statistics/)
- [DeepStrike - AI Cybersecurity Threats 2025](https://deepstrike.io/blog/ai-cybersecurity-threats-2025)
