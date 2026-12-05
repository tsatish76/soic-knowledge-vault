# AI-Powered Investor (AI) — Consolidated Summary References
---

## AI-Lec01: AI for the Intelligent Investor (Day 1): LLM First Principles, Tools Landscape, Prompt Engineering (CRP) & Market Backtesting Dashboards
Duration: 00:55:14 | TVGP focus: Not TVGP-specific | Detailed report: AI_Lec01_Report.md

### 1. Core thesis
Large Language Models (LLMs) are statistical prediction engines rather than truth engines: they cannot pick winning stocks or replace investor judgment, but they compress ~20 hours of pre-decision preparation into minutes. Pairing specialized tools (Claude, Perplexity, Gemini, NotebookLM) with structured CRP prompts and mandatory primary-filing verification creates an institutional-grade research workflow.

### 2. Frameworks & methods
- **Prediction vs. Truth Engine & 4 First Principles:** Treat LLMs as brilliant but inexperienced interns whose plausible numbers must always be verified → AI-Lec01 – Stage 1.
- **Open- vs. Closed-Context Stack:** Use closed-context NotebookLM/Claude for uploaded PDFs and open-context Gemini Deep Research / Perplexity for cited web & sector synthesis → AI-Lec01 – Stage 3 & 4.
- **CRP Prompting & 5 Rules:** Structure every prompt with **Context** (uploaded AR/concall), **Role** (e.g., Goldman Sachs analyst), and **Prompt** (specifics, table format, self-challenge probabilities) → AI-Lec01 – Stage 5.
- **3-Step Company Deep Dive:** Run sequential **Overview**, **Forensic** (accounting changes, RPTs, contingent liabilities, CFO vs. PAT), and **Contrarian ("Thesis Breaker")** prompts on 300-page annual reports → AI-Lec01 – Stage 5.
- **No-Code Quant & Macro Dashboards:** Use ChatGPT for meta-prompting, then run interactive correlation and P/E/flow backtests in Perplexity and Claude → AI-Lec01 – Stage 6 & 7.
### 3. Rules, thresholds & formulas
| **Rule/Formula** | **Value/Condition** | **Stage** |
| --- | --- | --- |
| Claude Pro / Perplexity Pro | 200K context (₹2,000/mo); 5 Pro/day free (~₹1,700/mo) | Stage 3 |
| Paid AI Subscription ROI | 15–20 hrs/mo × ₹500/hr (₹7.5k–10k) vs. ₹4,000/mo cost | Stage 4 |
| Nominal GDP Sweet Spot | ≥ 11–13% strong Nifty EPS/returns vs. ~10% muted | Stage 6 |
| Nifty P/E Value Entry | ≤ 20x: 96% win rate, 16.6% 3Y / 16.3% 5Y median CAGR | Stage 7 |
| Nifty P/E Rich Entry | 25x: -36% worst CAGR near-term, 100% 7Y win rate | Stage 7 |
| Enterprise Token Cost | Chinese LLMs 1/10th–1/20th (1/100th opt.) at 98–99% acc. | Stage 2, 8 |

### 4. Key examples
- **Gravita Q3 FY26 & HVDC Report** → Claude retrieved Q3 concall reliably (ChatGPT missed 8/10) and built a 40–50 page HVDC value-chain report with Gemini → Stage 3 & 4 [0:16:09, 0:28:28].
- **Gensol (-92%) & GPIL (₹25,000 cr FY30)** → Forensic prompts prevent blow-ups; StockScans Guidance Tracker audits 12–16 concalls → Stage 4 [0:24:43, 0:30:11].
- **Nifty P/E & FII/DII Backtests** → Quantified P/E < 20x outperformance (flagging 2021 standalone-to-consolidated EPS shift) and FY26 ₹1.76L cr FII selling offset by DIIs → Stage 7 [0:43:20–0:51:40].
### 5. Cautions & red flags
- Trusting LLM-cited financial numbers without checking primary filings.
- Using ChatGPT on 30–40+ page PDFs (loses track and hallucinates numbers) or using Grok/Copilot for equity research.
- Ignoring methodological breaks (2021 Nifty EPS change, COVID P/E distortion) or running live backtests before the 4:00 PM market close.

