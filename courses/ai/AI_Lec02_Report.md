# AI-Lec02: Dealing With AI Hallucinations (Step 1A: Skeleton & Lecture Map)

<!-- SOIC_AUDIO_BANNER_START -->
::: tip 🎧 Interactive Audio Transcript & Reader
Listen to this lecture in audio mode with synchronized text highlighting, keyword search & citations:  
👉 **[Open Interactive Transcript & Audio Player (1:17:07) →](/transcripts/ai/AI_Lec02)**
:::
<!-- SOIC_AUDIO_BANNER_END -->

## 1. LECTURE HEADER
- **Lecture ID:** AI-Lec02
- **Title:** Dealing With AI Hallucinations: Guardrails, 1-Page Growth Thesis, Walk-the-Talk, DRHP Forensics, Value-Chain Visuals & Meta-Prompting (Day 2, Part 1)
- **Duration:** [[0:00:06–1:17:07](/transcripts/ai/AI_Lec02?t=6)]
- **PPT used:** Lec02_AI_for_the_Intelligent_Investor_Day_2.pdf (58 slides total; Slides 56–58 cover Hallucination Guardrails, Slides 10–18 cover Walk the Talk, Slides 4 & 34 cover DRHP/IPO analysis, Slides 26–35 cover the Prompt Library)
- **Prerequisites referenced:** AI-Lec01 (Day 1: LLMs as prediction engines, open vs. closed context, Claude/Perplexity/NotebookLM/Gemini, Nifty P/E < 20x & Nominal GDP vs. Nifty EPS dashboards) and StockScans short-term breakout screens.

---

