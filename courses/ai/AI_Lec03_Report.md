# AI-Lec03: Using Prompts (Step 1A: Skeleton & Lecture Map)

<!-- SOIC_AUDIO_BANNER_START -->
::: tip 🎧 Interactive Audio Transcript & Reader
Listen to this lecture in audio mode with synchronized text highlighting, keyword search & citations:  
👉 **[Open Interactive Transcript & Audio Player (44:43) →](/transcripts/ai/AI_Lec03)**
:::
<!-- SOIC_AUDIO_BANNER_END -->

## 1. LECTURE HEADER
- **Lecture ID:** AI-Lec03
- **Title:** Using Prompts: StockScans CSV Triage, Bull/Bear/Base Financial Modeling, Peer-to-Peer Valuation, Institutional Memos & Automated Watchlists (Day 2, Part 2)
- **Duration:** [[0:00:06–0:44:43](/transcripts/ai/AI_Lec03?t=6)]
- **PPT used:** Lec03_AI_for_the_Intelligent_Investor_Day_2.pdf (58 slides; shared Day 2 deck covering Prompt Library [Slides 25–35], Live Workflows [Slides 36–40], and 90-Day Roadmap [Slides 48–53], while this session focuses on live screen-share demos of prompts and outputs)
- **Prerequisites referenced:** AI-Lec01 & AI-Lec02 (Day 1 & Day 2 Part 1: 1-page growth thesis prompt, hallucination guardrails, Claude Projects, Perplexity Finance, and StockScans).

---

## 2. KEY LEARNINGS
- **StockScans CSV-to-HTML Triage:** Download CSVs from StockScans (bulk/block deals, Stage 2, volume rocketing, or margin-expansion + P/E < 25–30x screens) and upload them into Claude Projects to generate searchable HTML 1-page growth-thesis pages (e.g., 22 stocks at once, or filtering 197 Stage 2 stocks down to the top 20 by technical strength) [[0:00:06–0:06:15](/transcripts/ai/AI_Lec03?t=6)].
- **Bull / Bear / Base Financial Modeling in Claude:** Paste a structured modeling prompt with a company ticker (using recent concalls, investor presentations, and annual reports) to generate an Excel or Google Sheets P&L model with line-item assumptions, capex, working capital, and weighted fair value—but only *after* studying the business yourself so the LLM cannot fool you [[0:06:15–0:12:46](/transcripts/ai/AI_Lec03?t=375), [0:16:55–0:17:35](/transcripts/ai/AI_Lec03?t=1015)].
- **Peer-to-Peer (P2P) Relative Valuation:** Use a P2P comparison prompt across industry peers (e.g., Gravita India vs. Pondy Oxides vs. Jain Recycling [? STT: "JNV Cyclic" / "Gen recycling"]) to build star-rating scorecards across 3-year revenue growth, margins, debt-to-equity, and EV/EBITDA [[0:12:46–0:16:23](/transcripts/ai/AI_Lec03?t=766)].
- **Institutional-Grade Investment Memo Prompt:** A comprehensive prompt covering value-chain fit, Porter's Five Forces, revenue/product concentration, analyst concall Q&A, tone shifts, capital allocation, red flags, variant perception, bull/bear/base, and key quotes—explicitly enforcing *"skip fluff, prioritize insight density, be critical not agreeable, distinguish facts from interpretation"*—has been run on 80–90 companies (e.g., Narayana Hrudayalaya, Inox India) [[0:17:35–0:24:15](/transcripts/ai/AI_Lec03?t=1055)].
- **Automated Saturday Watchlist Briefings:** Set up recurring Saturday 9:00 AM scheduled tasks in Perplexity Finance (or ChatGPT/Claude/Gemini) to email a newsletter summarizing corporate capex, industry/regulatory news, and supply-chain developments (with clickable sources) for every watchlist stock [[0:25:26–0:29:39](/transcripts/ai/AI_Lec03?t=1526)].
- **200-DMA Breadth & Bear-Market Accumulation:** In Q&A, pair valuation accumulation (Nifty P/E 17–21x, trimming at 25–26x) with a 200-DMA market-breadth indicator—deploying cash tranches when <20% of stocks trade above their 200-DMA and reducing equity exposure when >80% (93–98% at peaks) trade above it [[0:34:39–0:39:37](/transcripts/ai/AI_Lec03?t=2079)].
- **US FDA Form 483 Triage with Claude:** Upload Form 483 observations into Claude to assess severity: 1 procedural observation without data-integrity issues (e.g., Aarti Pharmalabs [? STT: "adi farm" / "Aalti Pharma"]) typically leads to NAI/VAI, whereas 5–10+ observations or data-integrity issues risk OAI/Warning Letters [[0:40:41–0:41:48](/transcripts/ai/AI_Lec03?t=2441)].

---

## 3. LECTURE MAP