### 6. Decisive takeaway
Master one primary document-analysis LLM (such as Claude Pro) paired with a cited search tool (Perplexity) and closed-context NotebookLM, applying the 3-step Overview/Forensic/Contrarian prompt sequence to every company. Always demand exact source citations and verify every number against primary filings before acting.

### 7. Links
- **Builds on:** SOIC Nifty Ranking Meter, Stage 2, and fundamental/technical analysis foundations.
- **Leads to:** AI-Lec02 (Dealing with AI Hallucinations, Hallucination Checklist, Promoter/DRHP/Forensic prompts, and Stage 2 international screening).
- **Keywords:** LLM, Prediction Engine, CRP Framework, Claude Pro, Perplexity Finance, NotebookLM, Gemini Deep Research, Forensic Prompt, Nifty P/E Backtest, DII Decoupling.

---

## AI-Lec02: Dealing With AI Hallucinations: Guardrails, 1-Page Growth Thesis, Walk-the-Talk, DRHP Forensics, Value-Chain Visuals & Meta-Prompting
Duration: 1:17:07 | TVGP focus: Not TVGP-specific | Detailed report: AI_Lec02_Report.md

### 1. Core thesis
LLMs predict statistically likely text rather than verifying truth, making confident-sounding number fabrication the primary risk for equity investors. Anchoring prompts to uploaded primary filings, enforcing strict anti-hallucination guardrails, and structuring outputs into repeatable templates (1-page growth triggers, Walk-the-Talk trackers, DRHP audits, and NotebookLM value chains) compresses hours of manual reading into minutes while keeping human judgment in control.

### 2. Frameworks & methods
- **10 Anti-Hallucination Guardrails (Source → Extract → Verify → Interpret):** Upload primary PDFs, forbid outside knowledge, require verbatim quotes and page numbers, and separate facts from interpretation → AI-Lec02 – Stage 2.
- **1-Page Growth Triggers Triage:** Automate a 90-second-scannable snapshot on StockScans breakouts (22 stocks in 22–25 mins) covering moat uniqueness, 5–7 quantified triggers (High/Medium/Optionality), and consensus expectations → AI-Lec02 – Stage 3.
- **12-Point AR Forensics & Walk-the-Talk Scorecard:** Compress 600–700 page annual reports into 5–10 pages and score 4–8 concalls (Green +1 / Yellow 0 / Red -1) to expose serial over-promisers → AI-Lec02 – Stage 4.
- **Multi-Doc DRHP Forensic Audit:** Upload DRHP + concall + PPT together to audit IPO proceeds, 100% promoter OFS exits, client/order concentration, RPTs, and negative FCF divergence → AI-Lec02 – Stage 5.
- **Claude + NotebookLM 3D Isometric Decks:** Map value-chain choke points without file uploads, then generate focused 4–6 slide 3D isometric decks or YouTube infographics → AI-Lec02 – Stage 6 & 7.
- **Interactive Dashboards & Meta-Prompting:** Build "liquid glass UI" peer/valuation dashboards in Perplexity and use Meta-Prompting (*"Give me a detailed prompt for..."*) whenever stuck → AI-Lec02 – Stage 7 & 8.
### 3. Rules, thresholds & formulas
| **Rule/Formula** | **Value/Condition** | **Stage** |
| --- | --- | --- |
| Anti-Hallucination Prompt | "Answer only from provided docs; no outside knowledge" | Stage 2 |
| 1-Page Triage Budget | 22–25 mins for 22 stocks (90 sec/page) | Stage 1 & 3 |
| Walk-the-Talk Signal | ≥3 consecutive beats = bullish; ≥2 misses = red flag | Stage 4 |
| Over-Promiser Discount | 50–60% haircut on forward management guidance | Stage 4 |
| NotebookLM Slide Limit | 4–6 slides (concise) / 10–15 (full); ~50 slides/mo | Stage 6 & 7 |
| Monday Portfolio Check | 15 mins weekly across 15–20 holdings | Stage 7 |
| 90-Day AI Roadmap | Foundation → Portfolio Audit → Earnings → Edge | Stage 8 |