## 2. KEY LEARNINGS
- **10 Hallucination Guardrails (Slides 56–58):** Because LLMs predict plausible words/numbers rather than verifying facts, anchor prompts to downloaded filings (*"Do not use outside knowledge"*), demand evidence/page numbers for every claim, separate facts from interpretation, and apply extra scrutiny to projections, numbers, and legal/regulatory claims [[0:04:47–0:11:53](/transcripts/ai/AI_Lec02?t=287)].
- **1-Page High-Density Growth Triggers Prompt:** Automate a single-page snapshot on StockScans short-term breakout hits (e.g., 22 businesses reviewed in 22–25 minutes) containing a jargon-free 3–4 line business summary, specific capex/policy/order triggers, P&L impact, and high/medium/low conviction probability tags [[0:01:07–0:02:26](/transcripts/ai/AI_Lec02?t=67), [0:14:17–0:16:54](/transcripts/ai/AI_Lec02?t=857)].
- **Open-Web Deep Synthesis in Claude vs. ChatGPT:** Claude reliably scans 5 years of BSE announcements, patents, and brokerage consensus (e.g., Inox India's 4x domestic cryogenic market share and ₹400–600 cr incremental revenue potential) with fewer hallucinations than ChatGPT [[0:17:31–0:26:21](/transcripts/ai/AI_Lec02?t=1051)].
- **Annual Report & "Walk the Talk" Guidance Tracking:** A single prompt extracts AR capex, contingent liabilities, and auditor notes in minutes, while uploading sequential concalls generates a color-coded (Green/Yellow/Red) *Guidance vs. Actual* sheet exposing serial over-promising and regulatory red flags [[0:30:14–0:40:14](/transcripts/ai/AI_Lec02?t=1814)].
- **DRHP Management & Red-Flag Audit:** Prompting across an IPO's DRHP, concalls, and investor presentation surfaces promoter OFS exits (e.g., Omnitech Engineering 100% OFS by promoter Uday Kumar), client concentration (~50% from top 10 clients), RPTs, and negative cash flow divergence [[0:41:17–0:47:02](/transcripts/ai/AI_Lec02?t=2477)].
- **NotebookLM 3D Isometric Value Chains & Video Infographics:** Paste value-chain research (e.g., Pokarna) or YouTube video links into NotebookLM to generate 3D isometric visuals and infographics while keeping slide text concise to preserve readability [[0:48:08–1:00:34](/transcripts/ai/AI_Lec02?t=2888)].
- **Interactive Stock Dashboards & Meta-Prompting Hack:** Build no-code stock dashboards with revenue trends, analyst estimates, global peer multiples (e.g., Prama, Hikvision), and Porter's Five Forces, and use **Meta-Prompting** (*"Give me a prompt for..."*) whenever stuck writing a complex prompt [[1:04:22–1:15:16](/transcripts/ai/AI_Lec02?t=3862)].
- **Tool Muscle Memory Over Tool-Hopping:** Master 1–2 primary pairs (Claude + Perplexity or Gemini + Perplexity) rather than chasing every daily AI release [[1:07:45–1:10:55](/transcripts/ai/AI_Lec02?t=4065)].

---

## 3. LECTURE MAP

| **Stage #** | **Stage Title** | **Timestamp Range** | **Slides** | **Core Concepts** | **Examples/Companies Used** | **TVGP Tag** |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Day 1 Recap & Day 2 Session Roadmap | [[0:00:06–0:04:47](/transcripts/ai/AI_Lec02?t=6)] | Slides 1–2 | Preview of Day 2 (company research, financial modeling, P2P, presentations, 1-page thesis); Day 1 recap (open vs. closed context, Nifty P/E < 20x, Nominal GDP vs. EPS) | StockScans (22 short-term breakout stocks), Thermax, Landmark Pharma [?], Entero Healthcare | — |
| 2 | Dealing With AI Hallucinations: Guardrail Techniques | [[0:04:47–0:12:31](/transcripts/ai/AI_Lec02?t=287)] | Slides 56–58 | Why LLMs make up numbers; ChatGPT vs. Gemini/Claude; grounding in uploaded PDFs ("no outside knowledge"); evidence for every claim; facts vs. interpretation; high-risk topics | Polycab [? STT: "polycap"], Nifty / P&L scenarios | — |
| 3 | 1-Page Growth Triggers Prompt & Inox India Case Study | [[0:12:31–0:29:44](/transcripts/ai/AI_Lec02?t=751)] | — | StockScans short-term breakout triage; 1-page prompt structure (snapshot, trigger, P&L impact, probability tags); Claude 5Y BSE scan; unique vs. commodity check | Inox India (cryogenics, ₹400–600 cr rev, ₹1,000+ cr exports, fab/data center cooling, green H2), "nubeka patent" [?] | — |
| 4 | Annual Report Reading & "Walk the Talk" Guidance Tracker | [[0:29:44–0:41:17](/transcripts/ai/AI_Lec02?t=1784)] | Slides 10–18, 26 | PR-written ARs vs. key extractions (market share, contingent liabilities, capex, auditor note); color-coded Green/Yellow/Red guidance tracker; serial over-promising & FDA red flags | Wires & cables (26–27% share), Mayur Uniquoters, Hikal, Navin Fluorine, Gravita India, unnamed pharma/firm (₹2,500 cr FY20, US FDA Dec 2025) | — |
| 5 | IPO / DRHP Forensic Analysis (Omnitech Engineering) | [[0:41:17–0:48:08](/transcripts/ai/AI_Lec02?t=2477)] | Slides 4, 34 | Multi-doc DRHP + concall + PPT prompt; TAM & product mix; 100% promoter OFS check; order book, capex, client concentration, RPTs & negative CFO vs. PAT | Omnitech Engineering (Rajkot, Uday Kumar OFS, ₹264 cr capex, Mar 2026 order book, \$7.375B→\$11.6B industry) | — |
| 6 | Value-Chain Mapping & Isometric Visuals (NotebookLM) | [[0:48:08–0:56:05](/transcripts/ai/AI_Lec02?t=2888)] | — | Panelist walkthrough (Naman & Sid); zero-upload value-chain extraction; NotebookLM 3D isometric slides; avoiding text overcrowding; blueprint-driven slide design | Pokarna [? STT: "Pokerna"] | — |
| 7 | Presentations, YouTube Infographics & Interactive Dashboards | [[0:56:05–1:08:24](/transcripts/ai/AI_Lec02?t=3365)] | Slides 23–24, 31 | Perplexity source accuracy; 5–6 slide presentation rule; YouTube-to-infographic in NotebookLM; no-code stock dashboards (estimates, global peers, Porter's 5 Forces) | Gravita India [? STT: "Gravity India"], 119% EBITDA divergence video, Prama, Hikvision | — |
| 8 | Tool Muscle Memory, Meta-Prompting & Next-Session Handoff | [[1:08:24–1:17:07](/transcripts/ai/AI_Lec02?t=4104)] | Slides 46–55 | Mastering 1–2 tool pairs (Claude/Perplexity/Gemini); bull/base/bear valuation modeling; **Meta-Prompting** ("give me a prompt for..."); next session preview | Simrat (international Stage 2 screening), portfolio newsletter | — |

---

## 4. CONCEPT FLOW
Stage 1: Day 1 Recap & 22-Stock Triage Goal → Stage 2: Hallucination Guardrails (Source Grounding, Facts vs. Interpretation) ├──→ Stage 3: 1-Page Growth Triggers Prompt (Inox India) ├──→ Stage 4: Annual Report & "Walk the Talk" Guidance Tracking └──→ Stage 5: DRHP / IPO Forensic Audit (Omnitech Engineering) ↓ Stage 6: Value-Chain Mapping & 3D Isometric Visuals (NotebookLM) → Stage 7: Presentations, YouTube Infographics & Interactive Stock Dashboards → Stage 8: Tool Muscle Memory & Meta-Prompting Hack

---

## 5. DETAILED STAGE-BY-STAGE NOTES

# AI-Lec02: Dealing With AI Hallucinations (Step 1B: Stages 1–4)

## AI-Lec02 – Stage 1: Day 1 Recap & Day 2 Session Roadmap  [[0:00:06–0:04:47](/transcripts/ai/AI_Lec02?t=6)]

### a) What this stage answers
What is the Day 2 curriculum roadmap for applying AI to company research, financial modeling, and presentations, and how does it build on Day 1's LLM fundamentals and backtesting?

### b) Detailed explanation

#### Day 2 Objectives & Live 1-Page Thesis Triage
Day 2 of *AI for the Intelligent Investor* (SOIC Investing Labs) shifts from concepts to end-to-end execution [[0:00:06–0:01:07](/transcripts/ai/AI_Lec02?t=6)] [Slides 1–2]:

- **Core Workflows Covered:** Company research from scratch, financial modeling, peer-to-peer comparison, building value-chain presentations from scratch (led by panelists Naman and Sid), 1-page growth thesis prompts, forensic & management/promoter analysis, and automated Saturday/Monday watchlist email tasks (demonstrated on Perplexity) [[0:00:06–0:00:41](/transcripts/ai/AI_Lec02?t=6), [0:04:47–0:06:07](/transcripts/ai/AI_Lec02?t=287)].
- **Triage Automation Example:** By connecting a StockScans short-term breakout screen (which surfaced **22 businesses**—including **Thermax**, **Landmark Pharma** [?], and **Entero Healthcare**) to a single-page growth-thesis prompt, each ticker generates a 1-page snapshot mapped to its latest conference call [[0:01:07–0:02:26](/transcripts/ai/AI_Lec02?t=67)]. Reviewing all 22 snapshots takes **22–25 minutes**, allowing the investor to quickly shortlist which businesses deserve deep research [[0:01:52–0:02:26](/transcripts/ai/AI_Lec02?t=112)].

#### Broad Recap of Day 1
Before diving into hallucinations, the speaker summarizes Day 1 [[0:02:26–0:04:47](/transcripts/ai/AI_Lec02?t=146)]:

- **Models & Context:** Reviewed ChatGPT, Claude, Gemini, Perplexity, and closed-context NotebookLM (which researches strictly inside provided sources) vs. open-context tools (Claude, ChatGPT, Gemini) [[0:03:02–0:03:24](/transcripts/ai/AI_Lec02?t=182)].
- **Foundations First:** AI tools act as a personal research assistant and add maximum value only after an investor's fundamental and technical foundations are solid [[0:03:24](/transcripts/ai/AI_Lec02?t=204)].
- **Quant Dashboards:** Built a 1999–present Nifty 50 P/E < 20x backtest (identifying **126 instances** and 3Y/5Y forward CAGRs) and tested the correlation between nominal GDP growth, Nifty 50 EPS growth, and index returns [[0:03:24–0:04:20](/transcripts/ai/AI_Lec02?t=204)]. The market dashboard prompts are included in the Library of Prompts [[0:04:20](/transcripts/ai/AI_Lec02?t=260)].

### c) Examples & case studies
- **Example:** StockScans 22-Stock Short-Term Breakout Triage [[0:01:07–0:02:26](/transcripts/ai/AI_Lec02?t=67)]
  - Context: Demonstrating how 1-page AI growth-trigger reports speed up post-screen filtering.
  - Data/details: **22 companies** (including Thermax, Landmark Pharma [?], Entero Healthcare) reviewed in **22–25 minutes** via ticker search and latest concall mapping [[0:01:07–0:02:26](/transcripts/ai/AI_Lec02?t=67)].
  - Takeaway: AI compresses initial screen-to-shortlist triage to ~1 minute per stock.

### d) Formulas, metrics & thresholds (if any)
None stated in this stage.

### e) Visual aid
```
StockScans Short-Term Breakout (22 Hits)
   ↓ [1-Page Growth Thesis Prompt]
22 One-Page Concall-Mapped Snapshots (22–25 mins review)
   ↓
Shortlist High-Potential Businesses for Deep Research
```

### f) Speaker's cautions & common mistakes
- Using AI tools before building a solid foundation in fundamental and technical analysis [[0:03:24](/transcripts/ai/AI_Lec02?t=204)].

---

## AI-Lec02 – Stage 2: Dealing With AI Hallucinations: Guardrail Techniques  [[0:04:47–0:12:31](/transcripts/ai/AI_Lec02?t=287)]

### a) What this stage answers
Why do AI models hallucinate financial facts, which models hallucinate least, and what 10 guardrail techniques (and master anti-hallucination prompt) keep outputs grounded in source filings?

### b) Detailed explanation

#### Why Hallucinations Happen & Model Differences
AI does not "know" facts the way humans do; it predicts the statistically next likely word [[0:06:32](/transcripts/ai/AI_Lec02?t=392)] [Slide 56]. **Hallucination** occurs when the model sounds confident even when its grounding is weak—such as inventing financial numbers [[0:06:32–0:07:04](/transcripts/ai/AI_Lec02?t=392)] [Slide 56]. This is the single biggest risk for investors using AI [[0:06:32](/transcripts/ai/AI_Lec02?t=392)].

- **Model Comparison:** Speaker's view is that **Claude** (referencing Sonnet 4.6 [? STT: "4.6 onnet"] / Perplexity) exhibits very low hallucination in his watchlist checks; **Gemini** also hallucinates less because of live Google search access; **ChatGPT** is more prone to hallucinating numbers [[0:07:04–0:07:35](/transcripts/ai/AI_Lec02?t=424)].

#### The 10 Anti-Hallucination Techniques [[0:07:35–0:12:31](/transcripts/ai/AI_Lec02?t=455)] [Slides 57–58]
1. **Give it good source material first:** Download and upload primary filings (annual reports, concall transcripts, investor presentations, BSE/NSE filings, notes—e.g., **Polycab**'s [? STT: "polycap"] annual report) rather than asking open-ended questions without a document [[0:07:35–0:09:11](/transcripts/ai/AI_Lec02?t=455)] [Slide 57]. This turns AI from a guesser into a summarizer [Slide 57].
2. **Force it to stay inside the documents:** Append explicit instructions: *"Answer only from the material provided. Do not use outside knowledge. If the answer is not available, say 'not found in provided material.'"* [[0:09:11](/transcripts/ai/AI_Lec02?t=551)] [Slide 57].
3. **Ask for evidence with every claim:** Require exact supporting quotes, page numbers, or sections (e.g., *"List the growth triggers, and beside each one mention the exact supporting source, page number, section, or direct quote"*) [[0:09:11–0:09:39](/transcripts/ai/AI_Lec02?t=551)] [Slide 57].
4. **Separate facts from interpretation:** Use a two-layer structure: **Layer 1 (Facts)** — extract management commentary verbatim (quotes only, no paraphrasing); **Layer 2 (Interpretation)** — in a separate section, interpret what that commentary may mean for future performance [[0:10:12](/transcripts/ai/AI_Lec02?t=612)] [Slide 57].
5. **Make the model admit uncertainty:** Instruct: *"If confidence is low, say so. Do not fill gaps. If data is missing, say data is missing."* [Slide 57].
6. **Use structured outputs:** Because English is the modern-day coding language [[0:10:47](/transcripts/ai/AI_Lec02?t=647)], replace vague prompts (*"Analyze this company deeply"*) with structured tables (e.g., *Revenue growth guidance | Actual performance | Source quote | Whether guidance was met*) [[0:10:47](/transcripts/ai/AI_Lec02?t=647)] [Slide 58].
7. **Ask smaller, focused questions:** Break broad prompts (*"Tell me everything about the chemical industry"*) into specific sub-questions (products, customers, capacity, announced expansions) [[0:10:47](/transcripts/ai/AI_Lec02?t=647)] [Slide 58].
8. **Verify numbers separately:** Never trust dates, percentages, valuation multiples, market shares, or legal claims without cross-checking the source filing or calculation [Slide 58].
9. **Use retrieval, not memory:** Fetch the source → extract exact information → summarize; ask AI to *read*, not *remember* [Slide 58].
10. **Keep a Hallucination Red-Flag List:** Be extra skeptical when AI discusses: (a) future projections, (b) TAM numbers, (c) regulatory or legal claims, (d) reasons for stock price movement, (e) competitor market share, (f) promoter commentary, (g) channel checks / ground-level intelligence, and (h) latest news developments [[0:11:32](/transcripts/ai/AI_Lec02?t=692)] [Slide 58].

**Core Teaching Framework & Master Prompt [Slide 58]:**

- **Workflow:** Source → Extract → Verify → Interpret [Slide 58].
- **Master Anti-Hallucination Prompt:**  *"Answer only from the provided documents. Do not use outside knowledge. For every key claim, provide supporting evidence from the source. If the answer is not explicitly available, say 'not found in provided material'. Separate facts, assumptions, and interpretations."* [[0:09:11](/transcripts/ai/AI_Lec02?t=551), Slide 58].
- **Scenario Projection Guardrail:** When building bull/base/bear financial projections in Claude, force the model to state a **business-specific rationale for every single projected number** [[0:11:53](/transcripts/ai/AI_Lec02?t=713)].

### c) Examples & case studies
- **Example:** Polycab Annual Report Prompting [[0:08:07–0:09:11](/transcripts/ai/AI_Lec02?t=487)]
  - Context: Contrasting ungrounded vs. grounded annual report analysis.
  - Walkthrough: Download Polycab's [? STT: "polycap"] AR locally and upload it alongside the AR prompt + *"do not use outside knowledge"*, forcing the LLM to cite exact page numbers rather than guessing [[0:08:38–0:09:11](/transcripts/ai/AI_Lec02?t=518)].

### d) Formulas, metrics & thresholds (if any)
None stated in this stage.

### e) Visual aid
```
Anti-Hallucination Workflow (Slide 58):
1. SOURCE (Upload AR/Concall/DRHP)
   → 2. EXTRACT (Verbatim quotes, page numbers, "no outside knowledge")
   → 3. VERIFY (Cross-check numbers, dates, legal/TAM red-flag topics)
   → 4. INTERPRET (Separate Facts layer from Interpretation & Rationale)
```

### f) Speaker's cautions & common mistakes
- Treating confident-sounding AI prose as factual when discussing **future projections, TAM numbers, regulatory/legal claims, stock-move reasons, competitor market share, promoter commentary, channel checks, or latest news** [[0:11:32](/transcripts/ai/AI_Lec02?t=692)] [Slide 58].
- Using vague, unstructured prompts without uploading primary documents [[0:08:07–0:08:38](/transcripts/ai/AI_Lec02?t=487), [0:10:47](/transcripts/ai/AI_Lec02?t=647)].

---

## AI-Lec02 – Stage 3: 1-Page Growth Triggers Prompt & Inox India Case Study  [[0:12:31–0:29:44](/transcripts/ai/AI_Lec02?t=751)]

### a) What this stage answers
How do you build and run a high-density 1-page Growth Triggers prompt on StockScans breakout candidates (demonstrated on Acutas Chemicals and Inox India) to decide in 90 seconds whether a stock merits deep research?

### b) Detailed explanation

#### Crafting the High-Density 1-Page Growth Triggers Prompt
When a StockScans **Short-Term Breakout** screen surfaces ~22 unfamiliar companies, the investor's first question is: *Is this company even worth my time?* [[0:12:31–0:14:17](/transcripts/ai/AI_Lec02?t=751)]. Instead of spending hours per stock, run a structured **1-Page Growth Triggers Prompt** [[0:14:17–0:17:31](/transcripts/ai/AI_Lec02?t=857)]:

- **Role:**  *"You are a senior equity research analyst at a top-tier Indian institutional brokerage (Kotak, Motilal Oswal, or Ambit Capital calibre)."* [[0:14:17](/transcripts/ai/AI_Lec02?t=857)].
- **Objective & Anti-Hallucination:** Produce a single-page, high-density growth triggers document for [Company Name] ([Ticker]) that a fund manager can scan in **90 seconds** to grasp why the business could re-rate over the next **12–36 months** (with anti-hallucination instructions attached) [[0:14:48](/transcripts/ai/AI_Lec02?t=888)].
- **Exact Output Structure:**
  1. **Company Snapshot (3–4 lines):** One jargon-free sentence on what the company does, plus Market Cap, CMP, TTM revenue, TTM margins, TTM ROE/ROCE, promoter holding, value-chain position, and end customers [[0:15:17](/transcripts/ai/AI_Lec02?t=917)]. *(Upgraded version: explicitly ask* ***"What is unique about the business—is it truly unique or does it compete in a commoditized industry?"*** *to test for a moat [[0:26:46–0:27:26](/transcripts/ai/AI_Lec02?t=1606)].)*
  2. **Core Growth Triggers (5–7 specific triggers):** Exclude generic tailwinds (e.g., "value migration"). For each trigger, provide: Trigger Name, 2–3 sentences on the specific event (capex, policy, order win, capacity addition, product launch, regulatory change, structural shift), **quantified P&L impact** (incremental revenue, margin expansion), **timeline** to hit the P&L, and **probability tags** (**High Conviction**, **Medium Conviction**, or **Optionality** for 4–5 year bets) prioritized in order [[0:15:17–0:16:54](/transcripts/ai/AI_Lec02?t=917)].
  3. **What's Already in the Price:** What current consensus discounts, key risks to each trigger, and a **Trigger Scorecard** to monitor [[0:16:20](/transcripts/ai/AI_Lec02?t=980), [0:21:44](/transcripts/ai/AI_Lec02?t=1304)].
  4. **Formatting Constraint:**  *"Total output must fit in one page if printed in 10pt font with tight margins. Ruthlessly cut fluff."* [[0:16:54](/transcripts/ai/AI_Lec02?t=1014)].

#### Why Claude Excels Here Over ChatGPT
Running this prompt live in **Claude** (~3–4 minutes) scans 5 years of BSE corporate announcements, concalls, and brokerage reports automatically [[0:17:31–0:19:54](/transcripts/ai/AI_Lec02?t=1051)]. Speaker's view: Claude is superior here because ChatGPT lacks the same live-source integration and hits knowledge cutoff limits unless you upload every file manually [[0:18:38](/transcripts/ai/AI_Lec02?t=1118)]. Note that the generated one-pager is a **screening/triage filter** (remove any buy/sell rating via prompt) and never replaces independent primary research [[0:21:33](/transcripts/ai/AI_Lec02?t=1293), [0:22:17](/transcripts/ai/AI_Lec02?t=1337), [0:26:21](/transcripts/ai/AI_Lec02?t=1581)].

### c) Examples & case studies
- **Example:** Acutas Chemicals [? STT: "acute as chemicals" / "Accudas"] [[0:19:20–0:22:17](/transcripts/ai/AI_Lec02?t=1160)]

  - Context: Pre-generated 1-page growth triggers report compared against the speaker's own deep-dive notes.
  - Data/details: Claude scanned 5 years of BSE announcements and linked the **10-year Fermion CDMO contract** (supplying 5 intermediates for Bayer's blockbuster prostate cancer drug **Nubeqa / Darolutamide** [? STT: "nubeka dalutamide" / "amoeia organics"], patent valid till CY2033–35, Block 3 at Ankleshwar dedicated) [[0:19:20–0:20:19](/transcripts/ai/AI_Lec02?t=1160)]. Quantified math: Bayer guides **€3 billion+** peak sales by CY30; at **3.5%** intermediate value share and **50%** wallet share, addressable revenue reaches **₹570 crore+** by CY28 (toward management's **₹1,000 crore+** CDMO revenue goal by FY28) [[0:20:19](/transcripts/ai/AI_Lec02?t=1219)]. Also flagged **not-in-the-price** optionality: new CDMO contracts, battery chemicals, and the **IndiChem Korea** [?] semiconductor JV [[0:21:44](/transcripts/ai/AI_Lec02?t=1304)].
  - Takeaway: A single prompt reproduced triggers the speaker had built over months of reading concalls—giving a crisp trigger scorecard for ongoing tracking [[0:20:19–0:22:17](/transcripts/ai/AI_Lec02?t=1219)].

- **Example:** Inox India (Live Demo) [[0:13:32–0:14:17](/transcripts/ai/AI_Lec02?t=812), [0:17:31](/transcripts/ai/AI_Lec02?t=1051), [0:22:17–0:28:25](/transcripts/ai/AI_Lec02?t=1337)]

  - Context: Live execution on a StockScans short-term breakout candidate (consistent multi-year growth, **ROE 25–30%**, **ROCE 33–35%**) [[0:13:32](/transcripts/ai/AI_Lec02?t=812)].
  - Data/details:
    - **Snapshot & Moat:** India's largest manufacturer of cryogenic storage, distribution, and regasification equipment across 100+ countries; **Top 10 globally** by revenue; **4x domestic market share** vs. nearest competitor; customers include Linde, Air Products, Air Liquide, ISRO, ITER [? STT: "ITR"], LNG terminals, and US breweries (kegs) [[0:22:43–0:23:22](/transcripts/ai/AI_Lec02?t=1363), [0:27:26](/transcripts/ai/AI_Lec02?t=1646)].
    - **High-Conviction Triggers:** (1) **Savli Greenfield Ramp** (doubling fabrication capacity, FY27–29, **₹100 cr** capex via internal accruals → **₹400–600 cr** incremental revenue potential + operating leverage); (2) **Export Inflection** (**62%** of sales; Q3 FY26 exports hit record **₹271 cr**, +36% YoY; **₹1,000+ cr** annualized run-rate; US aerospace, European LNG marine, African LNG terminals, **7 lakh+** disposable cylinders for US major, US DOT-approved LNG semi-trailers) [[0:23:22–0:24:17](/transcripts/ai/AI_Lec02?t=1402)].
    - **Medium-Conviction Trigger:** Semiconductor ultra-high-purity gas containers and data-center immersion/cryogenic cooling (currently ~₹8–200 cr [? verify STT: "8200 crores"]) [[0:24:17–0:24:46](/transcripts/ai/AI_Lec02?t=1457)].
    - **Optionality:** Liquid hydrogen transport/distribution equipment (leveraging Inox Air Products [? STT: "Anoxair product"] green hydrogen capabilities) [[0:24:46–0:25:16](/transcripts/ai/AI_Lec02?t=1486)].
    - **Consensus Check:** Brokerage consensus models **18–20%** growth, excluding keg ramp-up, hydrogen wins, and accelerated semiconductor/data-center demand [[0:25:16–0:25:50](/transcripts/ai/AI_Lec02?t=1516)].
  - Takeaway: In 3–4 minutes, the 1-page report established moat, quantified triggers, and consensus expectations so the investor can decide whether to read primary filings [[0:25:50–0:26:21](/transcripts/ai/AI_Lec02?t=1550)].

### d) Formulas, metrics & thresholds (if any)

| **Metric/Formula/Screen Filter** | **Definition or Expression** | **Speaker's benchmark/threshold** | **Interpretation** | **Timestamp** |
| --- | --- | --- | --- | --- |
| 1-Page Triage Budget | Time to review 22 breakout hits | 22–25 mins total (90 sec scan/page) | Filters unfamiliar scan hits before deep reading | [[0:01:52–0:02:26](/transcripts/ai/AI_Lec02?t=112), [0:14:48](/transcripts/ai/AI_Lec02?t=888)] |
| Trigger Conviction Tiers | High / Medium / Optionality | 12–36M P&L impact vs. 4–5Y uncertain | Prevents over-weighting distant optionality | [[0:16:20](/transcripts/ai/AI_Lec02?t=980), [0:24:46–0:25:16](/transcripts/ai/AI_Lec02?t=1486)] |

### e) Visual aid
```
1-Page Growth Triggers Output:
[1. Jargon-Free Snapshot + Moat/Uniqueness Check]
   → [2. 5–7 Quantified Triggers (Event + ₹ Impact + P&L Timeline + Conviction Tag)]
   → [3. What's in Consensus Price + Key Risks + Trigger Scorecard]
```

### f) Speaker's cautions & common mistakes
- **Accepting buy/sell ratings from AI output:** Prompt the AI to omit buy/sell ratings; its job is surfacing triggers, not making the decision [[0:22:17](/transcripts/ai/AI_Lec02?t=1337), [0:25:50](/transcripts/ai/AI_Lec02?t=1550)].
- **Treating the 1-page report as finished research:** Use it only to decide whether a stock is worth your time; independent primary reading is still mandatory [[0:21:33](/transcripts/ai/AI_Lec02?t=1293), [0:26:21](/transcripts/ai/AI_Lec02?t=1581)].

---

## AI-Lec02 – Stage 4: Annual Report Reading & "Walk the Talk" Guidance Tracker  [[0:29:44–0:41:17](/transcripts/ai/AI_Lec02?t=1784)]

### a) What this stage answers
How do you extract forensic and strategic insights from 600–700 page annual reports in minutes, and how do you build a color-coded "Walk the Talk" Management Credibility Scorecard across 4–8 quarterly concalls?

### b) Detailed explanation

#### Fast Annual Report Forensics (Gemini Thinking / Claude)
Even though modern annual reports are often written by PR firms, reading them remains essential for long-term strategy and forensic checks [[0:30:46–0:31:19](/transcripts/ai/AI_Lec02?t=1846)]. Speaker's view: concalls are superior for business updates, so he reads annual reports primarily for **forensics** [[0:35:26–0:36:01](/transcripts/ai/AI_Lec02?t=2126)].

- **Live Workflow:** In Gemini (using the **Thinking** model—noting Gemini's fast, thinking, and Pro 3.5.1 [? STT: "3.5.1 row"] modes), upload the local AR PDF and ask for a crisp, jargon-free summary [[0:29:44–0:32:04](/transcripts/ai/AI_Lec02?t=1784)] [Slide 26].
- **Wait for Deep Reading:** Never click "answer now" on a long PDF; let the model finish its full thinking pass so crucial details are not skipped [[0:32:38–0:33:13](/transcripts/ai/AI_Lec02?t=1958)].
- **12-Point AR Checklist (Slide 26):** Leadership letter highlights, industry triggers, **related-party transactions (RPTs)** with clickable page links, **contingent liabilities**, miscellaneous expenses as % of revenue, capex plans/commercialization, **auditor's note** (unmodified clean vs. qualified opinion), aggressive accounting policies, **management remuneration** (% of revenue / linked to PAT), **KMP resignations**, execution vs. promises, and governance check—compressing a 600–700 page AR into 5–10 readable pages [[0:30:46–0:36:01](/transcripts/ai/AI_Lec02?t=1846)] [Slide 26].

#### "Walk the Talk": The Management Credibility Scoring System [[0:36:01–0:40:35](/transcripts/ai/AI_Lec02?t=2161)] [Slides 10–18]
To systematically test whether management delivers on promises (saving 20+ hours per company), upload the last **4–8 quarterly concall transcripts** to Claude (or test open-web retrieval on Opus/Sonnet/Gemini) [[0:36:01–0:37:32](/transcripts/ai/AI_Lec02?t=2161), [0:40:14–0:40:35](/transcripts/ai/AI_Lec02?t=2414)] [Slides 11, 17]:

- **Color-Coded Guidance Tracker:** Compare each quarter's guidance (revenue, EBITDA margin, capex, new clients/orders) against actual results: **Green** = achieved/exceeded (+1), **Yellow** = halfway/mixed (0), **Red** = missed (-1) [[0:36:59](/transcripts/ai/AI_Lec02?t=2219), [0:39:40](/transcripts/ai/AI_Lec02?t=2380)] [Slides 16–17].
- **Confidence Language Hierarchy (Slide 16):**
  - *High:* "We will," "Target is," "Guidance is"
  - *Medium:* "We expect," "Likely to," "Should"
  - *Low:* "May," "Endeavor to," "Aspire to"
- **Automated 4-Step Pipeline (Slide 18):** Extract guidance → Compare QoQ actual vs. guided (✓ Beating, → On track, ⚠ Slightly behind, ✗ Significantly missing) → Populate Google Sheets Dashboard → Weekly Review (**3+ consecutive beats** = bullish; **2+ consecutive misses** = red flag).

### c) Examples & case studies
- **Example:** Polycab India FY25 Annual Report (Gemini Thinking) [[0:30:14–0:34:42](/transcripts/ai/AI_Lec02?t=1814)]

  - Context: Compressing a full annual report into forensic and strategic takeaways.
  - Data/details: Clean/unmodified auditor opinion; internal controls & managerial salary checked; achieved **Project Leap ₹20,000 crore** revenue target a year early; **FMEG** turned around to breakeven; gained **1% organized market share** in wires & cables to reach **26–27%** despite intense competition; introduced next 5-year plan (**Project Spring**) [[0:33:47–0:34:42](/transcripts/ai/AI_Lec02?t=2027)].
  - Takeaway: Clickable page links let the investor jump straight to RPTs or footnotes without reading 600 pages linearly.

- **Example:** Hikal [? STT: "Hickel" / "Gigani"] — Serial Over-Promising & Governance Red Flags [[0:36:36–0:39:40](/transcripts/ai/AI_Lec02?t=2196)] [Slide 13]

  - Context: Live Claude Opus open-web test across FY20–FY26 concalls without uploading files manually.
  - Data/details: Out of **22 tracked guidances**, **14 were Red (not met)**, **7 Yellow**, and only **1 Green** [[0:37:32](/transcripts/ai/AI_Lec02?t=2252)]. Specific misses: ₹2,500 cr FY20 AGM revenue target unachieved 6 years later (revenue at ₹1,860 cr); repeated 15–20% growth guidance vs. **4.3% 5-year CAGR**; annual 12–18 month goalpost shifting; flat CDMO share; 10-year animal health deal producing near-zero revenue in 5 years; **US FDA warning letter** and **Dec 2025 revenue recognition irregularities** (**₹81 cr** revenue reversed); **7.3% ROE** (only debt-to-equity improved) [[0:38:11–0:39:40](/transcripts/ai/AI_Lec02?t=2291)]. *(Slide 13 also notes Q4 FY25 pharma guidance of 12–15% vs. 4% actual, API -8%, CDMO +21%, credibility score **-1**.)*
  - Takeaway: Apply a **50–60% discount factor** to management forward guidance when the tracker exposes serial over-promising [[0:39:07](/transcripts/ai/AI_Lec02?t=2347)].

- **Example:** Deck Case Studies (Mayur Uniquoters, Navin Fluorine, Gravita India) [Slides 12, 14–16]

  - **Mayur Uniquoters (Delivered ✓, Score +2):** Guided 35–36% export growth, 15% 2Y revenue, 24–25% EBITDA margin, 22% OPM by FY27 → Q3 FY26 PAT ₹50.73 cr (+66% YoY), EBITDA margins 24–25% ✓, operating margins already 23.4% (exceeded ✓) [Slide 12].
  - **Navin Fluorine (Exceeded ✓✓, Score +3):** Guided HPP growth, 15,000 MTPA R32 by Q3 FY27, AHF ₹4.5B capex → HPP +38% YoY, CDMO +97% YoY, revenue ₹8.9B (+47.2%), EBITDA +129% YoY (3/3 beats → accumulation signal) [Slide 14].
  - **Gravita India (Mixed ⚠, Score 0):** Vision 2028 (25%+ rev CAGR, 35%+ PAT CAGR, capacity 3.34 → 7 lakh MTPA) → 9M Q3 FY26 PAT +32% (on track), new verticals delivered, but revenue only +9% and capacity crept to 3.40 lakh MTPA (+1.8%, needing ~1.22 lakh/yr vs. 0.06 lakh actual) [Slide 15].

### d) Formulas, metrics & thresholds (if any)

| **Metric/Formula/Screen Filter** | **Definition or Expression** | **Speaker's benchmark/threshold** | **Interpretation** | **Timestamp** |
| --- | --- | --- | --- | --- |
| Credibility Score | +1 (beat/on-track), 0 (mixed), -1 (miss) over 4–8Q | 3+ consecutive beats = bullish; 2+ misses = red flag | Quantifies whether management under-promises or over-promises | [[0:36:59–0:39:40](/transcripts/ai/AI_Lec02?t=2219)] [Slides 16–18] |
| Over-Promiser Discount | Haircut applied to management forward guidance | 50–60% discount factor | Protects valuation models against serial goal-post shifters | [[0:39:07](/transcripts/ai/AI_Lec02?t=2347)] |

### e) Visual aid
```
Upload 4–8 Concalls → Extract Guidance (Metric | Target | Timeline | Confidence)
   ↓
Compare Actual vs. Guided (Green +1 | Yellow 0 | Red -1)
   ↓
Action: +3 Beat (Accumulate) | +2 Delivered (Hold) | 0 Mixed (Monitor) | -1 Miss (Watch/Reduce)
```

### f) Speaker's cautions & common mistakes
- **Clicking "Answer Now" on long PDFs:** Interrupting the model's thinking/reading pass causes it to skip crucial footnotes and auditor notes [[0:32:38–0:33:13](/transcripts/ai/AI_Lec02?t=1958)].
- **Taking management guidance at face value:** Without a 4–8 quarter Walk-the-Talk scorecard, investors miss serial 12–18 month goalpost shifting and governance reversals [[0:38:29–0:39:40](/transcripts/ai/AI_Lec02?t=2309)].

Batch complete: 1-4.

---

# AI-Lec02: Dealing With AI Hallucinations (Step 1B: Stages 5–8)

## AI-Lec02 – Stage 5: IPO / DRHP Forensic Analysis (Omnitech Engineering)  [[0:41:17–0:48:08](/transcripts/ai/AI_Lec02?t=2477)]

### a) What this stage answers
How can an investor use a structured multi-document prompt across a company's DRHP, concall transcripts, and investor presentation to extract IPO proceeds, order-book anomalies, cash-flow divergence, and governance red flags in minutes?

### b) Detailed explanation
Reading an entire Draft Red Herring Prospectus (DRHP) manually takes multiple hours, causing most investors to skip it [[0:45:45–0:47:02](/transcripts/ai/AI_Lec02?t=2745)]. By uploading three primary documents together—the **DRHP**, the latest **concall transcript**, and the **investor presentation**—into Perplexity (or Gemini) with a structured 10-section prompt, the model synthesizes a complete forensic brief in one pass [[0:41:17–0:42:32](/transcripts/ai/AI_Lec02?t=2477), [0:47:02; Slides 4 & 34](/transcripts/ai/AI_Lec02?t=2822)].

**Core Prompt Sections (Transcript + Slides 4 & 34):**

- **Business Overview & Industry/Market Overview:** Core products, build-to-print vs. proprietary model, end-user industries, geographies, market size, growth rate, and domestic/global competitors [[0:41:17–0:43:22; Slide 34](/transcripts/ai/AI_Lec02?t=2477)].
- **Objects of the Issue (IPO Proceeds):** Exact split between fresh issue (debt repayment, capex, working capital) and Offer for Sale (OFS)—checking whether a single promoter is executing a 100% OFS exit where the company receives zero proceeds [[0:41:17](/transcripts/ai/AI_Lec02?t=2477), [0:44:23; Slide 34](/transcripts/ai/AI_Lec02?t=2663)].
- **Management & Governance Audit (Slide 4):** Total promoter/KMP remuneration as a % of PAT, all Related Party Transactions (RPTs) for value extraction, pending legal proceedings, promoter track record, and conflicts of interest (adjacent promoter businesses) [[0:41:17–0:41:59; Slide 4](/transcripts/ai/AI_Lec02?t=2477)].
- **Forensic Red-Flag Checks:** Explicitly instruct the AI to flag: (1) negative operating/free cash flows alongside positive reported profits, (2) sudden profit or order-book spikes immediately before/after the IPO, (3) large OFS exits, (4) auditor qualifications, and (5) legal controversies [[0:41:59](/transcripts/ai/AI_Lec02?t=2519)].

The speaker stresses that the updated prompt library (containing ~100 prompts, including the DRHP prompt) is shared with course members within 24 hours alongside the session recording [[0:47:33](/transcripts/ai/AI_Lec02?t=2853)].

### c) Examples & case studies
- **Example: Omnitech Engineering (IPO / DRHP Forensic Walkthrough)**  [[0:41:17–0:47:02](/transcripts/ai/AI_Lec02?t=2477)]
  - **Context:** Live demonstration of running the multi-document DRHP + concall + investor presentation prompt in Perplexity on an unfamiliar IPO candidate encountered two days prior (used strictly as a research example, not a recommendation) [[0:41:17](/transcripts/ai/AI_Lec02?t=2477), [0:47:02](/transcripts/ai/AI_Lec02?t=2822)].
  - **Data/details:**
    - **Company & Model:** Rajkot (Gujarat)-based manufacturer of high-precision engineered components and assemblies for safety-critical applications; founded as a partnership in 2006, converted to public limited company on October 24 [? year], operating a **build-to-print** model across energy, motion control & automation, and industrial equipment [[0:42:32–0:43:01](/transcripts/ai/AI_Lec02?t=2552)].
    - **Industry Overview:** Global precision engineering market at **\$7,375 million** projected to reach **\$11,615 million (~\$11.6 billion)** (~12% growth); India holds only **3%** global share. Growth drivers: China+1, government support, global upstream oil & gas capex. Local peers: Azad Engineering, MTAR Technologies ("MTR" in STT), PTC Industries, Unimech ("Unimac" in STT), Dynamatic; global peers: Amada/Mori Seiki ("Amira Siki" [?]), Aztec Precision, DMG Mori, Falcon Group [[0:43:22](/transcripts/ai/AI_Lec02?t=2602)].
    - **Objects of the Issue:** Total issue **~₹850 crore** (3.3 crore shares [? verify] sold by promoter), fresh issue **₹520 crore**, **OFS = 40% of total offer**—with **100% of the OFS sold by a single promoter, Uday Kumar Parekh** (company receives zero proceeds from OFS) [[0:43:22–0:44:23](/transcripts/ai/AI_Lec02?t=2602)].
    - **Post-IPO Order Book & Guidance:** Order book as of March 2026 jumped to **₹2,910 crore (10x jump from FY25 close)**, with concall guidance of **35–40% growth** and ~₹3,000 crore [? verify operating cash flow vs. order book] [[0:44:41](/transcripts/ai/AI_Lec02?t=2681), [0:46:25](/transcripts/ai/AI_Lec02?t=2785)].
    - **Cash Flow & Balance Sheet:** Negative cash flows in FY25 and negative free cash flow for the last 2 years alongside **₹264 crore capex** over the last 3 years; **net debt-to-equity of 1.6x** and declining interest coverage ratio [[0:44:41–0:45:45](/transcripts/ai/AI_Lec02?t=2681)].
    - **Concentration & Tariff Risks:** Single mega-order ("Kashmir order" [?]) of **₹995 crore** accounts for **77% of the entire order book**; top 10 customers contribute **~50% of revenue**; **60% of sales come from North America** (export/tariff risk) [[0:45:21–0:45:45](/transcripts/ai/AI_Lec02?t=2721)].
  - **Walkthrough:** Upload DRHP + concall + PPT → run 10-section prompt → immediately spot 100% single-promoter OFS, 10x post-IPO order book jump, 77% single-order concentration, and 2-year negative FCF → investigate concall to see if ₹264 cr capex explains the negative FCF.
  - **Takeaway:** A single structured prompt compresses hours of DRHP reading into an actionable forensic checklist, pinpointing the exact questions (e.g., 10x order jump, negative FCF) to verify in concalls.

### d) Formulas, metrics & thresholds

| **Metric / Prompt Filter** | **Definition or Expression** | **Speaker's Benchmark / Red Flag** | **Interpretation** | **Timestamp** |
| --- | --- | --- | --- | --- |
| Promoter / KMP Pay | Total promoter + KMP remuneration ÷ PAT | Flag if excessive % of PAT | Tests governance and minority-shareholder alignment | [Slide 4] |
| OFS % & Company Proceeds | Offer for Sale ÷ Total Issue Size | Flag large OFS (e.g., 40% OFS, 100% from 1 promoter) | Company gets ₹0 from OFS; verify promoter exit rationale | [[0:41:59](/transcripts/ai/AI_Lec02?t=2519), [0:44:23](/transcripts/ai/AI_Lec02?t=2663)] |
| Cash Flow vs. Profit Divergence | Operating Cash Flow / FCF vs. Reported PAT | Negative CFO/FCF with positive PAT (e.g., 2 yrs negative FCF) | Requires checking if driven by growth capex (₹264 cr) or working-capital stress | [[0:41:59](/transcripts/ai/AI_Lec02?t=2519), [0:44:41–0:45:21](/transcripts/ai/AI_Lec02?t=2681)] |
| Order-Book & Customer Concentration | Single order ÷ Order Book; Top 10 clients ÷ Revenue | 77% single order; ~50% top-10 clients; 60% North America | High cancellation, tariff, and execution risk | [[0:45:21–0:45:45](/transcripts/ai/AI_Lec02?t=2721)] |

### e) Visual aid
**Multi-Document DRHP Forensic Workflow:** Upload (DRHP + Latest Concall + Investor PPT) → Run 10-Section Forensic Prompt → Audit 5 Red Flags (OFS %, Negative CFO/FCF vs. PAT, Post-IPO Order/Profit Spike, RPTs, Concentration) → Investigate Explanations in Concall

### f) Speaker's cautions & common mistakes
- **Skipping the DRHP due to length:** Missing critical governance, OFS, RPT, and concentration risks before investing in recent IPOs [[0:45:45–0:47:02](/transcripts/ai/AI_Lec02?t=2745)].
- **Treating negative FCF as an automatic fraud flag without context:** Negative FCF may stem from high-growth capex (e.g., ₹264 cr over 3 years) rather than accounting manipulation—always cross-check in the concall [[0:45:21](/transcripts/ai/AI_Lec02?t=2721)].

---

## AI-Lec02 – Stage 6: Value-Chain Mapping & Isometric Visuals (NotebookLM)  [[0:48:08–0:56:05](/transcripts/ai/AI_Lec02?t=2888)]

### a) What this stage answers
How do you map an industry or company's entire value chain (including choke points and margin profiles) without uploading files, and convert dense research into clean 3D isometric visual slides using Google NotebookLM?

### b) Detailed explanation
The main speaker brings panelists **Naman** (handling value-chain prompting) and **Sid** (handling Google NotebookLM visual presentations) onto the stage in a Q&A format [[0:48:08–0:49:09](/transcripts/ai/AI_Lec02?t=2888)].

**1. Zero-Upload Value-Chain Prompting (Naman) [[0:49:09–0:50:26](/transcripts/ai/AI_Lec02?t=2949)]**

- Prompt the LLM as a **buy-side analyst**: *"Analyze the value chain for [Company] as if you are a buy-side analyst. Understand who controls each stage, vertical integration, margin profile at each stage, choke points, and how the value chain is migrating."* [[0:49:09](/transcripts/ai/AI_Lec02?t=2949)]
- Even without uploading annual reports or concalls, the model maps raw material sourcing, machinery/technology, manufacturing, and where pricing power sits [[0:49:50](/transcripts/ai/AI_Lec02?t=2990)].

**2. Turning Value Chains & Research into 3D Isometric Slides (Sid & Naman) [[0:50:26–0:56:05](/transcripts/ai/AI_Lec02?t=3026)]**

- **Google NotebookLM** is a free tool that converts closed-context sources (annual reports, concalls, CEO interviews, or Claude-synthesized text) into visual slide decks [[0:48:27](/transcripts/ai/AI_Lec02?t=2907), [0:54:30](/transcripts/ai/AI_Lec02?t=3270), [0:55:29](/transcripts/ai/AI_Lec02?t=3329)].
- **Slide-Count Discipline:** Explicitly specify **5–6 slides** (or 4 slides for concise articulation); default templates generate 10+ slides that dilute focus [[0:50:26](/transcripts/ai/AI_Lec02?t=3026), [0:55:29](/transcripts/ai/AI_Lec02?t=3329)].
- **Visual Prompting Rules:**
  - Instruct the model: *"Use text optimally; use visually self-explanatory graphics; use high-resolution ultra-4K 3D realistic isometric imagery"* [[0:51:00](/transcripts/ai/AI_Lec02?t=3060), [0:54:30](/transcripts/ai/AI_Lec02?t=3270)].
  - **First principle of design:** Avoid overcrowding slides with walls of text, which ruins readability and makes output look generic [[0:51:31](/transcripts/ai/AI_Lec02?t=3091), [0:53:16](/transcripts/ai/AI_Lec02?t=3196)].
- **Blueprint Workflow:** Consolidate all sources (research reports, ARs, concalls, CEO interviews) in **Claude** first, define a slide-by-slide **blueprint** (e.g., uniqueness, moats, CDMO discovery vs. commercialization), and paste that structured text into NotebookLM—compressing work that previously took **two weeks** into minutes [[0:53:16–0:55:29](/transcripts/ai/AI_Lec02?t=3196)].

### c) Examples & case studies
- **Example: Pokarna ("Pokerna" in STT) Value-Chain & Isometric Deck**  [[0:49:09–0:52:05](/transcripts/ai/AI_Lec02?t=2949)]
  - **Context:** Demonstrating zero-upload value-chain mapping and NotebookLM visualization.
  - **Data/details:** Mapped quartz/cord mining → processing → **Bretonstone** ("Britain stone" in STT) slab manufacturing, identifying raw material sources, machinery/tech, and why Bretonstone technology creates high margins and pricing power versus normal stone processing [[0:49:09–0:50:26](/transcripts/ai/AI_Lec02?t=2949), [0:51:31](/transcripts/ai/AI_Lec02?t=3091)].
  - **Takeaway:** Copying value-chain text into NotebookLM with a 5–6 slide 3D isometric prompt turns complex manufacturing economics into an intuitive visual flow.
- **Example: JCOV / CDMO & Rolls-Royce ("Jaco" / "Jacob" [?] in STT) Blueprint Workflow**  [[0:53:16–0:55:29](/transcripts/ai/AI_Lec02?t=3196)]
  - **Context:** Using Claude + NotebookLM for deep business breakdowns.
  - **Data/details:** Uploaded ARs, concalls, and CEO interviews into Claude to split content by sub-segment (e.g., CDMO drug discovery vs. commercialization) and built a 4-slide 3D isometric breakdown for Rolls-Royce [[0:53:52–0:55:29](/transcripts/ai/AI_Lec02?t=3232)].
  - **Takeaway:** Google's backend data gives NotebookLM strong logo and image precision, reducing the need to hop between separate image-generation tools [[0:55:29](/transcripts/ai/AI_Lec02?t=3329)].

### d) Formulas, metrics & thresholds

| **Parameter / Rule** | **Setting / Prompt Instruction** | **Purpose** | **Timestamp** |
| --- | --- | --- | --- |
| Slide Count Limit | Specify **4–6 slides** (instead of default 10) | Keeps visual output focused and uncluttered | [[0:50:26](/transcripts/ai/AI_Lec02?t=3026), [0:55:29](/transcripts/ai/AI_Lec02?t=3329)] |
| Visual Style Cue | 3D realistic isometric imagery + use text optimally | Prevents text overcrowding and generic bullet slides | [[0:51:00](/transcripts/ai/AI_Lec02?t=3060), [0:53:16](/transcripts/ai/AI_Lec02?t=3196)] |

### e) Visual aid
**Claude + NotebookLM Visual Blueprint Pipeline:** Consolidate Sources (ARs, Concalls, CEO Interviews) in Claude → Structure Value Chain / Blueprint (Moats, Chokepoints, Margins) → Paste into NotebookLM (Closed Context) → Prompt: 4–6 Slides + 3D Isometric Graphics + Optimal Text

### f) Speaker's cautions & common mistakes
- **Omitting slide-count and text-density limits:** Letting NotebookLM use its default 10-slide layout produces text-heavy, unreadable slides [[0:50:26](/transcripts/ai/AI_Lec02?t=3026), [0:51:31](/transcripts/ai/AI_Lec02?t=3091), [0:53:16](/transcripts/ai/AI_Lec02?t=3196)].

---

## AI-Lec02 – Stage 7: Presentations, YouTube Infographics & Interactive Dashboards  [[0:56:05–1:08:24](/transcripts/ai/AI_Lec02?t=3365)]

### a) What this stage answers
How do you combine Perplexity, Claude, and NotebookLM to generate concise slide decks, 1-page YouTube infographics/videos, and interactive "liquid glass" stock dashboards?

### b) Detailed explanation
**1. Closed-Context Slide Decks, Podcasts & YouTube-to-Infographics (NotebookLM) [[0:56:05–1:04:22](/transcripts/ai/AI_Lec02?t=3365)]**

- **Short, Precise Prompts in NotebookLM:** Unlike other LLMs, keep NotebookLM slide-generation prompts short and precise (e.g., *"You are an expert research analyst and graphic designer; depict value chain and growth drivers using 3D isometric graphics on a dark background; 5–6 slides"*—sweet spot **10–15 slides** for broader decks, vs. **60 slides** which overwhelms) [[0:57:08–0:58:23](/transcripts/ai/AI_Lec02?t=3428)]. Adding overly long prompts in NotebookLM strips away its creative touch [[0:57:08](/transcripts/ai/AI_Lec02?t=3428)].
- **YouTube Integration (Unique to Google):** Neither Perplexity nor Claude accepts YouTube URLs directly, whereas NotebookLM ingests YouTube podcasts/videos natively to generate **mind maps**, **single-page infographics**, **audio overviews**, and **video overviews** (e.g., 7-minute explainer videos to listen to on a walk) [[0:58:23–1:00:34](/transcripts/ai/AI_Lec02?t=3503)].
- **Source Cleanliness & Free-Tier Limits:** Feed clean inputs (investor presentations, ARs, or Claude-synthesized summaries) rather than cluttered raw concalls for sharper visuals [[1:03:11](/transcripts/ai/AI_Lec02?t=3791)]. Note that NotebookLM enforces usage/credit limits (~**50 slides/month** on standard/free usage) [[1:03:52](/transcripts/ai/AI_Lec02?t=3832)].

**2. Perplexity Source Accuracy & Interactive Stock Dashboards [[0:57:08](/transcripts/ai/AI_Lec02?t=3428), [1:04:22–1:08:24; Slides 23–24](/transcripts/ai/AI_Lec02?t=3862), 31]**

- **Perplexity + Claude Two-Step Research (Slide 24):** Generate a sourced preliminary report in Perplexity, then upload the Annual Report to Claude to verify every claim and flag contradictions in under 30 minutes [Slide 24].
- **Monday Morning Portfolio Dashboard (Slide 23):** Run a 5-column Perplexity prompt across 15–20 holdings every Monday morning (15 minutes) to track 14-day material news, SEBI filings, upcoming events, insider activity, and analyst consensus [Slide 23].
- **Interactive Stock Analysis Dashboard (Perplexity):** With one reusable prompt (*"Build an interactive stock analysis dashboard for [Company, Ticker] with a dark finance theme, liquid glass UI effect..."*), Perplexity builds a multi-tab web dashboard in ~10 minutes covering: IPO/listing/current price, undervaluation commentary, bull/bear cases, financial model (YoY growth, quarterly revenue, EBITDA margin), forward P/E with source citations (e.g., Q3 FY26 PPT), peer multiples, global players, import/export data, industry outlook, and **Porter's Five Forces** (1–5 rating + 3-year change) [[1:04:22–1:08:24; Slide 31](/transcripts/ai/AI_Lec02?t=3862)].

### c) Examples & case studies
- **Example: Gravita India ("Gravity India" in STT)**  [[0:56:38–0:58:23](/transcripts/ai/AI_Lec02?t=3398)]
  - **Context:** Uploading PPT + concalls into NotebookLM for a 5–6 slide dark-background 3D isometric deck.
  - **Takeaway:** Providing all primary sources step-by-step raises visual and factual accuracy.
- **Example: Acutas Chemicals ("Acutas" / "Accutos" in STT) Video Overview**  [[1:00:07–1:01:54](/transcripts/ai/AI_Lec02?t=3607)]
  - **Context:** Testing NotebookLM's auto-generated 7-minute video overview from uploaded presentation sources.
  - **Data/details:** Highlighted Q3 FY26 performance: **revenue +43%**, **EBITDA +119%**, representing a **1,335 bps profit margin expansion** driven by operational efficiency [[1:00:34–1:01:17](/transcripts/ai/AI_Lec02?t=3634)].
  - **Takeaway:** Audio/video overviews convert financial results into audio-visual briefings for commutes/walks (though accuracy must still be verified) [[1:00:07](/transcripts/ai/AI_Lec02?t=3607)].
- **Example: Infotech / Surveillance & Entero Healthcare Dashboards**  [[1:04:51–1:08:24](/transcripts/ai/AI_Lec02?t=3891)]
  - **Context:** Building multi-tab Perplexity interactive dashboards.
  - **Data/details:**
    - **Infotech / Video Surveillance Dashboard:** Prompted Perplexity to check undervaluation, update analyst estimates, pull multiples and order books for global peers **Prama** and **Hikvision**, incorporate **Claude's list of unlisted Indian competitors**, and assess **STQC** regulatory impact—citing Q3 FY26 presentations [[1:05:18–1:06:36](/transcripts/ai/AI_Lec02?t=3918)].
    - **Entero Healthcare ("Intro" / "Taro" [?] in STT):** Built an identical dashboard showing listed competitors like **MedPlus** ("Met Plus") and **Apollo** [[1:06:36–1:08:24](/transcripts/ai/AI_Lec02?t=3996)].
  - **Takeaway:** Swapping only the company name and ticker in the reusable "liquid glass UI" prompt generates a complete peer, valuation, and industry dashboard in ~10 minutes.

### d) Formulas, metrics & thresholds

| **Workflow / Setting** | **Target Value / Rule** | **Purpose** | **Timestamp** |
| --- | --- | --- | --- |
| NotebookLM Deck Sweet Spot | **5–6 slides** (concise) / **10–15 slides** (full); avoid 60 slides | Preserves visual quality and stays within ~50 slides/month cap | [[0:58:23](/transcripts/ai/AI_Lec02?t=3503), [1:03:52](/transcripts/ai/AI_Lec02?t=3832)] |
| Monday Portfolio Check | **15 minutes** every Monday across **15–20 holdings** | Tracks 14-day news, SEBI filings, events, insiders, consensus | [Slide 23] |
| Porter's Five Forces Prompt | **1–5 rating** per force + Indian evidence + **3-year trend** | Structured competitive moat evaluation inside dashboards | [[1:08:24; Slide 31](/transcripts/ai/AI_Lec02?t=4104)] |

### e) Visual aid
None required (covered by the Perplexity + Claude + NotebookLM dashboard & deck workflows above).

### f) Speaker's cautions & common mistakes
- **Over-prompting NotebookLM or feeding cluttered inputs:** Long, rigid prompts kill NotebookLM's creative visual layout, and messy raw concalls produce cluttered graphics [[0:57:08](/transcripts/ai/AI_Lec02?t=3428), [1:03:11](/transcripts/ai/AI_Lec02?t=3791)].
- **Assuming generated video overviews are 100% error-free:** The speaker explicitly noted not yet verifying full accuracy on auto-generated videos [[1:00:07](/transcripts/ai/AI_Lec02?t=3607)].

---

## AI-Lec02 – Stage 8: Tool Muscle Memory, Meta-Prompting & Next-Session Handoff  [[1:08:24–1:17:07](/transcripts/ai/AI_Lec02?t=4104)]

### a) What this stage answers
Which AI tool combinations should different investors master without getting overwhelmed by daily AI launches, how does the "Meta-Prompting" cheat code solve prompt-writing blocks, and what is the 90-day implementation roadmap?

### b) Detailed explanation
**1. Tool Muscle Memory Over Tool-Hopping [[1:07:45–1:11:30; Slide 46](/transcripts/ai/AI_Lec02?t=4065)]**

- Because new AI tools launch daily, chasing every tool causes overwhelm [[1:07:45](/transcripts/ai/AI_Lec02?t=4065), [1:10:20](/transcripts/ai/AI_Lec02?t=4220)]. Build muscle memory on **1–2 core pairs**: **Claude + Perplexity** (primary research pair) or **Gemini + NotebookLM** (plus ChatGPT for basic tasks) [[1:07:45](/transcripts/ai/AI_Lec02?t=4065), [1:09:18](/transcripts/ai/AI_Lec02?t=4158), [1:10:20](/transcripts/ai/AI_Lec02?t=4220)].
- **Role-Based Tool Allocation (Slide 46):**
  - *22-Year-Old Student (₹0/mo):* Free ChatGPT + Free Claude + Perplexity + NotebookLM; start by uploading 1 annual report.
  - *35-Year-Old Working Professional (₹1,700–3,400/mo):* Claude Pro + Perplexity Pro; non-negotiable 15-min Monday portfolio check.
  - *60-Year-Old Retiree with 25 Stocks (₹1,700/mo):* Claude Pro; run the 9-point forensic red-flag prompt across all holdings.
  - *Full-Time Investor (₹3,400/mo):* Claude Pro + Perplexity Pro + Gemini Deep Research; earnings season blitz (15 companies in 2 hours) + Google Sheets dashboard.
- Use **Claude Projects** to organize recurring weekly stock-scanning workflows in one workspace [[1:11:39–1:12:14](/transcripts/ai/AI_Lec02?t=4299)].

**2. The Ultimate Cheat Code: Meta-Prompting [[1:12:14–1:15:16](/transcripts/ai/AI_Lec02?t=4334)]**

- **Prompt engineering as modern coding:** English is the new programming language [[1:14:19](/transcripts/ai/AI_Lec02?t=4459)].
- Whenever stuck writing a complex prompt, use **Meta-Prompting**—ask the AI itself to write the prompt for you (e.g., *"I am teaching a course on AI for investing to SOIC students. Give me a detailed prompt that I can use to make a bull/bear/base valuation scenario analysis of any business and compare it with peers"*—analogous to GTA cheat codes for a helicopter or jetpack) [[1:12:14–1:15:01](/transcripts/ai/AI_Lec02?t=4334)].
- The AI generates an institutional-grade prompt with role context, data-verification rules (Screener, BSE, investor PPTs), revenue/margin scenario assumptions, valuation methodologies (P/E, IRR, EV/EBITDA), and a placeholder [Company Name / Ticker] (e.g., Minda Corp on NSE) [[1:13:17–1:15:53](/transcripts/ai/AI_Lec02?t=4397)].

**3. Bull/Base/Bear Excel Valuation, AI Limits & 90-Day Roadmap [[1:15:53–1:17:07; Slides 47–55](/transcripts/ai/AI_Lec02?t=4553)]**

- **Scenario Valuation Output:** Prompts can output full line-item Excel models with explicit assumptions for Bull, Base, and Bear PAT [[1:15:53](/transcripts/ai/AI_Lec02?t=4553)].
- **What AI Cannot Do (Slides 47 & 49):** AI cannot predict stock prices, replace investment judgment/risk tolerance, conduct physical channel checks (factory/dealer visits), guarantee accuracy (*"Everything AI outputs is a DRAFT. You are the editor"*), or provide emotional discipline. Never upload confidential/insider data; verify every number against BSE/NSE/Screener/ARs [Slides 47, 49].
- **90-Day Roadmap (Slides 48, 50–53):** Days 1–14 (Foundation: 4 free tools, 1st AR, 9-point Forensic, Piotroski/DuPont) → Days 15–30 (Portfolio Audit: Monday check, forensic scan on all holdings, Sheets tracker, top-3 peer check) → Days 31–60 (Earnings System: Quartr/BSE transcripts, Concall Brief, Walk-the-Talk +1/–1 credibility scores) → Days 61–90 (5 brokerage reports in NotebookLM, Porter's sector map, personal prompt library).
- **Next Session Handoff:** Deep-dive research reports, forensic analysis, **Simrat's** international stock screening class (requiring light coding), Saturday 9 AM watchlist/newsletter automation, and StockScans walkthroughs [[1:15:53–1:17:07](/transcripts/ai/AI_Lec02?t=4553)].

### c) Examples & case studies
- **Example: Meta-Prompting Bull/Bear/Base & Peer Valuation**  [[1:12:44–1:15:53](/transcripts/ai/AI_Lec02?t=4364)]
  - **Context:** Generating a reusable institutional-grade valuation prompt inside ChatGPT/Perplexity.
  - **Data/details:** Produced a structured prompt enforcing pre-analysis verification from Screener, BSE, and presentations, P/E or IRR or EV/EBITDA valuation, and peer comparison—ready to run by swapping [Ticker] (illustrated with **Minda Corp** on NSE) [[1:13:17–1:15:53](/transcripts/ai/AI_Lec02?t=4397)].
- **Example: Gravita India Bull / Base / Bear PAT Model**  [[1:15:53](/transcripts/ai/AI_Lec02?t=4553)]
  - **Context:** Detailed Excel scenario modeling output.
  - **Data/details:** Bull case PAT **₹918 crore** (+529 cr [? verify wording]), Base case **₹722 crore**, Bear case **₹471 crore**, with line-item assumptions bifurcated [[1:15:53](/transcripts/ai/AI_Lec02?t=4553)].
  - **Takeaway:** Scenario prompts separate explicit Bull/Base/Bear assumptions rather than anchoring to a single point estimate.

### d) Formulas, metrics & thresholds

| **Metric / Rule** | **Benchmark / Structure** | **Purpose** | **Timestamp** |
| --- | --- | --- | --- |
| Credibility Scoring (90-Day Plan) | **+1** beat/on-track, **–1** miss | Quantifies management Walk-the-Talk across 4–5 holdings (Days 46–55) | [Slide 52] |
| Meta-Prompt Template | "Give me a detailed prompt to [goal]..." | Generates structured prompts with role, data-check & valuation rules | [[1:12:44–1:15:01](/transcripts/ai/AI_Lec02?t=4364)] |

### e) Visual aid
**90-Day AI Investing Roadmap (Slides 48, 50–53):** Days 1–14: Foundation (4 Tools + 1st AR + Forensic + DuPont) → Days 15–30: Portfolio Audit (Monday Check + All-Holdings Forensic + Sheets) → Days 31–60: Earnings Machine (Concall Briefs + Walk-the-Talk +1/–1 Scores) → Days 61–90: Compounding Edge (5 Brokerage Reports + Sector Map + Prompt Library)

### f) Speaker's cautions & common mistakes
- **Tool-hopping across daily AI releases:** Wastes time; master 1–2 tool pairs (Claude + Perplexity or Gemini + NotebookLM) instead [[1:07:45–1:10:55](/transcripts/ai/AI_Lec02?t=4065)].
- **Treating AI outputs as final truth or investment advice:** AI is a draft engine that cannot predict prices, do channel checks, or replace human judgment—always verify against primary filings [Slides 47, 49].

Batch complete: 5-8.

---

# AI-Lec02: Dealing With AI Hallucinations (Step 1C: Master Lists, Self-Test & Coverage Check)

## 6. CONSOLIDATED FORMULA & METRIC SHEET

| Metric / Screen | Formula / Filter Condition | Speaker's Benchmark | When to Use | Stage | Timestamp |
| :--- | :--- | :--- | :--- | :---: | :--- |
| **1-Page Triage Budget** | Time to review StockScans breakout hits | 22–25 mins for 22 stocks (90 sec scan/page) | Filtering unfamiliar scan hits before deep research | Stage 1, 3 | [[0:01:52–0:02:26](/transcripts/ai/AI_Lec02?t=112), [0:14:48](/transcripts/ai/AI_Lec02?t=888)] |
| **Trigger Conviction Tiers** | High / Medium / Optionality | 12–36M P&L impact vs. 4–5Y uncertain optionality | Prioritizing growth triggers in 1-page thesis | Stage 3 | [[0:16:20](/transcripts/ai/AI_Lec02?t=980), [0:24:46–0:25:16](/transcripts/ai/AI_Lec02?t=1486)] |
| **Walk-the-Talk Credibility Score** | +1 (beat/on-track), 0 (mixed), -1 (miss) across 4–8Q concalls | ≥ 3 consecutive beats = bullish; ≥ 2 misses = red flag | Evaluating management execution vs. promises | Stage 4 | [[0:36:59–0:39:40](/transcripts/ai/AI_Lec02?t=2219)] [Slides 16–18] |
| **Over-Promiser Discount Factor** | Haircut applied to management forward guidance | 50–60% discount factor | Valuation modeling for serial goalpost shifters | Stage 4 | [[0:39:07](/transcripts/ai/AI_Lec02?t=2347)] |
| **Promoter / KMP Pay Ratio** | Total promoter + KMP remuneration ÷ PAT | Flag if excessive % of PAT | DRHP and Annual Report governance audit | Stage 5 | [Slide 4] |
| **OFS % & Company Proceeds** | Offer for Sale ÷ Total Issue Size | Flag large OFS (e.g., 40% OFS, 100% from 1 promoter) | Checking IPO exit rationale (company gets ₹0 from OFS) | Stage 5 | [[0:41:59](/transcripts/ai/AI_Lec02?t=2519), [0:44:23](/transcripts/ai/AI_Lec02?t=2663)] |
| **Cash Flow vs. Profit Divergence** | Operating Cash Flow / FCF vs. Reported PAT | Negative CFO/FCF with positive PAT (e.g., 2 yrs negative FCF) | DRHP/AR forensic audit (check capex vs. working capital) | Stage 5 | [[0:41:59](/transcripts/ai/AI_Lec02?t=2519), [0:44:41–0:45:21](/transcripts/ai/AI_Lec02?t=2681)] |
| **Order-Book & Client Concentration** | Single order ÷ Order Book; Top 10 clients ÷ Revenue | 77% single order; ~50% top-10 clients; 60% North America | Assessing IPO cancellation and tariff risks | Stage 5 | [[0:45:21–0:45:45](/transcripts/ai/AI_Lec02?t=2721)] |
| **NotebookLM Slide Count** | Target slide count in slide-deck prompt | 4–6 slides (concise) / 10–15 slides (full); ~50 slides/mo limit | Preventing cluttered, generic 10–60 slide decks | Stage 6, 7 | [[0:50:26](/transcripts/ai/AI_Lec02?t=3026), [0:55:29](/transcripts/ai/AI_Lec02?t=3329), [0:58:23](/transcripts/ai/AI_Lec02?t=3503), [1:03:52](/transcripts/ai/AI_Lec02?t=3832)] |
| **Monday Portfolio Check** | 5-column Perplexity prompt on 15–20 holdings | 15 minutes every Monday morning | Tracking 14-day news, SEBI filings, events, insiders | Stage 7 | [Slide 23] |
| **Porter's Five Forces Rating** | 1–5 rating per force + Indian evidence + 3-year trend | Structured competitive moat evaluation | Inside interactive stock dashboards | Stage 7 | [[1:08:24](/transcripts/ai/AI_Lec02?t=4104)] [Slide 31] |
| **Credibility Score (90-Day Plan)** | +1 beat/on-track, -1 miss | Track across 4–5 holdings in Days 46–55 | Building systematic earnings-season discipline | Stage 8 | [Slide 52] |

---

## 7. GLOSSARY

- **Hallucination:** When an LLM sounds confident and invents plausible-sounding numbers or facts even when its grounding is weak [[0:06:32–0:07:04](/transcripts/ai/AI_Lec02?t=392)] [Slide 56].
- **Closed-Context Research:** Uploading specific documents (e.g., into NotebookLM) and restricting the AI to answer strictly from those files [[0:03:02](/transcripts/ai/AI_Lec02?t=182)].
- **Open-Context Research:** Allowing an AI tool (Claude, ChatGPT, Gemini, Perplexity) to search across web sources, filings, and announcements [[0:03:24](/transcripts/ai/AI_Lec02?t=204)].
- **Master Anti-Hallucination Prompt:** Instruction forcing the LLM to answer only from provided documents, avoid outside knowledge, cite supporting evidence/page numbers, and say "not found in provided material" when missing [[0:09:11](/transcripts/ai/AI_Lec02?t=551)] [Slide 58].
- **Facts vs. Interpretation Separation:** Two-layer prompting where Layer 1 extracts verbatim management quotes only and Layer 2 interprets what the commentary means in a separate section [[0:10:12](/transcripts/ai/AI_Lec02?t=612)] [Slide 57].
- **1-Page Growth Triggers Prompt:** Structured prompt generating a 90-second-scannable snapshot, 5–7 quantified growth triggers (High/Medium/Optionality), consensus check, and trigger scorecard [[0:14:17–0:16:54](/transcripts/ai/AI_Lec02?t=857)].
- **Walk the Talk (Guidance Tracker):** Color-coded (Green/Yellow/Red) concall scorecard comparing management's historical guidance against actual outcomes [[0:36:01–0:40:14](/transcripts/ai/AI_Lec02?t=2161)] [Slides 10–18].
- **DRHP (Draft Red Herring Prospectus):** Pre-IPO filing audited via a 10-section prompt alongside concalls and investor presentations for OFS, RPTs, and cash-flow red flags [[0:41:17–0:47:02](/transcripts/ai/AI_Lec02?t=2477)].
- **OFS (Offer for Sale):** IPO share sale by existing promoters/investors where the company receives zero proceeds [[0:44:23](/transcripts/ai/AI_Lec02?t=2663)].
- **3D Isometric Visuals:** NotebookLM slide-deck visual style prompt used to depict manufacturing value chains without text overcrowding [[0:51:00–0:52:05](/transcripts/ai/AI_Lec02?t=3060)].
- **Liquid Glass UI Effect:** Visual styling instruction in Perplexity interactive stock dashboards that makes elements glow on hover [[1:07:45](/transcripts/ai/AI_Lec02?t=4065)].
- **Meta-Prompting:** Asking an LLM to write a detailed, structured prompt for you when you are stuck (analogous to GTA cheat codes) [[1:12:14–1:15:01](/transcripts/ai/AI_Lec02?t=4334)].

---

## 8. EXAMPLES INDEX

| Company / Example | Sector | Concept Illustrated | Stage | Timestamp |
| :--- | :--- | :--- | :---: | :--- |
| **Thermax, Landmark Pharma [?], Entero Healthcare** | Capital Goods / Pharma / Healthcare | StockScans 22-stock short-term breakout triage (22–25 mins) | Stage 1 | [[0:01:07–0:02:26](/transcripts/ai/AI_Lec02?t=67)] |
| **Polycab India** [? STT: "polycap"] | Wires & Cables | Uploading AR locally with "no outside knowledge"; Project Leap (₹20,000 cr), FMEG breakeven, 26–27% market share, Project Spring | Stage 2, 4 | [[0:08:07–0:09:11](/transcripts/ai/AI_Lec02?t=487), [0:30:14–0:34:42](/transcripts/ai/AI_Lec02?t=1814)] |
| **Acutas Chemicals** [? STT: "acute as" / "Accudas"] | Specialty Chemicals / CDMO | 1-page Growth Triggers (Fermion/Nubeqa ₹570 cr+ CY28 potential, ₹1,000 cr+ CDMO goal); NotebookLM 7-min video (+43% rev, +119% EBITDA, 1,335 bps margin expansion) | Stage 3, 7 | [[0:19:20–0:22:17](/transcripts/ai/AI_Lec02?t=1160), [1:00:07–1:01:54](/transcripts/ai/AI_Lec02?t=3607)] |
| **Inox India** | Cryogenic Equipment | Live 1-page Growth Triggers demo (ROE 25–30%, ROCE 33–35%, 4x domestic share, Savli ₹100 cr → ₹400–600 cr rev, ₹1,000+ cr exports) | Stage 3 | [[0:13:32–0:14:17](/transcripts/ai/AI_Lec02?t=812), [0:22:17–0:28:25](/transcripts/ai/AI_Lec02?t=1337)] |
| **Hikal** [? STT: "Hickel" / "Gigani"] | Pharma / Agrochemicals | Walk-the-Talk tracker exposing 14 Red / 7 Yellow / 1 Green guidances, ₹2,500 cr vs. ₹1,860 cr rev, US FDA letter, ₹81 cr reversal, 50–60% discount factor | Stage 4 | [[0:36:36–0:39:40](/transcripts/ai/AI_Lec02?t=2196)] [Slide 13] |
| **Mayur Uniquoters, Navin Fluorine, Gravita India** | Textiles / Fluorochemicals / Recycling | Walk-the-Talk scores (+2 Delivered, +3 Exceeded, 0 Mixed); NotebookLM 5–6 slide deck (Gravita); Bull/Base/Bear PAT (₹918/722/471 cr) | Stage 4, 7, 8 | [[0:56:38–0:58:23](/transcripts/ai/AI_Lec02?t=3398), [1:15:53](/transcripts/ai/AI_Lec02?t=4553)] [Slides 12, 14–16] |
| **Omnitech Engineering** | Precision Engineering | Multi-doc DRHP forensic audit (₹850 cr IPO, 40% OFS 100% by Uday Kumar Parekh, ₹2,910 cr order book 10x jump, 77% single order, 2-yr negative FCF, ₹264 cr capex) | Stage 5 | [[0:41:17–0:47:02](/transcripts/ai/AI_Lec02?t=2477)] |
| **Pokarna** [? STT: "Pokerna"] | Engineered Stone / Quartz | Zero-upload value-chain prompt + NotebookLM 3D isometric slides (Bretonstone tech pricing power) | Stage 6 | [[0:49:09–0:52:05](/transcripts/ai/AI_Lec02?t=2949)] |
| **JCOV / Rolls-Royce** [? STT: "Jaco" / "Jacob"] | CDMO / Aerospace | Claude-synthesized blueprint + NotebookLM 4-slide 3D isometric breakdown | Stage 6 | [[0:53:16–0:55:29](/transcripts/ai/AI_Lec02?t=3196)] |
| **Infotech / Surveillance (Prama, Hikvision) & Entero Healthcare (MedPlus, Apollo)** | Video Surveillance / Healthcare Dist. | Perplexity "liquid glass UI" interactive stock dashboards with global/unlisted peer multiples and STQC impact | Stage 7 | [[1:04:51–1:08:24](/transcripts/ai/AI_Lec02?t=3891)] |
| **Minda Corp** | Auto Ancillary | Ticker placeholder example for Meta-Prompting Bull/Bear/Base peer valuation | Stage 8 | [[1:15:16](/transcripts/ai/AI_Lec02?t=4516)] |

---

## 9. Q&A HIGHLIGHTS

- **Free version vs. paid tools for DRHP & NotebookLM?** → Prompt library (including DRHP prompt) works across tools; NotebookLM is free up to ~50 slides/month before credit limits apply [[0:47:33](/transcripts/ai/AI_Lec02?t=2853), [1:03:52](/transcripts/ai/AI_Lec02?t=3832)].
- **Ranking of AI tools (Panelist Sid)?** → Instead of ranking tools that change daily, build a workflow in Claude (or Perplexity/Gemini) and feed clean outputs into NotebookLM through trial and error [[1:10:20–1:10:55](/transcripts/ai/AI_Lec02?t=4220)].
- **Can you prompt NotebookLM to customize its auto-generated video overview?** → Yes, you can pass a prompt specifying the desired video focus rather than using only default generation [[1:01:54](/transcripts/ai/AI_Lec02?t=3714)].

---

## 10. CONCLUSION & NEXT STEPS

- **Closing & Resources:** The updated **Library of Prompts** (~100 prompts, including Growth Triggers, Annual Report, Walk-the-Talk, DRHP, Market Dashboards, and Bull/Bear/Base valuation) will be shared with course members alongside the session recording within 24 hours [[0:47:33](/transcripts/ai/AI_Lec02?t=2853), [1:17:07](/transcripts/ai/AI_Lec02?t=4627)].
- **Homework / Practice:** Test the 3D isometric value-chain prompt in NotebookLM on a growth company and tag SOIC on Twitter/X [[1:02:32](/transcripts/ai/AI_Lec02?t=3752)]; build muscle memory on 1–2 tool pairs (Claude + Perplexity or Gemini + NotebookLM) [[1:07:45–1:10:55](/transcripts/ai/AI_Lec02?t=4065)].
- **Upcoming Sessions:** Detailed equity research reports, forensic analysis, **Simrat's** international Stage 2 stock screening session (involving light coding), and Saturday 9:00 AM watchlist/newsletter automation [[1:15:53–1:17:07](/transcripts/ai/AI_Lec02?t=4553)].

---

## 11. SELF-TEST

1. **Why do LLMs hallucinate financial numbers, and which 8 topics belong on the Hallucination Red-Flag List?**
   - *Answer:* LLMs predict the statistically next likely word rather than verifying truth. Red-flag topics: future projections, TAM numbers, regulatory/legal claims, reasons for stock price movement, competitor market share, promoter commentary, channel checks, and latest news (Stage 2).
2. **Write the 4-step Anti-Hallucination Workflow and the two-layer Facts vs. Interpretation rule.**
   - *Answer:* Source → Extract → Verify → Interpret. Layer 1 extracts verbatim management quotes only (no paraphrasing); Layer 2 interprets implications in a separate section (Stage 2).
3. **Applied: Using the Acutas Chemicals 1-page trigger math, if Bayer guides €3 billion peak sales for Nubeqa by CY30, at 3.5% intermediate value share and 50% wallet share, what is Acutas's addressable revenue?**
   - *Answer:* ₹570 crore+ by CY28 (contributing toward management's ₹1,000 crore+ CDMO revenue goal by FY28) (Stage 3).
4. **Applied: In the Hikal Walk-the-Talk test, 14 of 22 guidances were Red, 7 Yellow, and 1 Green, with a 4.3% 5-year CAGR vs. 15–20% guidance. What discount factor does the speaker apply to management's forward guidance?**
   - *Answer:* A 50–60% discount factor (Stage 4).
5. **What is the difference between High (+1), Medium (0), and Low (-1) confidence language in management concalls, and what triggers a bullish vs. red-flag signal?**
   - *Answer:* High = "We will / Target is"; Medium = "We expect / Likely to"; Low = "May / Aspire to." 3+ consecutive beats = bullish; 2+ consecutive misses = red flag (Stage 4).
6. **Applied: In Omnitech Engineering's ₹850 crore IPO, 40% is OFS sold 100% by one promoter, and a single ₹995 crore order is 77% of the ₹2,910 crore order book. Why must an investor investigate the 2-year negative FCF in the concall before assuming fraud?**
   - *Answer:* Negative FCF may be explained by high-growth capex (₹264 crore over 3 years) rather than accounting manipulation, so primary concall verification is required (Stage 5).
7. **Why should you specify 4–6 slides (and avoid overly long prompts) when generating a value-chain deck in NotebookLM?**
   - *Answer:* Default 10+ slide templates dilute focus, overly long prompts strip NotebookLM's creative visual touch, and concise prompts with 3D isometric cues prevent text overcrowding (Stages 6–7).
8. **What unique input does NotebookLM accept that Claude and Perplexity cannot process directly?**
   - *Answer:* YouTube video/podcast URLs, converting them into mind maps, infographics, and audio/video overviews (Stage 7).
9. **What is Meta-Prompting, and when should an investor use it?**
   - *Answer:* Asking the AI itself to write a detailed, structured prompt (e.g., for bull/bear/base peer valuation) whenever you are stuck writing a complex prompt (Stage 8).

---

## 12. GAPS & VERIFICATION LIST

- **Phonetic / STT Company & Entity Names Marked `[?]`:**
  - `Landmark Pharma [?]` [[0:01:07](/transcripts/ai/AI_Lec02?t=67)] (Stage 1)
  - `Sonnet 4.6 [? STT: "4.6 onnet"]` [[0:07:04](/transcripts/ai/AI_Lec02?t=424)] (Stage 2)
  - `Polycab [? STT: "polycap"]` [[0:08:38](/transcripts/ai/AI_Lec02?t=518), [0:30:14](/transcripts/ai/AI_Lec02?t=1814)] (Stages 2, 4)
  - `Acutas Chemicals / Nubeqa Darolutamide / Ami Organics [? STT: "acute as" / "nubeka dalutamide" / "amoeia organics"]` and `IndiChem Korea [?]` [[0:19:20–0:21:44](/transcripts/ai/AI_Lec02?t=1160)] (Stage 3)
  - `ITER [? STT: "ITR"]` and `Inox Air Products [? STT: "Anoxair product"]` [[0:22:43](/transcripts/ai/AI_Lec02?t=1363), [0:25:16](/transcripts/ai/AI_Lec02?t=1516)] (Stage 3)
  - `Pro 3.5.1 [? STT: "3.5.1 row"]` [[0:29:44](/transcripts/ai/AI_Lec02?t=1784)] (Stage 4)
  - `Hikal [? STT: "Hickel" / "Gigani"]` [[0:36:36](/transcripts/ai/AI_Lec02?t=2196), [0:39:07](/transcripts/ai/AI_Lec02?t=2347)] (Stage 4)
  - `Amada / Mori Seiki [? STT: "Amira Siki"]`, `Kashmir order [?]`, and `October 24 [? year]` in Omnitech Engineering [[0:42:32–0:45:45](/transcripts/ai/AI_Lec02?t=2552)] (Stage 5)
  - `Pokarna [? STT: "Pokerna"]` and `JCOV / Jacob [? STT: "Jaco" / "Jacob"]` [[0:49:09](/transcripts/ai/AI_Lec02?t=2949), [0:53:16](/transcripts/ai/AI_Lec02?t=3196)] (Stage 6)
  - `Gravita India [? STT: "Gravity India"]` and `Entero Healthcare [? STT: "Intro" / "Taro"]` [[0:56:38](/transcripts/ai/AI_Lec02?t=3398), [1:06:36](/transcripts/ai/AI_Lec02?t=3996)] (Stage 7)
- **Suspect Numbers Marked `[? verify]`:**
  - `₹8–200 cr` (`"8200 crores"` in STT for Inox India semiconductor/data-center cooling revenue) [[0:24:17](/transcripts/ai/AI_Lec02?t=1457)] (Stage 3)
  - `3.3 crore shares` sold by promoter in Omnitech Engineering ₹850 cr IPO (40% OFS = ~₹330–340 cr) [[0:43:22](/transcripts/ai/AI_Lec02?t=2602)] (Stage 5)
  - `~₹3,000 crore` operating cash flow vs. ₹2,910 crore order book in Omnitech Engineering [[0:46:25](/transcripts/ai/AI_Lec02?t=2785)] (Stage 5)
  - Gravita Bull Case PAT `₹918 crore + 529 cr` [[0:15:53 / 1:15:53](/transcripts/ai/AI_Lec02?t=953)] (Stage 8)

---

## 13. COVERAGE CHECK

Full coverage confirmed across `[[0:00:06–1:17:07](/transcripts/ai/AI_Lec02?t=6)]` (Stages 1–8).