| **Stage #** | **Stage Title** | **Timestamp Range** | **Slides** | **Core Concepts** | **Examples/Companies Used** | **TVGP Tag** |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | StockScans CSV Integration & One-Page Growth Thesis Triage | [[0:00:06–0:06:15](/transcripts/ai/AI_Lec03?t=6)] | — (Live Demo) | Downloading StockScans CSVs (bulk/block deals, Stage 2, volume rocketing, margin + P/E < 25–30x); Claude Projects HTML 1-pager; Stage 2 top-20 shortlist (197 → 20); daily Vahan data tool | ACME Solar [? STT: "Act, Solaris" / "Acme Solit"], Ather Energy [? "Ether energy"], Strides Pharma [? "strides for us"], Genesys [? "Genesos"], Dalmia Sugar [? "Dalme Sugar"], Fermenta Biotech [? "Firminta Biotech"], Piramal Finance [? "Pyromul Finance"] | [TVGP: Growth] |
| 2 | Bull / Bear / Base Financial Modeling in Claude | [[0:06:15–0:12:46](/transcripts/ai/AI_Lec03?t=375)] | — (Live Demo) | Copy-paste modeling prompt for Excel/Google Sheets; line-item P&L assumptions from concalls/PPTs/ARs; weighted valuation; prerequisite to study business before modeling | Gravita India (RMI copper acquisition ₹910–950 cr, ₹19–20/kg margin, ₹1,200 cr capex, FY26 PAT ₹325 cr → FY29 ₹722 cr, 14.3x/18.6x vs. 25–30x P/E) | [TVGP: Growth, Valuation] |
| 3 | Peer-to-Peer (P2P) Valuation & Relative Positioning Analysis | [[0:12:46–0:16:23](/transcripts/ai/AI_Lec03?t=766)] | — (Live Demo) | P2P comparison prompt; star-rating scorecard; 3Y revenue growth, PAT margin, D/E, EV/EBITDA; valuation gap & GARP vs. deep value positioning | Gravita India vs. Pondy Oxides (POCL) vs. Jain Recycling [? STT: "JNV Cyclic" / "Gen recycling"] (9M FY26 data) | [TVGP: Valuation] |
| 4 | Institutional-Grade Investment Memo Prompt (NH & Inox India) | [[0:16:23–0:25:26](/transcripts/ai/AI_Lec03?t=983)] | Slides 25–35 (Prompt Library ref.) | 13–14 page institutional memo prompt (business model, Porter's Five Forces, concall Q&A, tone shifts, RPTs/red flags, capital allocation, variant perception, technicals, facts vs. opinion); 80–90 companies processed | Narayana Hrudayalaya (NH: lowest ARPOB, cluster consolidation, UK acquisition, 24% ROCE), Inox India (by Simrath [?]) | [TVGP: Theme, Growth, Promoter, Valuation] |
| 5 | Automated Saturday Watchlist Briefings & Guidance Tracker | [[0:25:26–0:31:51](/transcripts/ai/AI_Lec03?t=1526)] | Slide 22, 23, 40 (ref.) | Recurring Saturday 9:00 AM scheduled tasks in Perplexity Finance / ChatGPT / Claude / Gemini; source-linked newsletter format; Buffett persona prompt; StockScans 5Y Guidance Tracker; SOIC bundle (SOICSCANS / SOICTRIBE10 [?]) | GPIL [? "Gpil"] (₹7,000 cr capex), Gravita India (battery recycling & fake EPR certificates), Nvidia (\$8B ASML/SK Hynix HBM demand) | — |
| 6 | HVDC Industry Report Preview, Bear-Market Breadth & Q&A | [[0:31:51–0:44:43](/transcripts/ai/AI_Lec03?t=1911)] | — (Q&A & Demo) | 20–25 page HVDC value-chain report preview; 20-month bear market vs. 2011–14 (30 months); Nifty P/E (17–21x buy vs. 25–26x trim) & 200-DMA breadth (<20% deploy vs. >80% trim); 15–20% cash rule; FDA Form 483 triage; closing & Bangalore May 3 meetup | Aarti Pharmalabs [? STT: "adi farm" / "Aalti Pharma"] (1 procedural Form 483 obs. vs. DVC [?] 10+ obs.) | [TVGP: Valuation] |

---

## 4. CONCEPT FLOW
```
Stage 1: StockScans CSV → Claude HTML 1-Page Triage (Find Worthy Ideas)
   ↓
Stage 2: Bull / Bear / Base Financial Model (Quantify Assumptions & Fair Value)
   ↓
Stage 3: Peer-to-Peer (P2P) Scorecard (Compare Relative Valuation & Margins)
   ↓
Stage 4: Institutional Investment Memo (Deep Fundamental + Red-Flag Synthesis)
   ↓
Stage 5: Automated Saturday Watchlist Briefings (Ongoing Monitoring & Updates)
   ↓
Stage 6: HVDC Value Chain Preview + Market Breadth (200-DMA) & FDA 483 Q&A
```

---

## 5. DETAILED STAGE-BY-STAGE NOTES

# AI-Lec03: Using Prompts (Step 1B: Stages 1–3)

## AI-Lec03 – Stage 1: StockScans CSV Integration & One-Page Growth Thesis Triage [[0:00:06–0:06:15](/transcripts/ai/AI_Lec03?t=6)] [TVGP: Growth]

### a) What this stage answers
How can an investor connect StockScans CSV exports (bulk/block deals, Stage 2, volume rocketing, or margin-expansion value screens) with Claude Projects to generate searchable 1-page growth-thesis HTML dashboards in minutes?

### b) Detailed explanation

#### Downloading StockScans CSVs into Claude Projects
To simplify screening across hundreds of listed companies, the speaker integrates **StockScans** exports directly with **Claude Projects** [[0:00:06–0:01:26](/transcripts/ai/AI_Lec03?t=6)]:

1. **Export CSV from StockScans:** Open any StockScans screen—such as Bulk/Block Deals, Volume Rocketing, Stage 2, or Value Stocks (rising margins + P/E < 25–30x)—and download the company list as a CSV file [[0:00:06–0:00:47](/transcripts/ai/AI_Lec03?t=6), [0:02:00](/transcripts/ai/AI_Lec03?t=120), [0:05:51](/transcripts/ai/AI_Lec03?t=351)]. *(Note: Coupon code SOICTRIBE10 [? STT: "S Y C, try 10"] is mentioned for StockScans [[0:02:51](/transcripts/ai/AI_Lec03?t=171)].)*
2. **Upload to Claude Projects with Date Discipline:** Create a dedicated Claude Project, upload the CSV (e.g., tagged *"as of 29th March"*), and run the **1-page growth-thesis prompt** across the entire batch to check which businesses are worth deeper research [[0:00:47–0:01:26](/transcripts/ai/AI_Lec03?t=47), [0:02:51–0:03:20](/transcripts/ai/AI_Lec03?t=171)].
3. **Generate a Searchable HTML Page:** Instruct Claude to compile all outputs (e.g., 22 companies) into a single searchable **HTML page** [[0:01:26–0:02:00](/transcripts/ai/AI_Lec03?t=86)]. Searching any company name inside that HTML page immediately displays its core growth triggers, commissioning timelines, capex deployment, and fundamental thesis pointers [[0:01:26–0:02:00](/transcripts/ai/AI_Lec03?t=86)].

#### Stage 2 Shortlisting & Daily Data Workflows
- **197 → Top 20 Stage 2 Filter:** Using a Stage 2 prompt built by Naman, uploading a CSV of **197 Stage 2 stocks** from StockScans instructed Claude to identify each stock's primary trigger, reason for entering Stage 2, any strict rule violations, and deliverable key triggers—shortlisting the **top 20 stocks** with the highest technical strength into one scannable sheet [[0:04:00–0:05:33](/transcripts/ai/AI_Lec03?t=240)].
- **Value + Margin Expansion Variant:** The same weekly workflow works on value screens by filtering StockScans for rising margins and **P/E < 25–30x**, then uploading the CSV into Claude Projects every week as a disciplined screening habit [[0:05:33–0:06:15](/transcripts/ai/AI_Lec03?t=333)].
- **Daily Vahan Data Tool:** For high-frequency volume tracking (e.g., EV two-wheelers), the speaker notes a **Vahan data tool** built by Yashnay's team [? STT: "Yashnay"] that tracks daily sales volumes [[0:02:34–0:02:51](/transcripts/ai/AI_Lec03?t=154)].

### c) Examples & case studies
- **Example:** ACME Solar [? STT: "Act, Solaris" / "Acme Solit"] [[0:01:26–0:02:00](/transcripts/ai/AI_Lec03?t=86), [0:03:20](/transcripts/ai/AI_Lec03?t=200)]

  - **Context:** Surfaced in the 22-company StockScans HTML 1-pager.
  - **Data/details:** Highlighted commissioning schedules, hybrid portfolio allocation, and capex deployment [[0:02:00](/transcripts/ai/AI_Lec03?t=120)].
  - **Takeaway:** Searching a single HTML file surfaces key project-execution triggers without opening 22 separate filings.

- **Example:** Ather Energy [? STT: "Ether energy"] [[0:02:34](/transcripts/ai/AI_Lec03?t=154)]

  - **Context:** Volume-rocketing / daily sales monitoring.
  - **Data/details:** Volumes exploding; tracked daily via Yashnay's Vahan data tool [[0:02:34–0:02:51](/transcripts/ai/AI_Lec03?t=154)].
  - **Takeaway:** High-frequency registration data complements weekly StockScans CSV triage.

- **Example:** Strides Pharma [? "strides for us"], Genesys [? "Genesos"], Dalmia Sugar [? "Dalme Sugar"], Fermenta Biotech [? "Firminta Biotech"], Piramal Finance [? "Pyromul Finance"] [[0:03:20–0:04:00](/transcripts/ai/AI_Lec03?t=200)]

  - **Context:** High-growth businesses flagged in the weekly Claude Project screening output for 3-year fundamental follow-up (e.g., Strides Pharma's 3-year outlook) [[0:03:20–0:04:00](/transcripts/ai/AI_Lec03?t=200)].
  - **Takeaway:** Weekly CSV-to-Claude runs create a structured pipeline of high-growth candidates for deep-dive research.

### d) Formulas, metrics & thresholds

| **Metric/Formula/Screen Filter** | **Definition or Expression** | **Speaker's benchmark/threshold** | **Interpretation** | **Timestamp** |
| --- | --- | --- | --- | --- |
| Value + Margin CSV Filter | Margin expansion + P/E multiple | P/E < 25–30x + rising margins | Screens reasonably priced margin-expansion candidates | [[0:05:51](/transcripts/ai/AI_Lec03?t=351)] |
| Stage 2 Shortlist Funnel | Stage 2 CSV → Claude technical-strength filter | 197 stocks → Top 20 | Concentrates research on highest technical-strength leaders | [[0:04:42–0:05:33](/transcripts/ai/AI_Lec03?t=282)] |

### e) Visual aid
**Weekly StockScans-to-Claude Screening Loop [[0:00:47–0:06:15](/transcripts/ai/AI_Lec03?t=47)]:** Download StockScans CSV (Bulk Deals / Stage 2 / Volume Rocketing / Value + Margin) → Upload to Date-Tagged Claude Project → Run 1-Page Growth Thesis Prompt → Export Searchable HTML Dashboard → Pick Top Candidates for Deep Dive

### f) Speaker's cautions & common mistakes
- **Skipping disciplined weekly cadence:** Use Claude Projects with dated folders (e.g., weekly uploads) so screening remains a systematic habit rather than a one-off exercise [[0:02:51–0:03:20](/transcripts/ai/AI_Lec03?t=171), [0:06:15](/transcripts/ai/AI_Lec03?t=375)].

---

## AI-Lec03 – Stage 2: Bull / Bear / Base Financial Modeling in Claude [[0:06:15–0:12:46](/transcripts/ai/AI_Lec03?t=375)] [TVGP: Growth, Valuation]

### a) What this stage answers
How can an investor use a single structured prompt in Claude to build an Excel or Google Sheets Bull/Bear/Base financial model from concalls, investor presentations, and annual reports—and what prerequisite knowledge is mandatory before trusting the model?

### b) Detailed explanation

#### Generating an Excel / Google Sheets P&L Model via Prompt
After identifying a promising business in Stage 1, the next step is **Bull / Bear / Base scenario financial modeling** [[0:06:15–0:06:41](/transcripts/ai/AI_Lec03?t=375)]:

1. **Copy-Paste Prompt + Ticker:** Copy the financial-modeling prompt from the shared Google Sheet, insert the target company ticker, and run it in Claude (if using ChatGPT, you must manually supply source links) [[0:06:41–0:08:36](/transcripts/ai/AI_Lec03?t=401)].
2. **Specify Output Format:** Explicitly state in the prompt whether you want an **Excel** workbook or **Google Spreadsheet** [[0:07:57–0:08:36](/transcripts/ai/AI_Lec03?t=477)].
3. **Line-Item Assumption Transparency:** The prompt pulls from recent conference calls, investor presentations, and annual reports, writing out the exact business reasoning behind every P&L line item—capacity targets, revenue growth, product-mix shifts, hedging, capex, working capital, interest cost, and capex-linked depreciation on a first-principles basis [[0:07:57–0:11:16](/transcripts/ai/AI_Lec03?t=477)].
4. **Three Scenarios + Weighted Fair Value:** The model builds **Base**, **Bull**, and **Bear** P&L trajectories, assigns forward P/E multiples, computes a **weighted fair value** across all three scenarios, and lists key risks to monitor [[0:09:24–0:12:20](/transcripts/ai/AI_Lec03?t=564)].

#### Mandatory Prerequisite: Study the Business First
Answering Mohit ji (on how to assess product demand), the speaker stresses a critical rule [[0:12:20–0:12:46](/transcripts/ai/AI_Lec03?t=740)]:

- **Never run valuation models blindly:** You *must* read and understand the company's business story and sector *before* building a Bull/Bear/Base model in an LLM [[0:12:46](/transcripts/ai/AI_Lec03?t=766)].
- Without foundational knowledge of the business and finance principles, **the LLM can fool you** with plausible-looking assumptions [[0:11:41](/transcripts/ai/AI_Lec03?t=701), [0:12:46](/transcripts/ai/AI_Lec03?t=766)].

### c) Examples & case studies
- **Example:** Gravita India (Bull / Bear / Base Financial Model) [[0:07:38–0:12:20](/transcripts/ai/AI_Lec03?t=458)]
  - **Context:** Live walkthrough of an Excel financial model generated by Claude from a single prompt using Gravita's latest concalls, investor presentations, and annual reports.
  - **Data/details:**
    - *Key Assumptions:* Capacity targets, non-lead / value-added revenue mix expansion, **RMI / RMIL copper acquisition** (adding **₹910–950 Cr** turnover next year; initially margin-dilutive vs. lead), lead business **100% hedged**, margin guidance **₹19–20/kg**, **₹1,200 Cr capex** + **₹1,500 Cr+ working capital** over 2–3 years (internal accruals limit debt) [[0:08:45–0:10:43](/transcripts/ai/AI_Lec03?t=525)].
    - *Base Case:* Revenue scales from **₹4,565 Cr** to **₹8,900 Cr** by FY29; gross and EBITDA margins improve via value-added mix and operating leverage; PAT grows from **₹325 Cr (FY26)** to **₹722 Cr (FY29)** [[0:09:58–0:11:16](/transcripts/ai/AI_Lec03?t=598)].
    - *Valuation & Scenarios:* Trades at **14.3x** / **18.6x** P/E vs. 25–30x reference multiples; Bull case models **>32% PAT growth** (25–30x P/E); Bear case models **12% EPS CAGR**; Weighted Valuation averages Base/Bull/Bear into an **FY29 weighted fair value estimate** alongside key risks [[0:11:16–0:12:20](/transcripts/ai/AI_Lec03?t=676)].
  - **Takeaway:** One structured prompt compresses hours of Excel modeling into minutes, provided the investor verifies every assumption against prior business reading.

### d) Formulas, metrics & thresholds

| **Metric/Formula/Screen Filter** | **Definition or Expression** | **Speaker's benchmark/threshold** | **Interpretation** | **Timestamp** |
| --- | --- | --- | --- | --- |
| Weighted Fair Value | Average / probability-weighted value of Base, Bull, Bear | FY29 target P/E (e.g., 25–30x vs. 14.3x/18.6x current) | Quantifies risk-reward across scenarios | [[0:09:24](/transcripts/ai/AI_Lec03?t=564), [0:11:16–0:12:20](/transcripts/ai/AI_Lec03?t=676)] |
| First-Principles P&L Drivers | Capex → Depreciation; Working Capital → Debt/Interest | Line-item reasoning required for every P&L row | Prevents black-box spreadsheet projections | [[0:09:24–0:11:16](/transcripts/ai/AI_Lec03?t=564)] |

### e) Visual aid
**Bull / Bear / Base Modeling Workflow [[0:06:41–0:12:46](/transcripts/ai/AI_Lec03?t=401)]:** Read Company Story & Sector First → Paste Modeling Prompt + Ticker in Claude (Request Excel/Sheets) → Verify Line-Item Assumptions (Capex, Margin/kg, Working Capital) → Review Base / Bull / Bear P&L & Weighted Fair Value

### f) Speaker's cautions & common mistakes
- **Modeling without reading the business first:** Letting an LLM generate a Bull/Bear/Base model before you understand the company's demand drivers and unit economics invites flawed assumptions ("it can fool you") [[0:12:46](/transcripts/ai/AI_Lec03?t=766)].
- **Using ChatGPT without source links:** If running the modeling prompt in ChatGPT instead of Claude, manually attach/provide the primary source links [[0:07:38](/transcripts/ai/AI_Lec03?t=458), [0:13:26](/transcripts/ai/AI_Lec03?t=806)].

---

## AI-Lec03 – Stage 3: Peer-to-Peer (P2P) Valuation & Relative Positioning Analysis [[0:12:46–0:16:23](/transcripts/ai/AI_Lec03?t=766)] [TVGP: Valuation]

### a) What this stage answers
How can an investor use a Peer-to-Peer (P2P) comparison prompt to benchmark a company against its industry competitors on growth, margins, leverage, and valuation multiples?

### b) Detailed explanation

#### Building a P2P Star-Rating Scorecard
Once a single-company model is built (see Stage 2), the speaker runs a **Peer-to-Peer (P2P)** prompt (also shared in the Google Sheet Library of Prompts) [[0:12:46–0:13:56](/transcripts/ai/AI_Lec03?t=766), [0:15:50–0:16:23](/transcripts/ai/AI_Lec03?t=950)]:

1. **Input Named Peers:** Specify the target company alongside Peer 1, Peer 2, etc., and instruct the LLM to build an interactive comparison and **star-rating scorecard** [[0:12:46–0:13:56](/transcripts/ai/AI_Lec03?t=766), [0:15:04](/transcripts/ai/AI_Lec03?t=904)].
2. **Compare Core Financial Dimensions:** The prompt evaluates **3-year revenue growth**, **PAT margins**, **debt-to-equity**, **EV/EBITDA**, **valuation gap**, **relative positioning** (e.g., GARP vs. Deep Value + Margin Expansion vs. High Growth + High Base), and **re-rating triggers** [[0:13:56–0:15:50](/transcripts/ai/AI_Lec03?t=836)].
3. **Check Data Cutoff Dates:** Note the explicit data source window (e.g., 3-year trend through **9M FY26 / January** rather than 5–6 years) [[0:13:56–0:14:47](/transcripts/ai/AI_Lec03?t=836)].

*(Transition note at [[0:16:23](/transcripts/ai/AI_Lec03?t=983)]: The speaker previews the next 2–2.5 hour class—building a screener from scratch, industry research reports, technical analysis, and integrating Claude into Excel—before moving into the final two topics of the current session: detailed investment memos and Watchlist Plus.)*

### c) Examples & case studies
- **Example:** Gravita India vs. Pondy Oxides (POCL) vs. Jain Recycling [? STT: "JNV Cyclic" / "Gen recycling"] [[0:13:56–0:15:50](/transcripts/ai/AI_Lec03?t=836)]
  - **Context:** Live P2P valuation and positioning comparison in the metal/battery recycling sector using data through 9M FY26 (January).
  - **Data/details:**
    - *3-Year Revenue Growth:*  **Gravita India** 63%, **Pondy Oxides (POCL)** 33% (FY25), **Jain Recycling** [?] 53% [[0:13:56](/transcripts/ai/AI_Lec03?t=836)].
    - *Valuation Gap & Balance Sheet:*  **Gravita** trades at a marginal **4% premium** to POCL due to its superior margin profile; **Jain Recycling** [?] trades at a premium to both despite a lower PAT margin and higher debt-to-equity; **Pondy Oxides (POCL)** has the cheapest **EV/EBITDA** [[0:13:56–0:15:04](/transcripts/ai/AI_Lec03?t=836)].
    - *Relative Positioning:*  **Pondy Oxides** = Deep Value + Margin Expansion; **Jain Recycling** [?] = High Growth + High Base [?]; **Gravita India** = GARP (Growth at a Reasonable Price) [[0:15:04](/transcripts/ai/AI_Lec03?t=904)].
  - **Takeaway:** A P2P scorecard immediately clarifies which peer offers the best risk-reward and whether a valuation premium is justified by margins and leverage.

### d) Formulas, metrics & thresholds

| **Metric/Formula/Screen Filter** | **Definition or Expression** | **Speaker's benchmark/threshold** | **Interpretation** | **Timestamp** |
| --- | --- | --- | --- | --- |
| P2P Relative Valuation | Compare Target vs. Peer 1 & Peer 2 | 3Y Rev Growth, PAT Margin, D/E, EV/EBITDA | Separates GARP leaders from deep-value or leveraged peers | [[0:13:56–0:15:50](/transcripts/ai/AI_Lec03?t=836)] |
| Data Horizon Check | Explicit financial cutoff in prompt output | Last 3 years through 9M FY26 (Jan) | Ensures apples-to-apples peer comparison | [[0:13:56–0:14:47](/transcripts/ai/AI_Lec03?t=836)] |

### e) Visual aid

| **Peer** | **3Y Rev Growth** | **Margin / Leverage Nuance** | **Valuation / EV-EBITDA** | **Relative Positioning** |
| --- | --- | --- | --- | --- |
| **Gravita India** | 63% | Superior margin profile | ~4% marginal premium to POCL | GARP |
| **Pondy Oxides (POCL)** | 33% (FY25) | Margin expansion story | Cheapest EV/EBITDA | Deep Value + Margin Expansion |
| **Jain Recycling [?]** | 53% | Lower PAT margin, higher D/E | Trades at premium to peers | High Growth + High Base [?] |

### f) Speaker's cautions & common mistakes
- **Educational framing, not stock advice:** P2P scorecards show relative positioning and risk-reward, not buy/sell recommendations [[0:15:04](/transcripts/ai/AI_Lec03?t=904)].

Batch complete: 1-3.

---

# AI-Lec03: Using Prompts (Step 1B: Stages 4–6)

## AI-Lec03 – Stage 4: Institutional-Grade Investment Memo Prompt (NH & Inox India)  [[0:16:23–0:25:26](/transcripts/ai/AI_Lec03?t=983)]  [TVGP: Theme, Growth, Promoter, Valuation]

### a) What this stage answers
How do you structure an institutional-grade equity research prompt in Claude to produce a 13–14 page investment memo covering business model, Porter's Five Forces, concall tone shifts, red flags, variant perception, and bull/bear/base valuation?

### b) Detailed explanation

#### Prerequisite: Study the Business Before Modeling
Before running financial models or deep memos, an investor must first understand the company's fundamentals—otherwise the LLM can "fool" you with plausible-sounding assumptions [[0:16:55](/transcripts/ai/AI_Lec03?t=1015)]. The speaker notes that the next class (2–2.5 hours) will cover building screeners from scratch, industry deep-dive reports, technical analysis, international stock screening, and integrating Claude into Excel/connectors [[0:16:23–0:17:35](/transcripts/ai/AI_Lec03?t=983), [0:24:15–0:24:52](/transcripts/ai/AI_Lec03?t=1455)].

#### Anatomy of the Institutional-Grade Investment Memo Prompt [[0:18:11–0:20:29](/transcripts/ai/AI_Lec03?t=1091)] [Slides 25–35]
The prompt instructs Claude to act as a *"world-class equity analyst"* producing an institutional-grade investment memo that *"leaves no stone unturned"*, structured across the following blocks [[0:18:11–0:19:59](/transcripts/ai/AI_Lec03?t=1091)]:

1. **Business & Value Chain:** Business model, where the company sits between suppliers and customers (explained to a layman), segment-wise revenue breakdown, key products, go-to-market strategy, and critical dependencies [[0:18:11](/transcripts/ai/AI_Lec03?t=1091)].
2. **Competitive Landscape & Porter's Five Forces:** Industry structure analyzed via Michael Porter's Five Forces (supplier power, buyer/demand power, technology shifts, new entrants/customers, substitute products) [[0:18:41–0:18:45](/transcripts/ai/AI_Lec03?t=1121)].
3. **Peer Comparison & Concentration:** Side-by-side peer comparison plus product and revenue concentration analysis [[0:18:45](/transcripts/ai/AI_Lec03?t=1125)].
4. **Pipeline, Growth & KPIs:** Future growth visibility (incorporating the 1-page future-growth prompt) and business-specific KPIs [[0:18:45](/transcripts/ai/AI_Lec03?t=1125)].
5. **Concall Q&A & Tone Shifts:** Extract the most important analyst questions from conference calls (showing what the street is most bullish and bearish about) and identify management tone shifts versus previous quarters [[0:18:45–0:19:28](/transcripts/ai/AI_Lec03?t=1125)].
6. **Governance, Red Flags & Capital Allocation:** Promoter/management track record, historical capital allocation discipline, red-flag checks (including accounting/RPT/exchange filings [? STT: "NSEC analysis"]), and shareholding analysis [[0:19:28](/transcripts/ai/AI_Lec03?t=1168)].
7. **Variant Perception, Scenarios & Quotes:** Guidance/outlook, Variant Perception ("something new"), Bull/Bear/Base scenario analysis, technicals (trend, support/resistance, volume), and key management quotes [[0:19:28](/transcripts/ai/AI_Lec03?t=1168), [0:21:59](/transcripts/ai/AI_Lec03?t=1319)].

**Strict Output Guardrails [[0:19:59](/transcripts/ai/AI_Lec03?t=1199)]:**

- Skip fluff, go wide, and prioritize insight density.
- Write in a structured professional investor memo format with detailed context (not thin bullet points) and a clear, actionable conclusion.
- Be **critical, not agreeable**; highlight red flags and clearly distinguish **facts from interpretation/opinion** (*stick closely to facts [facts par zyada stick kijiye]*) [[0:19:59](/transcripts/ai/AI_Lec03?t=1199)].

### c) Examples & case studies
- **Example:** Narayana Hrudayalaya (NH)  [[0:20:29–0:23:26](/transcripts/ai/AI_Lec03?t=1229)]

  - **Context:** Live walkthrough of a 13–14 page institutional memo generated on NH using Q3 latest data (among 80–90 companies the speaker has run through this prompt) [[0:20:29](/transcripts/ai/AI_Lec03?t=1229), [0:21:59](/transcripts/ai/AI_Lec03?t=1319)].
  - **Data/details:** Lowest **ARPOB** (Average Revenue Per Occupied Bed) among major hospital chains, offset by higher volumes and surgical intensity; cluster-based consolidation (Bangalore, Kolkata, Delhi) plus UK acquisition optionality; **24% ROCE** (highest among listed hospital peers despite lowest ARPOB) [[0:21:08](/transcripts/ai/AI_Lec03?t=1268), [0:21:59](/transcripts/ai/AI_Lec03?t=1319)].
  - **Walkthrough:** The memo surfaced legal/litigation items in promoter assessment while contextualizing that medical litigation is common across large hospital chains; documented historical capital allocation, red flags, Variant Perception (UK turnaround optionality + 24% ROCE), weekly/near-term technicals (support, resistance, volume), 2–4 quarter triggers, and key management quotes [[0:21:37–0:21:59](/transcripts/ai/AI_Lec03?t=1297)].
  - **Takeaway:** Produces a rigorous, balanced first-pass risk-reward memo equivalent to reading the company and industry deeply.

- **Example:** Inox India (by Simrath [?])  [[0:23:26–0:24:15](/transcripts/ai/AI_Lec03?t=1406)]

  - **Context:** Team member Simrath generated a similar detailed memo on Inox India from investor presentations and annual reports, covering future guidance, outlook, and business analysis [[0:23:26–0:24:01](/transcripts/ai/AI_Lec03?t=1406)].

### d) Formulas, metrics & thresholds
None stated (prompt-engineering and qualitative/quantitative memo structure).

### e) Visual aid
**Institutional Memo Prompt Stack [[0:18:11–0:20:29](/transcripts/ai/AI_Lec03?t=1091)]:** Business Model & Value Chain → Porter's Five Forces & Peer Comparison → Concall Q&A & Tone Shifts → Capital Allocation & Red Flags → Variant Perception + Bull/Bear/Base + Technicals → Critical Conclusion (Facts ≠ Opinion).

### f) Speaker's cautions & common mistakes
- **Running models/memos without reading the business:** Relying on AI outputs before studying the company lets the LLM fool you with unverified assumptions [[0:16:55](/transcripts/ai/AI_Lec03?t=1015)].
- **Agreeable AI outputs:** Without explicit instructions to *"be critical, not agreeable"* and *"distinguish facts from opinion"*, LLMs produce fluffy, overly bullish summaries [[0:19:59](/transcripts/ai/AI_Lec03?t=1199)].

---

## AI-Lec03 – Stage 5: Automated Saturday Watchlist Briefings & Guidance Tracker  [[0:25:26–0:31:51](/transcripts/ai/AI_Lec03?t=1526)]  [No TVGP Tag]

### a) What this stage answers
How can investors automate weekly watchlist monitoring using recurring LLM scheduled tasks (Perplexity Finance, ChatGPT, Claude, Gemini) and track multi-year management guidance on StockScans?

### b) Detailed explanation

#### Automated Saturday 9:00 AM Watchlist Briefings [[0:25:26–0:29:39](/transcripts/ai/AI_Lec03?t=1526)] [Slide 23]
Investors can set up a recurring scheduled task in **Perplexity Finance** (or ChatGPT, Claude, or Gemini—where ChatGPT sends app notifications and Perplexity emails a formatted newsletter) [[0:26:07–0:27:03](/transcripts/ai/AI_Lec03?t=1567)]:

- **Task Prompt:**  *"Update me with the latest business, corporate, and industry news and announcements related to my watchlist every Saturday in a newsletter format, sent via email"* [[0:26:07–0:27:03](/transcripts/ai/AI_Lec03?t=1567)].
- **Perplexity Finance Dashboard:** Allows uploading a watchlist (free for both domestic and international stocks) to view daily news and receive a **Saturday 9:00 AM** weekly briefing email with clickable source links for verification [[0:26:31–0:29:39](/transcripts/ai/AI_Lec03?t=1591)].

#### Warren Buffett Persona Prompt & StockScans Guidance Tracker
- **Buffett Persona Prompt [[0:29:39–0:30:01](/transcripts/ai/AI_Lec03?t=1779)]:** Assign any LLM the persona of Warren Buffett (*"You are Warren Buffett; I am a student asking you questions"*) to stress-test investment ideas from a value/moat perspective.
- **StockScans 5-Year Guidance Tracker [[0:30:01–0:31:05](/transcripts/ai/AI_Lec03?t=1801)] [Slide 22]:** Built by parsing the last **5 years of conference calls** across companies to track whether management guidance is *in progress* or *met*; pair quantitative tracking on StockScans with qualitative concall tone analysis in Claude [[0:30:01](/transcripts/ai/AI_Lec03?t=1801)] [Slide 22].
- **[[0:31:05–0:31:51: non-content segment — SOIC membership at learn.soic.in](/transcripts/ai/AI_Lec03?t=1865), 17% discount bundled with StockScans, coupon codes SOICSCANS / SOICTRIBE10 [?]]**.

### c) Examples & case studies
- **Example:** Weekly Saturday Briefing Email (GPIL, Gravita India, Nvidia)  [[0:27:03–0:28:58](/transcripts/ai/AI_Lec03?t=1623)]
  - **Context:** Live walkthrough of an automated Perplexity Finance Saturday 9:00 AM email briefing.
  - **Data/details:**
    - **GPIL** [? STT: "Gpil"]: Announced **₹7,000 crore capex** [[0:27:03](/transcripts/ai/AI_Lec03?t=1623)].
    - **Gravita India:** Industry update flagging significant leakage in India's lead-acid battery recycling from the informal sector and **fake EPR certificates**, leaving formal recycling plants at lower capacity utilization [[0:27:42](/transcripts/ai/AI_Lec03?t=1662)].
    - **Nvidia:** Reported an **\$8 billion** deal between **ASML** and **SK Hynix** supporting the HBM (High Bandwidth Memory) demand thesis [[0:28:20](/transcripts/ai/AI_Lec03?t=1700)].
  - **Takeaway:** Automated weekly newsletters surface material capex, regulatory/informal-sector headwinds, and supply-chain read-throughs with clickable sources.

### d) Formulas, metrics & thresholds
None stated (scheduled task workflow).

### e) Visual aid
**Weekly Watchlist Automation Loop [[0:26:07–0:29:39](/transcripts/ai/AI_Lec03?t=1567)]:** Upload Watchlist (Domestic/Global) → Schedule Recurring Task (Every Saturday, 9:00 AM, Newsletter Format) → Receive Email Briefing (Capex, Industry/EPR/Supply-Chain News) → Click Source Links to Verify.

### f) Speaker's cautions & common mistakes
- **Skipping source verification:** Always click through the source links included in automated newsletter briefings rather than accepting summaries blindly [[0:28:20](/transcripts/ai/AI_Lec03?t=1700)].

---

## AI-Lec03 – Stage 6: HVDC Industry Report Preview, Bear-Market Breadth & Q&A  [[0:31:51–0:44:43](/transcripts/ai/AI_Lec03?t=1911)]  [TVGP: Valuation]

### a) What this stage answers
How should investors combine Nifty P/E and 200-DMA market breadth to deploy cash during prolonged bear markets, and how can Claude triage US FDA Form 483 observations?

### b) Detailed explanation

#### HVDC Industry Deep-Dive Report Preview [[0:33:21–0:34:39](/transcripts/ai/AI_Lec03?t=2001)]
The speaker previews a **20–25 page HVDC industry value-chain report** mapping the sector from scratch (evolution, key players, concepts, and full value chain), to be shared on the SOIC Telegram group and taught in the next session alongside Ajay ji's prompt [[0:33:21–0:34:39](/transcripts/ai/AI_Lec03?t=2001), [0:38:45](/transcripts/ai/AI_Lec03?t=2325)].

#### Bear-Market Duration, Nifty P/E & 200-DMA Breadth Indicator [[0:34:39–0:40:41](/transcripts/ai/AI_Lec03?t=2079)]
Addressing market-view questions in Q&A:

- **Bear-Market Context:** The market has spent **~19–20 months** in a bear/correction phase (with the small-cap index down **24–25%** over two years), compared to the prolonged **2011–2014** bear market of **~30 months** [[0:34:39–0:35:23](/transcripts/ai/AI_Lec03?t=2079), [0:44:09](/transcripts/ai/AI_Lec03?t=2649)]. Most price destruction may be done, with perhaps 5–15% residual downside, leaving active investors in an exhaustion stage [[0:35:23](/transcripts/ai/AI_Lec03?t=2123)].
- **Nifty P/E Accumulation & Trim Zones:** Accumulate equity/SIP units when Nifty trades at **17–21x P/E** (20–21x starting zone, 17–18x below-average); reduce equity allocation when Nifty reaches **25–26x P/E** [[0:35:52–0:36:56](/transcripts/ai/AI_Lec03?t=2152)].
- **200-DMA Market Breadth Rule:** Track the percentage of stocks trading above their **200-day moving average (200-DMA)** (referenced as a 20-year backtestable indicator, which Claude can also backtest) [[0:37:52–0:38:45](/transcripts/ai/AI_Lec03?t=2272)]:
  - **Accumulate Zone (< 20%):** Bear markets repeatedly push breadth below **20%** (currently ~20%, recently dipped to **16%**)—deploy cash tranches here [[0:37:52–0:38:45](/transcripts/ai/AI_Lec03?t=2272)].
  - **Trim / Danger Zone (> 80%):** Bull-market peaks reach **93–98%**; anything **> 80%** is dangerous and signals reducing equity allocation [[0:37:52–0:38:45](/transcripts/ai/AI_Lec03?t=2272)].
- **15–20% Cash Rule:** While the speaker stays ~100% invested due to zero debt/family liabilities (age 30, with lumpy private-investment exits adding ~7% portfolio cash), he advises most investors to hold **15–20% cash** to sleep well and deploy tranches whenever 200-DMA breadth drops **< 20%** [[0:37:52](/transcripts/ai/AI_Lec03?t=2272), [0:39:37–0:40:08](/transcripts/ai/AI_Lec03?t=2377)].

#### US FDA Form 483 Severity Triage in Claude [[0:40:41–0:41:48](/transcripts/ai/AI_Lec03?t=2441)]
- Start with free AI tools, though paid versions are well worth it [[0:40:41](/transcripts/ai/AI_Lec03?t=2441)].
- Upload US FDA Form 483 documents into Claude to assess severity: **1 procedural observation** with **no data-integrity issue** typically leads to **NAI (No Action Indicated)** or **VAI (Voluntary Action Indicated)** rather than a Warning Letter, whereas **5–10+ observations** or data-integrity issues carry high risk of **OAI** / Warning Letters [[0:40:41–0:41:48](/transcripts/ai/AI_Lec03?t=2441)].

#### Closing & Market Discipline [[0:41:48–0:44:43](/transcripts/ai/AI_Lec03?t=2508)]
In a choppy, sideways market, only **20–30 out of 5,000+ listed stocks** work at any time; focus on business selection—if done well, **50–60% of selected stocks** will perform well over a 3–4 year horizon [[0:41:48](/transcripts/ai/AI_Lec03?t=2508), [0:44:43](/transcripts/ai/AI_Lec03?t=2683)].

- **[[0:42:21–0:44:09: non-content segment — 50% SOIC membership renewal link](/transcripts/ai/AI_Lec03?t=2541), clarification on no Smallcase product (possible passive asset-allocation ETF product in 2–3 years), Bangalore offline meetup on May 3 at Radisson Blu Outer Ring Road, GIFT City AIF webinar in late April / May launch, Class 3 scheduled for 2nd Sunday of April, and birthday wishes]**.

### c) Examples & case studies
- **Example:** Aarti Pharmalabs [? STT: "adi farm" / "Aalti Pharma"] vs. DVC [?] (US FDA Form 483)  [[0:40:41–0:41:48](/transcripts/ai/AI_Lec03?t=2441)]
  - **Context:** Demonstrating Claude's regulatory document triage for pharma stocks.
  - **Data/details:**  **Aarti Pharmalabs** had **1 procedural observation** with no data-integrity issue (pointing to best-case NAI / VAI outcome), contrasted with **DVC** [?] which had **10+ observations** (dangerous 5–10+ range) [[0:40:41–0:41:48](/transcripts/ai/AI_Lec03?t=2441)].
  - **Takeaway:** Use Claude to quickly classify Form 483 filings into procedural/low-risk vs. data-integrity/high-risk before reacting to headlines.

### d) Formulas, metrics & thresholds

| **Metric/Formula/Screen Filter** | **Definition or Expression** | **Speaker's benchmark/threshold** | **Interpretation** | **Timestamp** |
| --- | --- | --- | --- | --- |
| Nifty P/E Allocation Zones | Nifty 50 P/E multiple | Buy/Accumulate: 17–21x; Trim: 25–26x | Guides counter-cyclical equity vs. cash allocation | [[0:35:52–0:36:56](/transcripts/ai/AI_Lec03?t=2152)] |
| 200-DMA Breadth Indicator | % of stocks trading above 200-DMA | Deploy tranche: < 20% (16% recent); Trim: > 80% (93–98% peak) | Systematic bear-market deployment & bull-peak risk control | [[0:37:52–0:38:45](/transcripts/ai/AI_Lec03?t=2272)] |
| Recommended Cash Buffer | Portfolio cash reserve | 15–20% cash (for most investors) | Enables peaceful sleep and staged deployment when breadth < 20% | [[0:37:52](/transcripts/ai/AI_Lec03?t=2272)] |
| FDA Form 483 Triage | Number & type of observations | 1 procedural (no data integrity) → NAI/VAI; 5–10+ → high Warning Letter risk | Rapid regulatory risk assessment in pharma | [[0:40:41–0:41:48](/transcripts/ai/AI_Lec03?t=2441)] |

### e) Visual aid
**Bear-Market Deployment Playbook [[0:35:52–0:38:45](/transcripts/ai/AI_Lec03?t=2152)]:**

1. Hold 15–20% Cash Buffer → 2. Monitor 200-DMA Breadth (< 20%) & Nifty P/E (17–21x) → 3. Deploy Cash in Tranches → 4. Trim Equity when 200-DMA Breadth > 80% (or Nifty P/E 25–26x).

### f) Speaker's cautions & common mistakes
- **100% equity without personal-finance cushion:** Staying fully invested only fits someone with zero debt/dependents and lumpy external cash flows; most investors should hold 15–20% cash [[0:37:52](/transcripts/ai/AI_Lec03?t=2272)].
- **Panicking over notional bear-market losses:** In choppy markets where small caps drop 24–25%, worrying about short-term prices instead of 3–4 year business quality derails compounding [[0:44:09–0:44:43](/transcripts/ai/AI_Lec03?t=2649)].

Batch complete: 4-6.

---

# AI-Lec03: Using Prompts (Step 1C: Master Lists, Self-Test & Coverage Check)

## 6. CONSOLIDATED FORMULA & METRIC SHEET

| **Metric/Screen** | **Formula/Filter Condition** | **Speaker's Benchmark** | **When to Use** | **Stage** | **Timestamp** |
| --- | --- | --- | --- | --- | --- |
| Value + Margin CSV Filter | Margin expansion + P/E multiple | P/E < 25–30x + rising margins | Weekly StockScans CSV triage in Claude Projects | Stage 1 | [[0:05:51](/transcripts/ai/AI_Lec03?t=351)] |
| Stage 2 Shortlist Funnel | Stage 2 CSV → Claude technical-strength filter | 197 stocks → Top 20 | Concentrating research on top technical leaders | Stage 1 | [[0:04:42–0:05:33](/transcripts/ai/AI_Lec03?t=282)] |
| Weighted Fair Value | Average / probability-weighted Base, Bull, Bear | FY29 target P/E (e.g., 25–30x vs. 14.3x/18.6x current) | Quantifying scenario risk-reward in Claude Excel/Sheets models | Stage 2 | [[0:09:24](/transcripts/ai/AI_Lec03?t=564), [0:11:16–0:12:20](/transcripts/ai/AI_Lec03?t=676)] |
| P2P Relative Valuation | Compare Target vs. Peer 1 & Peer 2 | 3Y Rev Growth, PAT Margin, D/E, EV/EBITDA | Separating GARP leaders from deep-value or leveraged peers | Stage 3 | [[0:13:56–0:15:50](/transcripts/ai/AI_Lec03?t=836)] |
| Data Horizon Check | Explicit financial cutoff in P2P prompt | Last 3 years through 9M FY26 (Jan) | Ensuring apples-to-apples peer benchmarking | Stage 3 | [[0:13:56–0:14:47](/transcripts/ai/AI_Lec03?t=836)] |
| Nifty P/E Allocation Zones | Nifty 50 P/E multiple | Buy/Accumulate: 17–21x; Trim: 25–26x | Counter-cyclical equity vs. cash allocation | Stage 6 | [[0:35:52–0:36:56](/transcripts/ai/AI_Lec03?t=2152)] |
| 200-DMA Breadth Indicator | % of stocks trading above 200-DMA | Deploy tranche: < 20% (16% recent); Trim: > 80% (93–98% peak) | Systematic bear-market deployment & bull-peak risk control | Stage 6 | [[0:37:52–0:38:45](/transcripts/ai/AI_Lec03?t=2272)] |
| Recommended Cash Buffer | Portfolio cash reserve | 15–20% cash (for most investors) | Staged deployment when 200-DMA breadth drops < 20% | Stage 6 | [[0:37:52](/transcripts/ai/AI_Lec03?t=2272)] |
| FDA Form 483 Triage | Number & type of observations | 1 procedural (no data integrity) → NAI/VAI; 5–10+ → Warning Letter risk | Rapid regulatory risk assessment in pharma filings | Stage 6 | [[0:40:41–0:41:48](/transcripts/ai/AI_Lec03?t=2441)] |

---

## 7. GLOSSARY
- **StockScans:** Screening platform used to export CSVs (Bulk/Block Deals, Volume Rocketing, Stage 2, Value + Margin Expansion) and track 5-year management guidance [[0:00:06–0:00:47](/transcripts/ai/AI_Lec03?t=6), [0:30:01](/transcripts/ai/AI_Lec03?t=1801)].
- **Claude Projects:** Workspace feature in Claude used to upload date-tagged StockScans CSVs and run recurring prompts to generate searchable HTML dashboards [[0:00:47–0:02:00](/transcripts/ai/AI_Lec03?t=47)].
- **Vahan Data Tool:** Daily vehicle-registration tracking tool (built by Yashnay's team [?]) used to monitor high-frequency EV two-wheeler sales volumes [[0:02:34–0:02:51](/transcripts/ai/AI_Lec03?t=154)].
- **Bull / Bear / Base Model:** Three-scenario P&L projection (optimistic, pessimistic, baseline) with line-item business assumptions and a weighted fair value [[0:06:15–0:12:20](/transcripts/ai/AI_Lec03?t=375)].
- **P2P (Peer-to-Peer) Analysis:** Side-by-side competitor comparison across 3-year growth, PAT margins, D/E, EV/EBITDA, and star-rating scorecards [[0:12:46–0:15:50](/transcripts/ai/AI_Lec03?t=766)].
- **GARP (Growth at a Reasonable Price):** Relative positioning label assigned to peers combining strong growth and superior margins at a modest valuation premium [[0:15:04](/transcripts/ai/AI_Lec03?t=904)].
- **Porter's Five Forces:** Industry-structure framework (supplier power, buyer power, technology shifts, new entrants, substitutes) embedded inside the institutional memo prompt [[0:18:41–0:18:45](/transcripts/ai/AI_Lec03?t=1121)].
- **ARPOB (Average Revenue Per Occupied Bed):** Hospital operating metric; used to show Narayana Hrudayalaya achieves 24% ROCE despite the lowest ARPOB via volume and surgical intensity [[0:21:08](/transcripts/ai/AI_Lec03?t=1268), [0:21:59](/transcripts/ai/AI_Lec03?t=1319)].
- **Variant Perception:** Identifying "something new" in a business (margin expansion, demerger, capex, product-mix shift, cycle turn) that market expectations have not yet priced in [[1:36:04/0:19:28](/transcripts/ai/AI_Lec03?t=5764)].
- **EPR (Extended Producer Responsibility) Certificates:** Regulatory recycling credits in battery recycling; flagged in Gravita's briefing due to fake EPR certificate leakage [[0:27:42](/transcripts/ai/AI_Lec03?t=1662)].
- **HBM (High Bandwidth Memory):** Specialized memory chips driving ASML–SK Hynix (\$8B) capex and Nvidia demand [[0:28:20](/transcripts/ai/AI_Lec03?t=1700)].
- **HVDC (High-Voltage Direct Current):** Power-transmission technology covered in a 20–25 page industry value-chain report previewed for the next session [[0:33:21–0:34:39](/transcripts/ai/AI_Lec03?t=2001)].
- **200-DMA Breadth:** Percentage of stocks trading above their 200-day moving average, used to time bear-market cash deployment (<20%) and bull-market trimming (>80%) [[0:37:52–0:38:45](/transcripts/ai/AI_Lec03?t=2272)].
- **US FDA Form 483 / NAI / VAI / OAI:** US FDA inspection observation report and classification outcomes—No Action Indicated (NAI), Voluntary Action Indicated (VAI), and Official Action Indicated (OAI) [[0:40:41–0:41:48](/transcripts/ai/AI_Lec03?t=2441)].

---

## 8. EXAMPLES INDEX

| **Company/Example** | **Sector** | **Concept Illustrated** | **Stage** | **Timestamp** |
| --- | --- | --- | --- | --- |
| ACME Solar [?] | Renewable Energy | StockScans CSV → Claude HTML 1-pager (commissioning & capex triggers) | Stage 1 | [[0:01:26–0:02:00](/transcripts/ai/AI_Lec03?t=86), [0:03:20](/transcripts/ai/AI_Lec03?t=200)] |
| Ather Energy [?] | EV Two-Wheelers | Volume rocketing + daily Vahan registration tracking | Stage 1 | [[0:02:34](/transcripts/ai/AI_Lec03?t=154)] |
| Strides Pharma [?], Genesys [?], Dalmia Sugar [?], Fermenta Biotech [?], Piramal Finance [?] | Pharma / Tech / Sugar / NBFC | Weekly Claude Project screening pipeline for 3-year follow-up | Stage 1 | [[0:03:20–0:04:00](/transcripts/ai/AI_Lec03?t=200)] |
| Gravita India | Metal / Battery Recycling | Bull/Bear/Base Excel model (₹910–950 cr RMI copper, ₹19–20/kg, ₹1,200 cr capex, FY29 PAT ₹722 cr); P2P GARP; EPR leakage alert | Stage 2, Stage 3, Stage 5 | [[0:07:38–0:12:20](/transcripts/ai/AI_Lec03?t=458), [0:13:56–0:15:50](/transcripts/ai/AI_Lec03?t=836), [0:27:42](/transcripts/ai/AI_Lec03?t=1662)] |
| Pondy Oxides (POCL) | Metal Recycling | P2P comparison: 33% 3Y rev growth, cheapest EV/EBITDA, Deep Value + Margin Expansion | Stage 3 | [[0:13:56–0:15:50](/transcripts/ai/AI_Lec03?t=836)] |
| Jain Recycling [?] | Metal Recycling | P2P comparison: 53% 3Y rev growth, lower PAT margin, higher D/E, premium valuation | Stage 3 | [[0:13:56–0:15:50](/transcripts/ai/AI_Lec03?t=836)] |
| Narayana Hrudayalaya (NH) | Hospitals / Healthcare | 13–14 page institutional memo: lowest ARPOB, 24% ROCE, cluster consolidation, UK optionality | Stage 4 | [[0:20:29–0:23:26](/transcripts/ai/AI_Lec03?t=1229)] |
| Inox India | Industrial / Cryogenics | Institutional memo generated from PPTs & annual reports by team member Simrath [?] | Stage 4 | [[0:23:26–0:24:15](/transcripts/ai/AI_Lec03?t=1406)] |
| GPIL [?] | Metals / Steel | Automated Saturday Perplexity Finance briefing flagging ₹7,000 cr capex | Stage 5 | [[0:27:03](/transcripts/ai/AI_Lec03?t=1623)] |
| Nvidia (via ASML / SK Hynix) | Semiconductors | Automated Saturday briefing flagging \$8B ASML–SK Hynix HBM deal | Stage 5 | [[0:28:20](/transcripts/ai/AI_Lec03?t=1700)] |
| Aarti Pharmalabs [?] vs. DVC [?] | Pharmaceuticals | US FDA Form 483 triage: 1 procedural obs. (NAI/VAI) vs. 10+ obs. (Warning Letter risk) | Stage 6 | [[0:40:41–0:41:48](/transcripts/ai/AI_Lec03?t=2441)] |

---

## 9. Q&A HIGHLIGHTS
- **How do you assess product demand before modeling? (Mohit ji)** → Study the business story and sector first before running Bull/Bear/Base prompts in an LLM; without foundational business knowledge, the LLM can fool you with plausible-looking assumptions [[0:12:20–0:12:46](/transcripts/ai/AI_Lec03?t=740)].
- **Is the current bear market near exhaustion, and when should we deploy cash?** → After ~19–20 months of correction (small-cap index down 24–25% over 2 years, vs. ~30 months in 2011–14), deploy cash tranches when Nifty P/E is 17–21x and 200-DMA breadth is **< 20%** (recently 16%); trim when Nifty P/E hits 25–26x or breadth exceeds **80%** (93–98% at peaks). Hold 15–20% cash unless you have zero liabilities and external liquidity [[0:34:39–0:40:08](/transcripts/ai/AI_Lec03?t=2079)].
- **Are free AI tools enough, and how can Claude evaluate US FDA Form 483s?** → Free tools work to start, though paid tiers are worthwhile; upload Form 483 PDFs to Claude to check observation count and data integrity—1 procedural observation (e.g., Aarti Pharmalabs [?]) typically yields NAI/VAI, while 5–10+ observations risk OAI/Warning Letters [[0:40:41–0:41:48](/transcripts/ai/AI_Lec03?t=2441)].

---

## 10. CONCLUSION & NEXT STEPS
- **Closing Message:** In choppy markets, only 20–30 out of 5,000+ stocks work at a time; ignore notional 2-year small-cap drawdowns and focus on business selection—over 3–4 years, 50–60% of well-selected businesses perform well [[0:41:48](/transcripts/ai/AI_Lec03?t=2508), [0:44:09–0:44:43](/transcripts/ai/AI_Lec03?t=2649)].
- **Resources & Next Session:** 20–25 page HVDC value-chain report to be shared on the SOIC Telegram group; next 2–2.5 hour session (2nd Sunday of April) covers building screeners from scratch, HVDC industry deep-dive, technical analysis, international screening, and integrating Claude into Excel/connectors [[0:16:23–0:17:35](/transcripts/ai/AI_Lec03?t=983), [0:33:21–0:34:39](/transcripts/ai/AI_Lec03?t=2001), [0:42:21–0:44:09](/transcripts/ai/AI_Lec03?t=2541)].

---

## 11. SELF-TEST
1. **What is the weekly StockScans CSV-to-Claude workflow for value/margin stocks?**  *Answer:* Filter StockScans for rising margins and P/E < 25–30x, export CSV, upload to a date-tagged Claude Project, and generate a searchable HTML 1-page growth-thesis dashboard (Stage 1).
2. **In the Stage 2 shortlist demo, how many stocks did Claude filter down and on what criteria?**  *Answer:* 197 Stage 2 stocks narrowed to the top 20 by technical strength, flagging primary triggers, Stage 2 entry reasons, and rule violations (Stage 1).
3. **Why must you study a company before running the Bull/Bear/Base modeling prompt?**  *Answer:* Without understanding demand drivers and unit economics, the LLM can fool you with plausible-looking but flawed assumptions (Stage 2, Stage 4).
4. **Applied: In the Gravita India model, what were the FY26 and FY29 Base-case PAT figures and capex/WC numbers?**  *Answer:* PAT grows from ₹325 Cr (FY26) to ₹722 Cr (FY29), supported by ₹1,200 Cr capex, ₹1,500 Cr+ working capital, ₹910–950 Cr RMI copper turnover, and ₹19–20/kg margin guidance (Stage 2).
5. **Applied: How did Gravita, Pondy Oxides (POCL), and Jain Recycling [?] differ in the P2P scorecard?**  *Answer:* Gravita (63% 3Y rev growth, GARP, ~4% premium to POCL); POCL (33% growth, cheapest EV/EBITDA, Deep Value + Margin Expansion); Jain Recycling [?] (53% growth, lower PAT margin, higher D/E, premium valuation) (Stage 3).
6. **Which two output guardrails prevent fluffy institutional investment memos?**  *Answer:* Explicitly instruct the LLM to *"be critical, not agreeable"* and *"distinguish facts from interpretation/opinion"* (Stage 4).
7. **Applied: Why does Narayana Hrudayalaya achieve 24% ROCE despite having the lowest ARPOB among hospital peers?**  *Answer:* Higher patient volumes, surgical intensity, and cluster-based hospital consolidation (Bangalore, Kolkata, Delhi) (Stage 4).
8. **How is automated weekly watchlist monitoring configured in Perplexity Finance?**  *Answer:* Upload the watchlist and schedule a recurring Saturday 9:00 AM task requesting business, corporate, and industry news in an email newsletter with clickable source links (Stage 5).
9. **What are the exact 200-DMA breadth and Nifty P/E thresholds for deploying vs. trimming equity?**  *Answer:* Deploy cash tranches when 200-DMA breadth is < 20% and Nifty P/E is 17–21x; trim when breadth is > 80% (93–98% peaks) and Nifty P/E is 25–26x (Stage 6).
10. **How does Claude triage US FDA Form 483 observations?**  *Answer:* 1 procedural observation without data-integrity issues (e.g., Aarti Pharmalabs [?]) points to NAI/VAI, whereas 5–10+ observations or data-integrity issues signal high Warning Letter / OAI risk (Stage 6).

---

## 12. GAPS & VERIFICATION LIST
- **Concepts only briefly mentioned:** Daily Vahan registration tool ([[0:02:34–0:02:51](/transcripts/ai/AI_Lec03?t=154)]), Warren Buffett persona prompt ([[0:29:39–0:30:01](/transcripts/ai/AI_Lec03?t=1779)]), StockScans 5-Year Guidance Tracker ([[0:30:01–0:31:05](/transcripts/ai/AI_Lec03?t=1801)]), and upcoming 20–25 page HVDC industry report ([[0:33:21–0:34:39](/transcripts/ai/AI_Lec03?t=2001)]).
- **Items marked [?] to check against the recording:**
  - Coupon codes: SOICTRIBE10 [?] ([[0:02:51](/transcripts/ai/AI_Lec03?t=171)], [[0:31:05–0:31:51](/transcripts/ai/AI_Lec03?t=1865)])
  - Team/person names: Yashnay [?] ([[0:02:34](/transcripts/ai/AI_Lec03?t=154)]), Simrath [?] ([[0:23:26](/transcripts/ai/AI_Lec03?t=1406)])
  - Company names (STT errors): ACME Solar [?] ([[0:01:26](/transcripts/ai/AI_Lec03?t=86)]), Ather Energy [?] ([[0:02:34](/transcripts/ai/AI_Lec03?t=154)]), Strides Pharma [?], Genesys [?], Dalmia Sugar [?], Fermenta Biotech [?], Piramal Finance [?] ([[0:03:20–0:04:00](/transcripts/ai/AI_Lec03?t=200)]), Jain Recycling [?] ([[0:13:56–0:15:50](/transcripts/ai/AI_Lec03?t=836)]), GPIL [?] ([[0:27:03](/transcripts/ai/AI_Lec03?t=1623)]), Aarti Pharmalabs [?] and DVC [?] ([[0:40:41–0:41:48](/transcripts/ai/AI_Lec03?t=2441)])
  - Filing term: RPT/exchange filings [? STT: "NSEC analysis"] ([[0:19:28](/transcripts/ai/AI_Lec03?t=1168)])
  - P2P label: High Growth + High Base [?] ([[0:15:04](/transcripts/ai/AI_Lec03?t=904)])
- **Slides not legible / not shown in recording:** This lecture is primarily a live screen-share demo; Lec03_AI_for_the_Intelligent_Investor_Day_2.pdf is the shared Day 2 deck referenced for Prompt Library (Slides 25–35) and Workflows (Slides 22–23, 40).

---

## 13. COVERAGE CHECK
Full coverage confirmed: Stages 1–6 cover [[0:00:06–0:44:43](/transcripts/ai/AI_Lec03?t=6)] continuously from the first timestamp ([00:06]) to the last timestamp ([44:43]), with non-content segments explicitly noted.