### 4. Key examples
- **Acutas Chemicals & Inox India** → Claude 5Y BSE scan quantified Nubeqa ₹570 cr+ potential and Savli ₹400–600 cr capex ramp → Stage 3 [0:19:20–0:28:25].
- **Polycab & Hikal** → Gemini Thinking summarized FY25 AR forensics; Hikal scored 14 Red / 7 Yellow / 1 Green guidances with US FDA & ₹81 cr reversal → Stage 4 [0:30:14–0:39:40].
- **Omnitech Engineering** → DRHP prompt flagged 40% OFS (100% single promoter), 77% single-order concentration, and 2-yr negative FCF → Stage 5 [0:41:17–0:47:02].
- **Pokarna & Infotech** → NotebookLM visualized Bretonstone value-chain margins; Perplexity built a peer/STQC dashboard → Stage 6 & 7 [0:49:09–1:08:24].
### 5. Cautions & red flags
- Scrutinize 8 high-risk AI topics: projections, TAM, legal/regulatory claims, price moves, market share, promoter commentary, channel checks, and latest news [0:11:32].
- Never click "Answer Now" on long AR PDFs or accept AI buy/sell ratings [0:22:17, 0:32:38].
- Avoid tool-hopping; master 1–2 tool pairs (Claude + Perplexity or Gemini + NotebookLM) [1:07:45–1:10:55].

### 6. Decisive takeaway
Treat every AI output as an intern's draft that requires source-grounded prompts, verbatim page citations, and independent verification against primary BSE/NSE filings. Master one core tool pair and build muscle memory across the 90-day roadmap—from 1-page trigger triage and Walk-the-Talk scorecards to DRHP audits and Meta-Prompting.

### 7. Links
- **Builds on:** AI-Lec01 (LLM first principles, open vs. closed context, Nifty P/E & GDP dashboards), StockScans short-term breakouts.
- **Leads to:** AI-Lec03 (Using Prompts / Library of Prompts), Simrat's international Stage 2 screening class, Saturday 9 AM watchlist automation.
- **Keywords:** Hallucination Guardrails, 1-Page Growth Triggers, Walk the Talk, DRHP Forensics, NotebookLM, 3D Isometric, Meta-Prompting, Inox India, Hikal, Omnitech Engineering.

---

## AI-Lec03: Using Prompts (StockScans CSV Triage, Financial Modeling, P2P, Memos & Watchlists)
Duration: 0:44:43 | TVGP focus: Theme, Growth, Promoter, Valuation | Detailed report: AI_Lec03_Report.md

### 1. Core thesis
Raw AI prompts fail when detached from real market workflows and primary filings. Pairing StockScans CSV exports, structured scenario-modeling and institutional-memo prompts, automated Saturday watchlist briefings, and 200-DMA breadth discipline turns LLMs into an end-to-end research engine without surrendering analytical judgment.

### 2. Frameworks & methods
- **StockScans CSV-to-HTML Triage:** Export Bulk/Block Deals, Stage 2, Volume Rocketing, or Value + Margin CSVs into date-tagged Claude Projects to generate searchable 1-page HTML growth-thesis dashboards (e.g., 197 Stage 2 stocks narrowed to top 20) → AI-Lec03 – Stage 1.
- **Bull / Bear / Base Financial Modeling:** Paste a structured modeling prompt + ticker in Claude (specifying Excel or Google Sheets) to derive line-item P&L assumptions, capex, working capital, and weighted fair value from concalls, PPTs, and annual reports → AI-Lec03 – Stage 2.
- **Peer-to-Peer (P2P) Scorecard:** Benchmark a target against named peers across 3-year revenue growth, PAT margins, D/E, EV/EBITDA, and relative positioning (GARP vs. Deep Value) → AI-Lec03 – Stage 3.
- **Institutional Investment Memo Prompt:** Generate a 13–14 page memo covering value chain, Porter's Five Forces, concall Q&A, tone shifts, RPT/red flags, capital allocation, variant perception, and technicals with strict *"be critical, not agreeable"* and *"facts ≠ opinion"* rules → AI-Lec03 – Stage 4.
- **Saturday Watchlist Automation & Guidance Tracker:** Schedule recurring Saturday 9:00 AM Perplexity Finance email newsletters with clickable sources, paired with StockScans' 5-year guidance tracker → AI-Lec03 – Stage 5.
- **Counter-Cyclical Breadth & FDA 483 Triage:** Deploy cash tranches when 200-DMA breadth < 20% and Nifty P/E is 17–21x; upload Form 483s to Claude to separate procedural (NAI/VAI) from data-integrity risks → AI-Lec03 – Stage 6.
### 3. Rules, thresholds & formulas
| **Rule / Formula** | **Value / Condition** | **Stage** |
| --- | --- | --- |
| Value + Margin CSV Filter | Rising margins + P/E < 25–30x | Stage 1 |
| Stage 2 Shortlist Funnel | 197 Stage 2 stocks → Top 20 by technical strength | Stage 1 |
| P2P Data Cutoff | 3-year trend through 9M FY26 (January) | Stage 3 |
| Nifty P/E Allocation Zones | Accumulate: 17–21x; Trim: 25–26x | Stage 6 |
| 200-DMA Breadth Rule | Deploy < 20% (16% recent); Trim > 80% (93–98% peak) | Stage 6 |
| Recommended Cash Buffer | 15–20% cash for most investors | Stage 6 |
| FDA Form 483 Triage | 1 procedural (NAI/VAI) vs. 5–10+ obs. (Warning Letter risk) | Stage 6 |

### 4. Key examples
- **ACME Solar [?] & Ather Energy [?]** → Surfaced in 22-stock HTML 1-pager and daily Vahan volume tracking → Stage 1 [0:01:26–0:02:51].
- **Gravita India** → Base PAT ₹325 Cr (FY26) → ₹722 Cr (FY29) on ₹1,200 Cr capex & ₹19–20/kg margin; GARP at ~4% premium to POCL; Saturday briefing flagged fake EPR leakage → Stage 2, 3, 5 [0:07:38–0:15:50, 0:27:42].
- **Narayana Hrudayalaya (NH)** → 14-page memo showed lowest ARPOB yet highest peer ROCE (24%) via cluster consolidation and UK optionality → Stage 4 [0:20:29–0:23:26].
- **Aarti Pharmalabs [?] vs. DVC [?]** → 1 procedural Form 483 observation (NAI/VAI) vs. 10+ observations → Stage 6 [0:40:41–0:41:48].
### 5. Cautions & red flags
- Never run Bull/Bear/Base models or memos before studying the business yourself—LLMs can fool you with plausible assumptions.
- Enforce *"be critical, not agreeable"* and *"distinguish facts from opinion"* to avoid fluffy memos.
- Always click source links in automated Saturday briefings; never accept summaries unverified.
- Hold 15–20% cash unless debt-free with external cash flows; ignore 2-year notional small-cap drawdowns.

### 6. Decisive takeaway
Read the business first, then deploy structured Claude Projects (CSV triage, Bull/Bear/Base models, P2P scorecards, and critical memos) alongside automated Saturday briefings to systematically compound high-conviction ideas. Pair fundamental selection with 200-DMA breadth (<20% deploy, >80% trim) so market cycles work in your favor over a 3–4 year horizon.

### 7. Links
- **Builds on:** AI-Lec01 & AI-Lec02 (1-page growth thesis, hallucination guardrails, Claude Projects, Perplexity Finance).
- **Leads to:** Next 2–2.5 hour session (building screeners from scratch, 20–25 page HVDC value-chain report, technicals, Claude-in-Excel connectors).
- **Keywords:** StockScans CSV, Claude Projects, Bull Bear Base, P2P Valuation, Institutional Memo, Perplexity Finance, 200-DMA Breadth, Form 483, Gravita India, Narayana Hrudayalaya.

---

## AI-Lec04: Building Institutional-Grade Stock Research Dashboards with Claude
Duration: 00:47:54 | TVGP focus: Not TVGP-specific | Detailed report: AI_Lec04_Report.md

### 1. Core thesis
AI cannot replace a personal techno-fundamental investing framework, but once that framework exists, Claude can automate institutional-grade equity research into a self-contained 14–15 tab offline HTML dashboard. Splitting raw PDF extraction from HTML generation and packaging both as zipped **Claude Skills** in Cowork eliminates context clutter, prevents 5-hour token-limit lockouts, and turns multi-hour filing analysis into a one-line local-folder workflow.

### 2. Frameworks & methods
- **Meta-Prompting via Reverse-Engineering:** Paste an existing HTML dashboard link into Claude to reverse-engineer a 7-tab starter prompt, then iteratively ask Claude to add Forensics, Capital Allocation, Ownership, Valuation, Industry, Porter's Five Forces, and Supply Chain tabs using the "institutional grade" keyword → AI-Lec04 – Stage 2, Stage 4, Stage 7.
- **Grounded Primary-Source Bundle:** Supply 5 years of Annual Report .txt extracts (MD&A, Auditor's Report, RPT, Contingent Liabilities & Commitments), 6–8 quarterly concalls merged **latest-to-oldest** via iLovePDF, Investor Presentations, Credit Ratings, Events, and a 5-tab Screener.in MasterData.xlsx export instead of open-web search → AI-Lec04 – Stage 3.
- **Two-Project Architecture (Project A → Project B):** Isolate raw PDF extraction into **Project A** (strict .txt output) before running HTML generation in **Project B**, preventing 100–200 page annual reports from exhausting Claude's 5-hour (~2 lakh token) quota in 1 hour → AI-Lec04 – Stage 4, Stage 5.
- **Zipped Claude Skills in Cowork:** Package SKILL.md + references/ into .zip files for **Extraction** (~20 min local scan) and **Dashboard Generator** (one-line trigger + optional last-minute PDF/event attachment slot) → AI-Lec04 – Stage 6.
### 3. Rules, thresholds & formulas
| **Rule/Formula** | **Value/Condition** | **Stage** |
| --- | --- | --- |
| Project A Anti-Hallucination Rule | "Never summarize, never paraphrase, never infer" | Stage 5 |
| Claude Token Window | 5-hour rolling window (~2 lakh / 200k tokens) | Stage 4, 5 |
| Annual Report Scope | 5 financial years extracted to .txt | Stage 3 |
| Concall Merge Order | 6–8 quarterly PDFs merged latest-to-oldest | Stage 3 |
| Dashboard Scope | 14 tabs (15 with optional Estimates.txt) | Stage 4, 6 |
| Mandatory Capabilities Toggles | Memory, Inline Viz, Code Execution & File Creation, Notify = ON | Stage 7 |
| Skill Activation Switch | Cowork → Customize → Skills toggle = Blue (ON) | Stage 7 |

### 4. Key examples
- **Dr. Shashank's Transition:** 35-year anesthesiologist moved from technicals (2010) to SOIC techno-funda (Nov 2021) before building Claude dashboards in 1 month → Stage 1 [00:01:10–00:03:50].
- **KEC International (KEC) Guide Pipeline:** 29 PDFs across 5 subfolders + KEC_MasterData.xlsx → 5 .txt extracts (~20 min) → KEC_Dashboard.html (~15 min) → Stage 5, Stage 6 [00:22:54, 00:35:22] [Guide p. 52].
- **Cowork Settings & UI Check:** Verified Usage bars, *Code execution & file creation*, and blue Skill toggles for both Extraction and Dashboard Generator → Stage 7 [00:44:06–00:46:21].
### 5. Cautions & red flags
- Never dump 100–200 page raw annual reports directly into the dashboard prompt or rely on open-web search for financial filings [00:10:57, 00:12:26].
- Avoid sending chatty follow-up messages in loaded threads, which re-process full history and burn the 5-hour token cap [00:16:49, 00:42:51].
- Never leave *Code execution & file creation* off or forget the blue Skill toggle under *Customize → Skills*, or Skills fail silently [00:44:06, 00:45:34].
- Do not passively copy static prompts without building your own via meta-prompting [00:03:50, 00:46:21].

### 6. Decisive takeaway
Build your own "institutional grade" prompt via meta-prompting, enforce strict "Never summarize, never paraphrase, never infer" .txt extraction in Project A, and automate both stages as blue-toggled zipped Skills in Claude Cowork over local company subfolders. This turns multi-day manual filing review into a repeatable, offline 14–15 tab HTML research terminal.

### 7. Links
- **Builds on:** SOIC Techno-Funda Framework (AI-Lec01–AI-Lec03, hallucination control and prompt engineering).
- **Leads to:** Next SOIC Labs student AI-use-case sessions and AI_Summary.md (Step P3).
- **Keywords:** Claude Cowork, Claude Skills, Meta-Prompting, Project A Extraction, HTML Dashboard, Screener MasterData, Token Optimization, Techno-Funda.
