# AI-Lec01: AI for the Intelligent Investor — Day 1 (Step 1A: Skeleton & Lecture Map)

<!-- SOIC_AUDIO_BANNER_START -->
::: tip 🎧 Interactive Audio Transcript & Reader
Listen to this lecture in audio mode with synchronized text highlighting, keyword search & citations:  
👉 **[Open Interactive Transcript & Audio Player (55:20) →](/transcripts/ai/AI_Lec01)**
:::
<!-- SOIC_AUDIO_BANNER_END -->

## 1. LECTURE HEADER
- **Lecture ID:** AI-Lec01
- **Title:** AI for the Intelligent Investor (Day 1): LLM First Principles, Tools Landscape, Prompt Engineering (CRP) & Market Backtesting Dashboards
- **Duration:** [[0:00:06–0:55:20](/transcripts/ai/AI_Lec01?t=6)]
- **PPT used:** `Lec01_Day_1AI_for_the_Intelligent_Investor.pdf` (61 slides total; Slides 1–36 covered in Day 1 session; Slides 37–61 on Piotroski, DuPont, Company Research, and Forensic Fraud Cases not reached in this recording)
- **Prerequisites referenced:** Foundation in fundamental analysis and technical analysis (SOIC course concepts such as Nifty Ranking Meter, Stage 2, and probabilistic scenario analysis).

---

## 2. KEY LEARNINGS
- **LLMs Are Prediction Engines, Not Truth Engines:** LLMs predict the statistically next likely word rather than verifying truth, so specific figures (e.g., an EBITDA margin) can be plausible hallucinations and must always be verified against primary filings [[0:04:53–0:05:54](/transcripts/ai/AI_Lec01?t=293)].
- **Open-Context vs. Closed-Context Research:** Use closed-context tools like NotebookLM (answers strictly from uploaded PDFs such as 8 brokerage reports with near-zero external hallucination) versus open-context research in Claude or Gemini Deep Research (scans concalls, articles, and DRHPs across the web) [[0:12:45–0:14:29](/transcripts/ai/AI_Lec01?t=765)], [[0:22:36–0:23:23](/transcripts/ai/AI_Lec01?t=1356)].
- **Tool Selection & Paid ROI:** Claude Pro (₹2,000 / \$20 per month, 200K context window) and Perplexity (5 Pro searches/day free; ~₹1,700/month paid) excel at finance research, low-hallucination document analysis, and interactive dashboards; saving 15–20 hours/month at ₹500/hr equals ₹7,500–₹10,000 in time value [[0:15:03–0:18:57](/transcripts/ai/AI_Lec01?t=903)], [[0:29:36–0:30:46](/transcripts/ai/AI_Lec01?t=1776)].
- **Enterprise Token Economics:** StockScans built its "Walk the Talk" guidance tracker using Chinese LLM models trained over ~6 months to achieve 98–99% accuracy at 1/10th–1/20th (up to 1/100th) the token cost of expensive Western enterprise models [[0:07:13–0:09:10](/transcripts/ai/AI_Lec01?t=433)], [[0:54:44–0:55:20](/transcripts/ai/AI_Lec01?t=3284)].
- **CRP Prompt Engineering Framework:** Structure prompts using **Context, Role, and Prompt** plus 5 rules—assign a role (e.g., Goldman Sachs equity analyst), supply context/documents, ask specific questions, specify output format (e.g., tables with page numbers), and instruct the model to challenge itself with scenario probabilities [[0:31:28–0:36:20](/transcripts/ai/AI_Lec01?t=1888)].
- **Three-Step Company & Forensic Prompting:** Pair an Overview prompt (business model, financial trend, management signals) with a Forensic prompt (accounting policy changes, RPTs growing faster than revenue, contingent liabilities, auditor qualifications, CFO vs. PAT divergence) and a Contrarian Bear-Case ("thesis breaker") prompt [[0:36:20–0:37:38](/transcripts/ai/AI_Lec01?t=2180)].
- **Macro & Valuation Backtesting via Natural Language:** Prompting Perplexity and Claude without coding produced a 2000–2026 India nominal GDP vs. Nifty 50 EPS dashboard and a Nifty P/E backtest showing median 3Y/5Y CAGRs of 16.6%/16.3% (96% win rate) below 20x P/E versus -36% worst-case drawdowns at 25x P/E (with 100% 7Y win rate as valuation pain normalizes) [[0:37:38–0:46:47](/transcripts/ai/AI_Lec01?t=2258)].
- **FII/DII Decoupling Backtest:** A 20-year FII flow vs. USD/INR and Sensex dashboard (using NSE, NSDL, and Business Standard data through March 27) highlighted record FY26 FII selling (~₹1,76,000 crore; ₹4.25 lakh crore over 4 years) offset by domestic institutional (DII) inflows keeping Sensex returns positive [[0:47:14–0:51:40](/transcripts/ai/AI_Lec01?t=2834)].

---

## 3. LECTURE MAP

| Stage # | Stage Title | Timestamp Range | Slides | Core Concepts | Examples/Companies Used | TVGP Tag |
| :---: | :--- | :--- | :---: | :--- | :--- | :---: |
| 1 | Introduction & What AI Can and Cannot Do for Investors | [[0:00:06–0:06:45](/transcripts/ai/AI_Lec01?t=6)] | Slides 1–7 | Standard disclaimer; LLMs as pattern-recognition/prediction engines (not truth engines); AI assists preparation without replacing judgment; hallucination risk & first principles | Omni Tech Engineering [?] (DRHP summary) | — |
| 2 | Practical Investing Use Cases & Enterprise Token Economics | [[0:06:45–0:10:51](/transcripts/ai/AI_Lec01?t=405)] | Slides 8–14 | Results-season guidance tracking (CFO vs. MD tone); StockScans "Walk the Talk" & low-cost Chinese models (1/10th–1/20th cost); Monday-morning portfolio/watchlist newsletter | Bajaj Finance, Tata Power [?] ("startup our new solar"), Pidilite [?] ("bill light"), RPTs | — |
| 3 | AI Tools Landscape: ChatGPT, Claude & Perplexity | [[0:10:51–0:19:18](/transcripts/ai/AI_Lec01?t=651)] | Slides 15–23 | Open-context vs. closed-context research; ChatGPT (free/Plus, Deep Research, long-doc number hallucination); Claude (₹2,000/mo, 200K context, low hallucination, dashboards); Perplexity (5 Pro/day free, ₹1,700/mo, cited sources, Perplexity Finance) | Gravita (Q3FY26 concall), Infotech [?], Omni Tech Engineering [?] | — |
| 4 | AI Tools Landscape: Gemini, Grok, NotebookLM & Indian Platforms | [[0:19:18–0:31:28](/transcripts/ai/AI_Lec01?t=1158)] | Slides 24–32 | Gemini Deep Research & Google Finance; Grok (avoided); NotebookLM (closed-context PDFs/PPTs/value chains); Screener.in, StockScans Guidance Tracker, Tijori Finance live concalls; ₹2,000/mo ROI vs. 15–20 hrs/mo; Airtel/Jio promos | Indian Hospital sector, GPIL (FY30 guidance), HVDC sector (Siemens, Hitachi [?], Quality Power, KSH International, GE Vernova [?]), Gensol | — |
| 5 | Prompt Engineering 101: CRP Framework & Research Prompts | [[0:31:28–0:37:38](/transcripts/ai/AI_Lec01?t=1888)] | Slides 33–36 | CRP (Context, Role, Prompt); 5 rules of prompting (role, context, specificity, format, self-challenge/probabilities); 3-step prompts (Overview, Forensic, Contrarian Bear Case) | Infosys (Q3FY26 TCV), Divi's Labs (Goldman Sachs format), Sai Life [?] ("same life"), Gravita (FY25 AR) | — |
| 6 | Live Demo 1: India Macro & Nifty 50 EPS Dashboard (Perplexity) | [[0:37:38–0:43:20](/transcripts/ai/AI_Lec01?t=2258)] | — | Prompting Perplexity as a top-down macro analyst; India nominal GDP growth vs. Nifty 50 EPS growth & returns (2000–2026) and correlation | Nifty 50, India Nominal GDP | — |
| 7 | Live Demo 2: Market Backtesting Dashboards (Nifty P/E & FII/DII Flows) | [[0:43:20–0:53:09](/transcripts/ai/AI_Lec01?t=2600)] | — | Using ChatGPT to write quant Python prompts; Claude Nifty P/E < 20x vs. 25x backtest (1999–2025/2026, standalone vs. consolidated EPS caveat); FII outflows vs. USD/INR & Sensex (20 yrs, DII decoupling); Perplexity P/E bucket return distribution | Nifty 50 (PE < 20 vs. 25), Sensex, FII/DII flows, USD/INR | — |
| 8 | Session Wrap-Up & Day 2 Roadmap | [[0:53:09–0:55:20](/transcripts/ai/AI_Lec01?t=3189)] | — | Library of Prompts (PDF + Google Drive) release; Day 2 (1–5 PM) preview (hallucination checklist, promoter research, forensic analysis, DRHP, Stage 2 international screening) | StockScans (Chinese models) | — |

---

## 4. CONCEPT FLOW

Stage 1: LLM First Principles (Prediction vs. Truth Engine)
  → Stage 2: Investor Use Cases (Concalls, Walk-the-Talk, Watchlist Newsletter)
  → Stage 3 & Stage 4: AI Tools Landscape (Open vs. Closed Context; ChatGPT, Claude, Perplexity, Gemini, NotebookLM, Indian Platforms)
  → Stage 5: Prompt Engineering 101 (CRP Framework + Overview / Forensic / Bear-Case Prompts)
  ├──→ Stage 6: Macro Dashboard Demo (Nominal GDP vs. Nifty EPS)
  └──→ Stage 7: Quant Backtesting Demos (Nifty P/E < 20x & FII/DII Decoupling)
  → Stage 8: Day 2 Roadmap (Library of Prompts & Hallucination Checklist)

---

## 5. DETAILED STAGE-BY-STAGE NOTES

# AI-Lec01: AI for the Intelligent Investor — Day 1 (Step 1B: Stages 1–4)

## AI-Lec01 – Stage 1: Introduction & What AI Can and Cannot Do for Investors  [[0:00:06–0:06:45](/transcripts/ai/AI_Lec01?t=6)]

### a) What this stage answers
What are Large Language Models (LLMs), how do they actually work under the hood, and what boundaries separate AI-assisted research preparation from human investment judgment?

### b) Detailed explanation

#### Session Scope & Standard Disclaimer
The Day 1 session of *AI for the Intelligent Investor* (SOIC Investing Labs) introduces how LLMs work, how to build guardrails against hallucinations, which AI tools are available, and where AI assists equity investors [[0:00:06–0:00:43](/transcripts/ai/AI_Lec01?t=6)]. Standard disclaimer: nothing discussed is a buy/sell recommendation or target price; all securities mentioned are purely educational research case studies [[0:00:06–0:00:43](/transcripts/ai/AI_Lec01?t=6)].

#### What AI Is, Why It Matters & What It Will Never Do
The core premise of the course is: *"You already know how to invest. This changes how you prepare."*—addressing the ~20 hours of research preparation an investor does before making a single decision [[0:02:52](/transcripts/ai/AI_Lec01?t=172)] [Slides 1–3]:

- **What AI Is:** A pattern-recognition engine trained on billions of pages of text—powerful, yet not omniscient [[0:00:49](/transcripts/ai/AI_Lec01?t=49), [0:04:53](/transcripts/ai/AI_Lec01?t=293)] [Slides 2, 6].
- **Why It Matters:** It compresses hours of manual work into minutes if you know how to prompt—for example, summarizing an annual report (which previously took 40–57 minutes or hours) into a structured document, condensing a lengthy DRHP (such as **Omnitech Engineering** [? STT: "omni tech engineering"]) into a 10-page forensic research report, screening international/US **Stage 2** stocks, generating value-chain visualizations not found on Google Images, and building Excel financial models or interactive dashboards without prior Excel or coding expertise [[0:00:49–0:04:53](/transcripts/ai/AI_Lec01?t=49)] [Slides 2–3].
- **Three Myths / What AI Won't Do For You [[0:00:49](/transcripts/ai/AI_Lec01?t=49), [0:03:42](/transcripts/ai/AI_Lec01?t=222)] [Slide 4]:**
  1. *Pick winning stocks:* No model (GPT-4, Gemini, or future models) can consistently predict stock markets [[0:03:42](/transcripts/ai/AI_Lec01?t=222)] [Slide 4].
  2. *Replace your judgment:* AI does not know your risk tolerance, time horizon, or why you held **Titan** at 40x earnings—that context lives only in your head [[0:03:42](/transcripts/ai/AI_Lec01?t=222)] [Slide 4].
  3. *Give you an edge by itself:* When 10,000 other investors type the exact same prompt, the tool itself provides no edge; the edge lies in *what you ask* and *what you do with the answer* [Slide 4].

#### The Key Reframe & Four First Principles of LLMs
An LLM (the engine behind ChatGPT, Claude, Gemini, Perplexity, and NotebookLM) is a **prediction engine, not a truth engine** [[0:00:49](/transcripts/ai/AI_Lec01?t=49), [0:04:53–0:05:54](/transcripts/ai/AI_Lec01?t=293)] [Slides 5–6]. It predicts the statistically next likely word based on language patterns without knowing whether that word is factually true [[0:04:53–0:05:23](/transcripts/ai/AI_Lec01?t=293)] [Slides 5–6]. For instance, if an LLM states *"EBITDA margin was 23%,"* it is predicting that 23% is statistically plausible, not verifying the actual filing number—making verification mandatory [[0:05:23](/transcripts/ai/AI_Lec01?t=323)] [Slide 6].

Four first principles govern LLM usage [[0:05:54–0:06:45](/transcripts/ai/AI_Lec01?t=354)] [Slide 7]:

1. **It doesn't "know" anything:** It holds statistical patterns, not verified knowledge, and can sound completely confident while being entirely wrong—requiring prompt-level checks and balances [[0:05:54](/transcripts/ai/AI_Lec01?t=354)] [Slide 7].
2. **Context is everything:** Garbage in, garbage out—the quality of your input prompt dictates output quality (though strong models can still produce useful output from 60–70% input quality) [[0:05:54–0:06:28](/transcripts/ai/AI_Lec01?t=354)] [Slide 7].
3. **It's a research assistant, not an oracle:** Treat it like a brilliant intern who has read every textbook but has zero market experience—fast and thorough, yet requiring constant supervision [[0:06:28](/transcripts/ai/AI_Lec01?t=388)] [Slide 7].
4. **Different tools have different strengths:** Just as you would not use a stock screener for concall analysis, do not force one AI tool to do every job [[0:06:45](/transcripts/ai/AI_Lec01?t=405)] [Slide 7].

### c) Examples & case studies
- **Example:** Omnitech Engineering [? STT: "omni tech engineering"] DRHP Summarization  [[0:00:49](/transcripts/ai/AI_Lec01?t=49)]
  - **Context:** Demonstrating how LLMs compress bulky IPO documents into readable research notes.
  - **Data/details:** One prompt condensed a lengthy DRHP full of boilerplate into a ~10-page detailed forensic and business-model summary [[0:00:49](/transcripts/ai/AI_Lec01?t=49)].
  - **Takeaway:** Compressing long regulatory filings into structured 10-page briefs saves hours of initial reading.
- **Example:** Titan (40x Earnings Hold)  [Slide 4]
  - **Context:** Illustrating personal conviction and context that AI cannot replicate; **Briefly mentioned only — not elaborated in the lecture.**

### d) Formulas, metrics & thresholds (if any)
None stated in this stage.

### e) Visual aid
```
LLM = Prediction Engine (statistically plausible next word) ≠ Truth Engine
  └── 4 First Principles:
        1. Patterns, not knowledge → Always verify numbers
        2. Context is everything → Garbage in, garbage out
        3. Research assistant (brilliant intern), not an oracle → Supervise
        4. Tool specialization → Match each AI tool to its strength
```

### f) Speaker's cautions & common mistakes
- **Trusting confident numbers without verification:** Because LLMs predict plausible numbers (e.g., an EBITDA margin), they can hallucinate figures while sounding authoritative [[0:05:23–0:05:54](/transcripts/ai/AI_Lec01?t=323)] [Slides 5–7].
- **Expecting stock tips or autonomous judgment:** Using AI as a stock-picker rather than a preparation assistant abdicates the investor's own risk horizon and judgment [[0:00:49](/transcripts/ai/AI_Lec01?t=49), [0:03:42](/transcripts/ai/AI_Lec01?t=222)] [Slide 4].

---

## AI-Lec01 – Stage 2: Practical Investing Use Cases & Enterprise Token Economics  [[0:06:45–0:10:51](/transcripts/ai/AI_Lec01?t=405)]

### a) What this stage answers
What concrete, high-impact workflows can retail investors build with AI across screening, results season, and portfolio monitoring, and how do token economics shape enterprise AI tools?

### b) Detailed explanation

#### Story 1: From Generic 2 AM Filter to Thesis Exploration (Slides 8–9)
Running a standard Screener.in filter (ROE > 15%, Debt-to-Equity < 0.5, ROCE > 20%) at 2 AM returns ~43 results—the exact same filter 10,000 other investors ran [Slide 8]. By contrast, asking AI a hypothesis-driven question—*"Show me companies where ROE has been above 15% for 5 years, but capital employed has grown less than 10% annually—meaning the high ROE isn't being reinvested. Why? Is management returning capital, or are they out of runway?"*—turns a generic screen into an instant 30-second **investment thesis** ("Same data. Different intelligence.") [Slide 9]. *(Note: Slides 8–9 appear in the deck at this point, though the speaker moves directly from Stage 1 into Story 2 at [[0:06:45](/transcripts/ai/AI_Lec01?t=405)].)*

#### Story 2: Results Season & StockScans "Walk the Talk" Token Economics
During results season, an investor with a full-time job facing 15 companies (45-page transcripts each, plus 3 more tomorrow) and only 2 hours on Sunday typically skims—missing critical clues like a CFO hedging on Q3 guidance while the MD sounded bullish, or a footnote on an accounting policy change [[0:06:45–0:07:13](/transcripts/ai/AI_Lec01?t=405)] [Slides 10–11].

With AI, uploading the transcript and asking for MD-vs.-CFO contradictions, avoided questions, and multi-quarter guidance delivery produces specific answers in ~30 seconds—or a color-coded **Walk the Talk** table linking straight to the source concall [[0:07:13](/transcripts/ai/AI_Lec01?t=433)] [Slide 11].

**Enterprise Token Economics (Behind the Scenes at StockScans):** When building StockScans' "Walk the Talk" guidance tracker, developers chose **Chinese LLM models** over expensive Western enterprise models (like Claude or Perplexity) [[0:07:13–0:08:30](/transcripts/ai/AI_Lec01?t=433)]:

- **Cost advantage:** Chinese models cost **1/10th to 1/20th** (and after optimization, **1/100th**) of Western model token costs [[0:08:02–0:08:30](/transcripts/ai/AI_Lec01?t=482)].
- **Training effort:** It took developers ~6 months of training/tuning to reach **98–99% accuracy** on guidance tracking [[0:08:30](/transcripts/ai/AI_Lec01?t=510)].

#### Story 3: Automated Monday-Morning Portfolio Newsletter
Consider a retail portfolio of 25 stocks held for 15 years sourced from CNBC Awaaz, where one company quietly changes its depreciation policy and another increases related-party transactions (RPTs) by **300%** [[0:09:10](/transcripts/ai/AI_Lec01?t=550)] [Slide 12]. By inserting a watchlist/portfolio into an AI workflow, an investor can receive an automated Monday-morning email highlighting the top 3 weekly changes across holdings (e.g., **Bajaj Finance** — new RBI guidelines; **Tata Power** [? STT: "startup our new solar"] — new solar PPAs; **Pidilite** [? STT: "bill light"] — promoter sold 0.3% stake) [[0:09:10–0:09:36](/transcripts/ai/AI_Lec01?t=550)] [Slide 13].

Every tool and workflow returns to one principle [[0:10:15](/transcripts/ai/AI_Lec01?t=615)] [Slide 14]: AI does not replace your judgment—it ensures your judgment is backed by better information, acting as a tireless assistant that checks footnotes while you remain responsible for spotting when it is wrong [[0:10:15](/transcripts/ai/AI_Lec01?t=615)] [Slide 14].

### c) Examples & case studies
- **Example:** StockScans "Walk the Talk" Engine  [[0:07:13–0:09:10](/transcripts/ai/AI_Lec01?t=433)]
  - **Context:** Scaling multi-quarter concall guidance tracking across thousands of Indian listed companies.
  - **Data/details:** ~6 months training on Chinese LLMs → **98–99% accuracy** at **1/10th–1/20th** (up to **1/100th**) token cost vs. Western models [[0:08:02–0:08:30](/transcripts/ai/AI_Lec01?t=482)].
  - **Takeaway:** Token cost optimization is critical for production equity-research apps, even though individual investors can use retail subscriptions.
- **Example:** Father's 25-Stock Portfolio Digest  [[0:09:10–0:09:36](/transcripts/ai/AI_Lec01?t=550)] [Slides 12–13]
  - **Context:** Illustrating automated weekly watchlist surveillance.
  - **Data/details:** Flags 300% RPT jumps, depreciation policy changes, **Bajaj Finance** (RBI guidelines), **Tata Power** (solar PPAs), and **Pidilite** (0.3% promoter stake sale) [[0:09:10](/transcripts/ai/AI_Lec01?t=550)] [Slides 12–13].
  - **Takeaway:** AI can turn passive buy-and-hold monitoring into structured weekly risk alerts.

### d) Formulas, metrics & thresholds (if any)

| **Metric/Formula/Screen Filter** | **Definition or Expression** | **Speaker's benchmark/threshold** | **Interpretation** | **Timestamp** |
| --- | --- | --- | --- | --- |
| Enterprise LLM Cost Reduction | Chinese LLM token cost vs. Western models | 1/10th–1/20th (up to 1/100th) at 98–99% accuracy | Makes large-scale automated concall parsing viable | [[0:08:02–0:08:30](/transcripts/ai/AI_Lec01?t=482)] |

### e) Visual aid
None needed beyond the Stage 1 summary.

### f) Speaker's cautions & common mistakes
- **Skimming 45-page concalls manually:** Time-constrained investors routinely miss MD-vs.-CFO tone divergences and footnote policy changes unless they use structured AI extraction [[0:06:45–0:07:13](/transcripts/ai/AI_Lec01?t=405)] [Slide 11].
- **Assuming AI verifies its own output:** Even in 30-second results-season summaries, AI may state something not in the transcript—verification remains the investor's job [Slide 11, 14].

---

## AI-Lec01 – Stage 3: AI Tools Landscape: ChatGPT, Claude & Perplexity  [[0:10:51–0:19:18](/transcripts/ai/AI_Lec01?t=651)]

### a) What this stage answers
What is the critical difference between open-context and closed-context AI research, and how do ChatGPT, Claude, and Perplexity compare on pricing, context window, hallucination risk, and finance workflows?

### b) Detailed explanation

#### Open-Context vs. Closed-Context Research
A foundational classification for AI investing tools [[0:12:45–0:14:29](/transcripts/ai/AI_Lec01?t=765)]:

- **Closed-Context Research:** You upload specific documents (e.g., annual reports or brokerage PDFs into **NotebookLM** or attached files in **Claude**), and the model answers strictly from those provided sources—dramatically reducing hallucination [[0:12:45](/transcripts/ai/AI_Lec01?t=765), [0:16:37–0:17:11](/transcripts/ai/AI_Lec01?t=997)].
- **Open-Context Research:** You give a broad prompt (e.g., asking Claude or Gemini for an industry deep dive), and the model searches across external concalls, articles, and DRHPs on the web [[0:12:45](/transcripts/ai/AI_Lec01?t=765)]. *(Note: NotebookLM has also recently introduced web-based open-context discovery [[0:12:45](/transcripts/ai/AI_Lec01?t=765)].)*

#### 1. ChatGPT (OpenAI) [[0:10:51](/transcripts/ai/AI_Lec01?t=651), [0:12:25–0:15:03](/transcripts/ai/AI_Lec01?t=745)] [Slides 17–18]
- **Tiers & Pricing:** Free tier (**GPT-4o mini**, limited file uploads); Paid **ChatGPT Plus (~₹1,999/month)** with **GPT-4o**, web browsing, file uploads, and Custom GPTs [[0:12:25–0:14:29](/transcripts/ai/AI_Lec01?t=745)] [Slide 17].
- **Best For:** General-purpose analysis, quick summaries, brainstorming, first-draft research, and **Deep Research** [[0:10:51](/transcripts/ai/AI_Lec01?t=651), [0:12:45](/transcripts/ai/AI_Lec01?t=765)] [Slides 16–17].
- **Watch Out / Limitations:** Prone to hallucinating specific numbers and loses track on very long documents (30–40+ pages) [[0:12:45–0:14:29](/transcripts/ai/AI_Lec01?t=765)] [Slide 17]. In the speaker's testing, prompting ChatGPT 10 times to fetch **Gravita's Q3 FY26** concall growth triggers failed to find the Q3 concall 8 out of 10 times [[0:16:09](/transcripts/ai/AI_Lec01?t=969)].

#### 2. Claude (Anthropic) [[0:10:51](/transcripts/ai/AI_Lec01?t=651), [0:15:03–0:17:34](/transcripts/ai/AI_Lec01?t=903)] [Slides 19–21]
- **Tiers & Pricing:** Free tier hits token limits after a few prompts; Paid **Claude Pro (~₹2,000/month or \$20/month)** provides a **200,000-token context window** (also capped by usage limits) [[0:17:34](/transcripts/ai/AI_Lec01?t=1054)] [Slide 19].
- **Best For:** Deep document analysis—uploading an entire 180-page annual report, DRHP, or 50-page concall transcript to catch footnote changes buried on page 147, spotting contradictions, and "vibe coding" interactive market backtesting dashboards without knowing code [[0:15:27–0:16:09](/transcripts/ai/AI_Lec01?t=927)] [Slide 19].
- **Why Speaker Prefers It:** Once switching to Claude and Perplexity for finance, going back to ChatGPT for deep-dive research is difficult; Claude hallucinates far less frequently than ChatGPT, and reliably pulled **Gravita's Q3 FY26** concall triggers automatically [[0:15:03–0:16:37](/transcripts/ai/AI_Lec01?t=903)].
- **Watch Out / Limitations:** Primarily relies on uploaded documents for closed-context analysis (Slide 19 notes no real-time web access in its core document workflow) and can still hallucinate occasionally [[0:16:37](/transcripts/ai/AI_Lec01?t=997)] [Slide 19].

#### 3. Perplexity (Perplexity AI & Perplexity Finance) [[0:10:51](/transcripts/ai/AI_Lec01?t=651), [0:17:34–0:19:18](/transcripts/ai/AI_Lec01?t=1054)] [Slides 22–23]
- **Tiers & Pricing:** Free tier (**5 Pro searches/day**, unlimited standard searches); Paid **Perplexity Pro (~₹1,700/month)** adds unlimited Pro searches, file uploads, and image generation [[0:17:34](/transcripts/ai/AI_Lec01?t=1054)] [Slide 22].
- **Best For:** Real-time financial research with **clickable source citations** (e.g., latest news, regulatory changes, or building interactive stock dashboards for companies like **Infotech** [?] and **Omnitech Engineering** [?]) [[0:18:10–0:19:18](/transcripts/ai/AI_Lec01?t=1090)] [Slides 22–23]. **Perplexity Finance** is highlighted as exceptionally data-oriented [[0:10:51](/transcripts/ai/AI_Lec01?t=651), [0:18:10](/transcripts/ai/AI_Lec01?t=1090)].
- **Watch Out / Limitations:** Not ideal for analyzing your own uploaded long documents—use Claude for deep document work and Perplexity for live sourced search [Slide 22].

### c) Examples & case studies
- **Example:** Gravita India Q3 FY26 Concall Retrieval  [[0:16:09](/transcripts/ai/AI_Lec01?t=969)]
  - **Context:** Comparing open-web/concall retrieval accuracy between ChatGPT and Claude.
  - **Data/details:** Prompting for Q3 FY26 growth triggers succeeded reliably in Claude, whereas ChatGPT failed to locate the Q3 concall in 8 out of 10 attempts [[0:16:09](/transcripts/ai/AI_Lec01?t=969)].
  - **Takeaway:** Choose Claude over ChatGPT for deep, low-hallucination concall and annual report analysis.
- **Example:** Interactive Stock Dashboards (Infotech [?] & Omnitech Engineering [?])  [[0:18:10](/transcripts/ai/AI_Lec01?t=1090)]
  - **Context:** Single-prompt creation of interactive web dashboards with clickable graphs in Perplexity/Claude [[0:18:10](/transcripts/ai/AI_Lec01?t=1090)].
  - **Takeaway:** Non-coders can generate interactive company dashboards with a single structured prompt.

### d) Formulas, metrics & thresholds (if any)

| **Metric/Formula/Screen Filter** | **Definition or Expression** | **Speaker's benchmark/threshold** | **Interpretation** | **Timestamp** |
| --- | --- | --- | --- | --- |
| Claude Pro Context & Price | Token window & monthly cost | 200,000 tokens; ₹2,000/mo (\$20/mo) | Reads an entire ~180-page annual report in one pass | [[0:17:34](/transcripts/ai/AI_Lec01?t=1054)] [Slide 19] |
| Perplexity Free / Pro Limits | Pro search quota & monthly cost | 5 Pro/day free; ~₹1,700/mo Pro | Best for live cited financial research | [[0:17:34](/transcripts/ai/AI_Lec01?t=1054)] [Slide 22] |
| ChatGPT Plus Cost | Monthly subscription | ~₹1,999/mo | Best for brainstorming/first drafts; watch long-doc numbers | [Slide 17] |

### e) Visual aid

| **Tool** | **Pricing (Free / Paid)** | **Core Strength** | **Key Limitation** |
| --- | --- | --- | --- |
| **ChatGPT** | GPT-4o mini / ~₹1,999 mo | First drafts, brainstorming, Deep Research | Hallucinates numbers; skims 30–40+ page docs |
| **Claude** | Limited / ₹2,000 mo (\$20) | 200K context, 180-pg ARs, footnotes, dashboards | Can still hallucinate occasionally; upload docs for best results |
| **Perplexity** | 5 Pro/day / ~₹1,700 mo | Live web + Perplexity Finance with clickable citations | Not built for analyzing your own long uploaded PDFs |

### f) Speaker's cautions & common mistakes
- **Using ChatGPT on 30–40+ page PDFs without guardrails:** It loses track of long documents and hallucinates specific numbers [[0:12:45–0:14:29](/transcripts/ai/AI_Lec01?t=765)] [Slide 17].
- **Using Perplexity for heavy PDF forensics:** Perplexity is a live sourced search engine, not a deep document analyst—use Claude or NotebookLM for uploaded ARs [Slide 22].

---

## AI-Lec01 – Stage 4: AI Tools Landscape: Gemini, Grok, NotebookLM & Indian Platforms  [[0:19:18–0:31:28](/transcripts/ai/AI_Lec01?t=1158)]

### a) What this stage answers
How do Gemini Deep Research, Grok, NotebookLM, and Indian equity platforms (Screener.in, StockScans, Tijori Finance, Quartr) fit into an integrated research stack, and what is the ROI of paid AI subscriptions?

### b) Detailed explanation

#### 4. Gemini (Google) [[0:19:18–0:20:31](/transcripts/ai/AI_Lec01?t=1158)] [Slides 24–25]
- **Tiers & Pricing:** Free basic Gemini with a Google account; Paid **Gemini Advanced (~₹1,950/month)** includes Deep Research, 2 TB storage, and Gmail/Docs integration [Slide 24].
- **Best For:**  **Deep Research mode** (takes 5–10 minutes to synthesize dozens of sources into a comprehensive sector report—e.g., *"Map the Indian hospital sector—who's expanding, who's overleveraged, what are the key trends for 2026?"*) [[0:19:18–0:19:30](/transcripts/ai/AI_Lec01?t=1158)] [Slides 24–25]. Also integrates increasingly with **Google Finance** (with more upgrades expected over 3–4 months) [[0:20:05](/transcripts/ai/AI_Lec01?t=1205)].
- **Watch Out:** Not for quick queries (use Perplexity for speed, Gemini for sector depth) [Slide 24].
- **Mastering One Tool:** Speaker's view: pick **one** primary tool (Claude, Gemini, Perplexity, or ChatGPT) and build muscle memory rather than juggling everything superficially; personally, he leans toward **Claude** paired with **Gemini** [[0:19:30–0:20:05](/transcripts/ai/AI_Lec01?t=1170)].

#### 5. Grok (xAI) [[0:21:38](/transcripts/ai/AI_Lec01?t=1298)] [Slides 26–27]
- **Tiers & Pricing:** Included with X Premium (~₹650/mo) or X Premium+ (~₹1,300/mo) [Slide 26].
- **Intended Use vs. Speaker's View:** Designed for real-time FinTwit (X) sentiment, but speaker advises **avoiding Grok** because answer quality has "fallen off a cliff lately," and X opinions never substitute for primary research [[0:11:45](/transcripts/ai/AI_Lec01?t=705), [0:21:38](/transcripts/ai/AI_Lec01?t=1298)] [Slide 26].

#### 6. NotebookLM (Google) [[0:21:38–0:23:23](/transcripts/ai/AI_Lec01?t=1298)] [Slides 28–29]
- **Tiers & Pricing:** Free (**50 sources/notebook**, 100 notebooks); Paid **NotebookLM Plus (~₹1,650/mo**, bundled with Google One AI Premium, **300 sources/notebook**) [[0:21:38](/transcripts/ai/AI_Lec01?t=1298)] [Slide 28].
- **Best For:**  **Zero-hallucination closed-context synthesis**—upload 5–8 competitor annual reports or brokerage reports and ask *"What's the consensus target price? Where do analysts disagree on growth outlook?"* (demonstrated on the diagnostic sector) [[0:22:36](/transcripts/ai/AI_Lec01?t=1356)] [Slides 28–29]. Also builds **presentations**, **value chains**, and **Audio Overviews** (podcast-style summaries for commuting) [[0:11:45](/transcripts/ai/AI_Lec01?t=705), [0:22:13](/transcripts/ai/AI_Lec01?t=1333)] [Slide 28].

#### 7. Indian Equity Platforms & Tool-to-Job Mapping [[0:23:23–0:29:36](/transcripts/ai/AI_Lec01?t=1403)] [Slides 30–31]
Indian data platforms provide the **data**, while LLMs help you **think** about the data [Slide 30]:

- **Screener.in:** Gold standard for screening (excellent free tier; Premium ~₹4,000/yr); includes token-limited AI Q&A [[0:23:23](/transcripts/ai/AI_Lec01?t=1403)] [Slide 30].
- **StockScans:** Fundamental + momentum screening with an integrated **Guidance Tracker** covering the last **12–16 conference calls** (color-coded *Met*, *Missed*, *In Progress* with direct source-page links—e.g., **GPIL** guiding ₹25,000 cr revenue by FY30) and upcoming 20-page AI detailed reports [[0:23:23–0:25:37](/transcripts/ai/AI_Lec01?t=1403)] [Slide 30].
- **Tijori Finance:** Backed by a **\$5M** Zerodha investment; features a **Concall Monitor** that publishes live conference call transcripts and AI summaries within ~30–60 minutes of a call concluding (e.g., **Omnitech**), geared toward institutional pricing [[0:26:18–0:27:25](/transcripts/ai/AI_Lec01?t=1578)] [Slide 30].
- **Quartr:** First-party IR materials and earnings call libraries [Slide 30].

**Tool-to-Job Workflow [[0:27:25–0:29:04](/transcripts/ai/AI_Lec01?t=1645)] [Slide 31]:**

- *Finding Ideas:* Screener.in / StockScans → Claude/ChatGPT (15–20 page thesis) → Perplexity (recent news).
- *Deep Company Analysis:* Claude (annual report) → Perplexity (cross-check) → NotebookLM (multi-report comparison).
- *Earnings Season:* Claude (concall contradictions & deflections) → Perplexity (market reaction).
- *Sector Research:* Gemini Deep Research (overview) → Claude (peer deep dives) → Perplexity (latest data). For example, the speaker generated a **40–50 page HVDC sector report** using Claude and Gemini covering **Siemens**, **Hitachi** [? STT: "Itachi"], **Quality Power**, **KSH International**, and **GE Vernova** [[0:28:28–0:29:04](/transcripts/ai/AI_Lec01?t=1708)].

#### 8. Paid Subscription ROI & Promotional Offers [[0:29:36–0:31:28](/transcripts/ai/AI_Lec01?t=1776)] [Slide 32]
- **Recommended Stack:** If paying for **one** tool → **Claude Pro** (₹2,000/mo); if **two** → add **Perplexity Pro** (~₹1,700/mo; ~₹4,000/mo or ₹48,000/yr combined) [Slide 32].
- **ROI Math:** Saving **15–20 hours/month** (for a working professional who only has 3–4 hours/week) at **₹500/hour** = **₹7,500–₹10,000/month** in time saved versus ~₹4,000/month cost [[0:29:36](/transcripts/ai/AI_Lec01?t=1776)] [Slide 32]. Avoiding even **one fraud** like **Gensol** (down **92%**) via a quick forensic prompt pays for the subscription 100x over—making it an **investment, not a cost** [[0:30:11](/transcripts/ai/AI_Lec01?t=1811)] [Slide 32].
- **Free Promos & Tools to Skip:** Check telecom bundles (**Airtel** offered 1 year of Perplexity Pro free; **Jio** bundled Google/Gemini offers); speaker advises skipping **Microsoft Copilot** ("used it once, didn't like it") [[0:30:11–0:31:28](/transcripts/ai/AI_Lec01?t=1811)].

### c) Examples & case studies
- **Example:** Indian Hospital Sector (Gemini Deep Research)  [[0:19:18](/transcripts/ai/AI_Lec01?t=1158)] [Slides 24–25]
  - **Context:** Multi-step sector mapping across capex expansion and leverage.
  - **Takeaway:** Gemini Deep Research excels at 5–10 minute cross-source industry overviews.
- **Example:** GPIL Guidance Tracker (StockScans)  [[0:24:43–0:25:02](/transcripts/ai/AI_Lec01?t=1483)]
  - **Context:** Tracking management commitments across 12–16 concalls.
  - **Data/details:** Click-through to the exact concall page showing **FY30 annual revenue target of ₹25,000 crore** [[0:25:02](/transcripts/ai/AI_Lec01?t=1502)].
  - **Takeaway:** Automated guidance tracking turns multi-year concall promises into auditable *Met/Missed/In Progress* records.
- **Example:** HVDC Sector 40–50 Page Report (Claude + Gemini)  [[0:28:28–0:29:04](/transcripts/ai/AI_Lec01?t=1708)]
  - **Context:** Generating institutional-grade sector research where no domestic brokerage report existed.
  - **Data/details:** Mapped **Siemens**, **Hitachi** [? "Itachi"], **Quality Power**, **KSH International**, and **GE Vernova** across the full HVDC value chain [[0:29:04](/transcripts/ai/AI_Lec01?t=1744)].
  - **Takeaway:** Combining Gemini and Claude bridges research gaps in niche industrial themes.
- **Example:** Gensol Fraud Avoidance  [[0:30:11](/transcripts/ai/AI_Lec01?t=1811)] [Slide 32]
  - **Context:** Quantifying the downside-protection ROI of paid AI tools.
  - **Data/details:**  **Gensol** dropped **92%**; a simple forensic prompt flags red flags early [[0:30:11](/transcripts/ai/AI_Lec01?t=1811)] [Slide 32].
  - **Takeaway:** Avoiding a single blow-up pays for years of AI subscriptions.

### d) Formulas, metrics & thresholds (if any)

| **Metric/Formula/Screen Filter** | **Definition or Expression** | **Speaker's benchmark/threshold** | **Interpretation** | **Timestamp** |
| --- | --- | --- | --- | --- |
| Monthly AI Time-Savings ROI | (15–20 hrs saved × ₹500/hr) vs. ₹4,000/mo cost | ₹7,500–₹10,000/mo value vs. ₹4,000/mo | Net positive ROI for working professionals | [[0:29:36](/transcripts/ai/AI_Lec01?t=1776)] [Slide 32] |
| NotebookLM Capacity | Sources & notebooks (Free vs. Plus) | 50 sources / 100 notebooks (Free); 300 sources (₹1,650/mo) | Closed-context synthesis with zero external hallucination | [Slide 28] |

### e) Visual aid
```
Indian Data Platforms (Screener, StockScans, Tijori, Quartr)  ──→  Provide Raw Filings & Concalls
                                                                        ↓
AI Reasoning Stack:
  ├── Sector Overview: Gemini Deep Research (5–10 min synthesis)
  ├── Deep Filing/AR Forensics: Claude Pro (200K context, low hallucination)
  ├── Multi-Report Synthesis: NotebookLM (50–300 sources, closed-context)
  └── Live News & Cross-Check: Perplexity Pro (clickable web citations)
```

### f) Speaker's cautions & common mistakes
- **Chasing every shiny new app without muscle memory:** Pick one core LLM and master it; your edge is judgment, not tool-hopping [[0:19:30–0:21:38](/transcripts/ai/AI_Lec01?t=1170)].
- **Using Grok or Copilot for financial analysis:** Speaker avoids Grok (declining answer quality; FinTwit ≠ research) and Copilot [[0:21:38](/transcripts/ai/AI_Lec01?t=1298), [0:30:11](/transcripts/ai/AI_Lec01?t=1811)] [Slide 26].
- **Using Gemini Deep Research for quick lookups:** It takes 5–10 minutes; use Perplexity for fast sourced answers [Slide 24].

Batch complete: 1-4.

---

# AI-Lec01: AI for the Intelligent Investor — Day 1 (Step 1B: Stages 5–8)

## AI-Lec01 – Stage 5: Prompt Engineering 101: CRP Framework & Research Prompts [[0:31:28–0:37:38](/transcripts/ai/AI_Lec01?t=1888)]

### a) What this stage answers
How should an investor structure prompts using the CRP framework and the 5 rules of prompting to turn an LLM into an institutional-grade equity research assistant?

### b) Detailed explanation

#### What Prompting Is & The CRP Framework
Think of an AI model as a very knowledgeable yet innocent child—the quality of its answer depends directly on the quality of your question ([[0:31:28–0:32:02](/transcripts/ai/AI_Lec01?t=1888)], [Slide 33–34]). Prompting is often called the "modern-day coding language" because asking precise questions in plain English produces institutional-grade research without writing code ([[0:33:43–0:34:02](/transcripts/ai/AI_Lec01?t=2023)]).

To structure any prompt reliably, use the **CRP Framework** ([[0:32:02](/transcripts/ai/AI_Lec01?t=1922)], [[0:35:47–0:36:20](/transcripts/ai/AI_Lec01?t=2147)]):

- **C — Context:** Upload the source documents (annual reports, concalls, export data) or specify the exact company, quarter, and sector ([[0:32:02](/transcripts/ai/AI_Lec01?t=1922), [0:34:31–0:34:48](/transcripts/ai/AI_Lec01?t=2071)]).
- **R — Role:** Assign a clear persona (e.g., *"You are a world-class equity analyst working for Goldman Sachs"*), which dictates how the model prioritizes information ([[0:32:40–0:33:15](/transcripts/ai/AI_Lec01?t=1960), [0:34:31](/transcripts/ai/AI_Lec01?t=2071)]).
- **P — Prompt:** Ask specific, structured questions and define the exact output format ([[0:32:02](/transcripts/ai/AI_Lec01?t=1922), [0:33:15–0:33:43](/transcripts/ai/AI_Lec01?t=1995)]).

#### The 5 Rules of Good Prompting (Slide 35)
1. **Give It a Role:** Assigning *"senior equity research analyst"* or *"world-class equity analyst at Goldman Sachs"* shapes analytical depth and even formatting (e.g., requesting a white-and-blue Goldman Sachs style PDF) ([[0:33:15](/transcripts/ai/AI_Lec01?t=1995), [0:34:31](/transcripts/ai/AI_Lec01?t=2071)], [Slide 35]).
2. **Give It Context:** Upload the filing directly (preferable to avoid hallucination) or explicitly instruct the model to review the last 12 conference calls or last 5 years of annual reports ([[0:34:31–0:34:48](/transcripts/ai/AI_Lec01?t=2071)], [Slide 35]).
3. **Be Specific About What You Want:** Avoid vague queries; ask for specific items such as *"top 5 red flags in related party transactions, with page numbers"* ([[0:34:48](/transcripts/ai/AI_Lec01?t=2088)], [Slide 35]).
4. **Tell It the Format:** Specify tables (e.g., Metric | FY24 | FY25 | Change %) or structured research notes ([[0:34:48–0:35:18](/transcripts/ai/AI_Lec01?t=2088)], [Slide 35]).
5. **Ask It to Challenge Itself:** Instruct the model to critique its own thesis (*"What could be wrong with this analysis?"*) or assign percentage probabilities to each growth trigger in a scenario analysis (e.g., uploading export data to map molecules by geography and estimating trigger probabilities in Claude) ([[0:35:18–0:36:20](/transcripts/ai/AI_Lec01?t=2118)], [Slide 35]).

#### The 3-Step Deep-Dive Prompt Framework (Slide 36)
Instead of reading a 300-page annual report linearly, run three sequential prompts on an uploaded FY25 annual report ([[0:36:20–0:37:38](/transcripts/ai/AI_Lec01?t=2180)], [Slide 36]):

1. **The Overview Prompt:** Summarize the business model, competitive positioning, 5-year financial trend, management quality signals, and key risks as a research note ([[0:36:20](/transcripts/ai/AI_Lec01?t=2180)], [Slide 36]).
2. **The Forensic Prompt:** Dig into changes in accounting policies, related-party transactions growing faster than revenue, contingent liabilities, auditor qualifications ([? STT: "order qualifications"]), and cash-flow vs. reported-profit divergence ([[0:36:50](/transcripts/ai/AI_Lec01?t=2210)], [Slide 36]).
3. **The Contrarian ("Thesis Breaker") Prompt:** Assign the role of an analyst specializing in risk factors and ask for the top 5 data-backed reasons the stock could underperform, citing the annual report and concalls ([[0:36:50–0:37:38](/transcripts/ai/AI_Lec01?t=2210)], [Slide 36]).

### c) Examples & case studies
- **Example:** Infosys Q3 FY26 ([[0:32:02](/transcripts/ai/AI_Lec01?t=1922)], [Slide 34])
  - Context: Contrasting a bad prompt vs. a good CRP prompt.
  - Data/details: Bad prompt (*"Tell me about Infosys"*) returns a useless Wikipedia summary. Good prompt specifies Indian IT equity analyst role, Q3 FY26 results, 4-quarter revenue guidance vs. actuals, and deal TCV commentary shifts.
- **Example:** Divi's Laboratories ([[0:32:40–0:33:15](/transcripts/ai/AI_Lec01?t=1960)])
  - Context: Generating an institutional deep-dive report.
  - Data/details: Goldman Sachs analyst role + value chain, peer differentiation, margin trajectory, 3-year bull/base/bear scenario analysis, and white-and-blue PDF formatting.
- **Example:** Sai Life [? STT: "same life"] & Gravita ([[0:35:47](/transcripts/ai/AI_Lec01?t=2147), [0:36:20](/transcripts/ai/AI_Lec01?t=2180)])
  - Context: Scenario probability assignment (Sai Life [?], plus export data molecule-to-geography mapping) and running the 3-step Overview/Forensic/Contrarian prompt on Gravita's FY25 annual report.

### d) Formulas, metrics & thresholds
None stated in this stage.

### e) Visual aid
```
Bad Prompt: "Tell me about [Company]" → Generic Wikipedia summary
Good Prompt (CRP):
  Context (Uploaded AR/Concall + Quarter/Sector)
+ Role    ("Senior Equity Research Analyst")
+ Prompt  (Specific questions + Table/Note Format + Self-Challenge/Probabilities)
→ 3-Step Deep Dive: [1. Overview] → [2. Forensic] → [3. Contrarian Bear Case]
```

### f) Speaker's cautions & common mistakes
- Using vague, open-ended prompts without uploading source documents, which increases hallucination risk ([[0:32:02](/transcripts/ai/AI_Lec01?t=1922), [0:34:48](/transcripts/ai/AI_Lec01?t=2088)]).
- Skipping the Contrarian/Thesis-Breaker prompt on your own best portfolio holdings ([[0:36:50–0:37:38](/transcripts/ai/AI_Lec01?t=2210)]).

---

## AI-Lec01 – Stage 6: Live Demo 1: India Macro & Nifty 50 EPS Dashboard (Perplexity) [[0:37:38–0:43:20](/transcripts/ai/AI_Lec01?t=2258)]

### a) What this stage answers
How can an investor use Perplexity without writing code to build an interactive macro dashboard testing the relationship between India's nominal GDP growth, Nifty 50 EPS growth, and index returns?

### b) Detailed explanation

#### Prompting Perplexity as a Top-Down Macro Analyst
Opening Perplexity, the speaker demonstrated a single natural-language prompt assigning the role of a *"world-class top-down equity market analyst in India"* and requesting an interactive macro dashboard ([[0:37:38–0:38:50](/transcripts/ai/AI_Lec01?t=2258)]):

1. India's **nominal GDP growth rate** from **2000 to 2026** ([[0:38:17–0:38:50](/transcripts/ai/AI_Lec01?t=2297)]).
2. **Nifty 50 EPS growth rate** over the same period ([[0:38:50](/transcripts/ai/AI_Lec01?t=2330)]).
3. **Nifty 50 index returns** over the same period ([[0:38:50](/transcripts/ai/AI_Lec01?t=2330)]).
4. **Statistical correlation** drawn across all three series ([[0:38:50](/transcripts/ai/AI_Lec01?t=2330)]).

#### Key Findings from the Generated Dashboard
Within ~10 minutes—with zero manual coding—Perplexity generated an interactive India Macro Dashboard with charts, scenario tables, and correlation metrics ([[0:41:01–0:43:20](/transcripts/ai/AI_Lec01?t=2461)]):

- **Strong Nominal GDP → Strong EPS & Returns:** When India's nominal GDP growth was ~15% (or in the **11–13%+** zone), Nifty 50 EPS growth surged (e.g., 95% in a high-growth year) and Nifty returns exceeded **24%** ([[0:42:21](/transcripts/ai/AI_Lec01?t=2541), [0:43:04–0:43:20](/transcripts/ai/AI_Lec01?t=2584)]).
- **Slowing Nominal GDP → Compressed Returns:** When nominal GDP growth decelerated toward **14%** and then **10%** over the recent two years, Nifty 50 EPS growth dropped to **8%** (and even turned negative in the latest year), pulling Nifty returns down to flat / **-12.7%** ([[0:42:21–0:43:04](/transcripts/ai/AI_Lec01?t=2541)]).

### c) Examples & case studies
- **Example:** India Nominal GDP vs. Nifty 50 EPS Dashboard ([[0:37:38–0:43:20](/transcripts/ai/AI_Lec01?t=2258)])
  - Context: Testing the market thesis that slowing nominal GDP growth compresses Indian equity returns.
  - Data/details: 2000–2026 series; 15% nominal GDP → 95% EPS growth & >24% Nifty return; 10% nominal GDP → 8% EPS growth / negative EPS growth and -12.7% Nifty return.
  - Takeaway: Natural-language prompting turns raw macro hypotheses into quantified correlation dashboards in ~10 minutes.

### d) Formulas, metrics & thresholds

| **Metric/Formula/Screen Filter** | **Definition or Expression** | **Speaker's benchmark/threshold** | **Interpretation** | **Timestamp** |
| --- | --- | --- | --- | --- |
| Nominal GDP Sweet Spot | India Nominal GDP Growth Rate (2000–2026) | ≥ 11–13% | Associated with strong Nifty 50 EPS growth and equity returns; ~10% corresponds to muted/flat returns | [[0:42:21–0:43:20](/transcripts/ai/AI_Lec01?t=2541)] |

### e) Visual aid
None needed.

### f) Speaker's cautions & common mistakes
None stated in this stage.

---

## AI-Lec01 – Stage 7: Live Demo 2: Market Backtesting Dashboards (Nifty P/E & FII/DII Flows) [[0:43:20–0:53:09](/transcripts/ai/AI_Lec01?t=2600)]

### a) What this stage answers
How can investors use ChatGPT, Claude, and Perplexity together to backtest valuation heuristics (Nifty P/E < 20x) and macro flow relationships (FII outflows vs. USD/INR and DII decoupling) while catching data caveats?

### b) Detailed explanation

#### Meta-Prompting: Using ChatGPT to Write Quant Prompts
Rather than writing a complex quantitative prompt from scratch, the speaker asked ChatGPT to draft a detailed prompt for backtesting the SOIC Nifty Ranking Meter hypothesis (*"when Nifty P/E falls below 20x, 3–5 year forward returns improve"*) ([[0:39:23–0:40:22](/transcripts/ai/AI_Lec01?t=2363), [0:41:01–0:41:23](/transcripts/ai/AI_Lec01?t=2461)]). Because ChatGPT had been trained on uploaded SOIC PDFs, it automatically generated a structured *"world-class quantitative equity analyst and Python developer"* prompt in SOIC style ([[0:39:55–0:40:22](/transcripts/ai/AI_Lec01?t=2395)]).

#### Claude Backtest 1: Nifty 50 P/E Thresholds (1999–2025/2026)
Pasting the prompt into **Claude** produced an interactive Nifty 50 P/E backtesting dashboard ([[0:43:20–0:46:47](/transcripts/ai/AI_Lec01?t=2600)]):

- **At P/E ≤ 20x:** Median 2-year CAGR = **22.2%**, 3-year CAGR = **16.6%**, 5-year CAGR = **16.3%** (in line with earnings growth), worst CAGR = **-11%**, and win rate = **96%** ([[0:44:58](/transcripts/ai/AI_Lec01?t=2698)]). *(Speaker also noted a 29% median CAGR figure in the 20x comparison at [[0:44:58](/transcripts/ai/AI_Lec01?t=2698)].)*
- **At P/E = 25x:** Worst-case CAGR drops to **-36%** with a lower win rate over shorter horizons—yet over a **7-year** horizon, the win rate still reaches **100%** because valuation pain normalizes over 2–3 years, illustrating why *"time in the market beats timing the market"* ([[0:44:58–0:46:19](/transcripts/ai/AI_Lec01?t=2698)]).
- **Critical Data Caveat:** Claude itself flagged a 2021 methodological shift in Nifty 50 P/E from **standalone EPS to consolidated EPS**, reminding users to account for that discrepancy in historical comparisons ([[0:46:19–0:46:47](/transcripts/ai/AI_Lec01?t=2779)]).

#### Claude Backtest 2: 20-Year FII Flows vs. USD/INR & Sensex (Through March 27)
Using another top-down macro prompt in **Claude**, the speaker analyzed 20 years of FII inflows/outflows against USD/INR and Sensex returns using cited **NSE, NSDL, and Business Standard** data through March 27 ([[0:47:14–0:51:40](/transcripts/ai/AI_Lec01?t=2834)]):

- **Record FII Selling & INR Depreciation:** FY26 saw the highest FII selling ever (**₹1,76,000 crore**), alongside **~10%+ INR depreciation** from **₹85 to ₹94.3** per USD ([[0:48:58–0:50:56](/transcripts/ai/AI_Lec01?t=2938)]).
- **DII-Led Decoupling:** Even though FIIs sold **₹4.25 lakh crore** of Indian equities over 4 years, Sensex returns remained positive because domestic institutional investors (DIIs) poured in offsetting liquidity ([[0:49:39–0:50:23](/transcripts/ai/AI_Lec01?t=2979)]).
- **Scenario & Monthly Granularity:** The dashboard also modeled an FY27 scenario (if Iran tensions de-escalate, crude drops below **\$75**, and the Fed cuts rates, INR could recover to **85–87** and FII inflows could snap back) and broke down monthly flows from April 2025 to March 2026 ([[0:49:39](/transcripts/ai/AI_Lec01?t=2979), [0:51:08](/transcripts/ai/AI_Lec01?t=3068)]).

#### Perplexity Backtest 3: 3-Year Return Distribution by P/E Bucket
In **Perplexity**, a return-distribution dashboard mapped 3-year forward returns across entry P/E buckets (highlighting the **18–20x P/E** entry sweet spot, while noting the COVID-era anomaly where depressed "E" temporarily pushed P/E to 28–30x right before earnings exploded) ([[0:51:40–0:52:48](/transcripts/ai/AI_Lec01?t=3100)]).

### c) Examples & case studies
- **Example:** Nifty 50 P/E Backtest ([[0:43:20–0:46:47](/transcripts/ai/AI_Lec01?t=2600)])
  - Context: Validating the SOIC Nifty Ranking Meter rule (P/E < 20x).
  - Data/details: 1999–2025/2026 data; P/E < 20x yielded 16.6% (3Y) / 16.3% (5Y) / 22.2% (2Y) median CAGR, 96% win rate, -11% worst CAGR; P/E 25x had -36% worst CAGR but 100% 7Y win rate.
- **Example:** FII Outflows vs. USD/INR & Sensex ([[0:47:14–0:51:40](/transcripts/ai/AI_Lec01?t=2834)])
  - Context: Quantifying currency depreciation and DII decoupling.
  - Data/details: FY26 FII selling ₹1,76,000 cr (4-year total ₹4.25 lakh cr); INR ₹85 → ₹94.3; sourced from NSE, NSDL, Business Standard.

### d) Formulas, metrics & thresholds

| **Metric/Formula/Screen Filter** | **Definition or Expression** | **Speaker's benchmark/threshold** | **Interpretation** | **Timestamp** |
| --- | --- | --- | --- | --- |
| Nifty P/E Value Entry | Nifty 50 P/E Threshold | < 20x (18–20x bucket) | 96% win rate; 16.6% 3Y / 16.3% 5Y median CAGR; -11% worst CAGR | [[0:44:58](/transcripts/ai/AI_Lec01?t=2698), [0:51:40](/transcripts/ai/AI_Lec01?t=3100)] |
| Nifty P/E Rich Entry | Nifty 50 P/E Threshold | 25x | -36% worst CAGR near-term, but 100% win rate over 7 years | [[0:44:58–0:45:45](/transcripts/ai/AI_Lec01?t=2698)] |
| FII Outflow & INR Stress | FY26 FII Selling / 4Y Cumulative | ₹1,76,000 cr (FY26) / ₹4.25L cr (4Y) | Offset by DII inflows ("DII-led decoupling") keeping Sensex positive | [[0:48:58–0:50:23](/transcripts/ai/AI_Lec01?t=2938)] |

### e) Visual aid
None needed.

### f) Speaker's cautions & common mistakes
- Ignoring **source verification** and **methodological breaks** (such as Nifty's 2021 switch from standalone to consolidated EPS, or COVID-era artificially high P/E from depressed earnings) ([[0:46:19–0:46:47](/transcripts/ai/AI_Lec01?t=2779), [0:48:25](/transcripts/ai/AI_Lec01?t=2905), [0:52:21](/transcripts/ai/AI_Lec01?t=3141)]).
- Always explicitly ask the model for exact data sources and instruct it to be 100% sure of figures before concluding ([[0:48:25](/transcripts/ai/AI_Lec01?t=2905)]).

---

## AI-Lec01 – Stage 8: Session Wrap-Up & Day 2 Roadmap [[0:53:09–0:55:20](/transcripts/ai/AI_Lec01?t=3189)]

### a) What this stage answers
What resources are being released in the Library of Prompts, and what practical workflows will be covered in Day 2?

### b) Detailed explanation

#### Library of Prompts & Day 2 Schedule
Day 1 served as a 1-hour introduction to what AI can and cannot do, tool selection, prompting, and macro/backtesting dashboards ([[0:53:09](/transcripts/ai/AI_Lec01?t=3189), [0:54:09](/transcripts/ai/AI_Lec01?t=3249)]). For Day 2 (1:00 PM to 5:00 PM), the speaker announced releasing the full **Library of Prompts** (8,200 [?] prompts referenced earlier at [[0:34:02](/transcripts/ai/AI_Lec01?t=2042)], consolidated into a PDF and Google Drive) covering ([[0:53:09–0:54:44](/transcripts/ai/AI_Lec01?t=3189)]):

- Market dashboards & backtesting prompts (including confirmation-bias checks and live-market 4:00 PM post-close data) ([[0:53:09](/transcripts/ai/AI_Lec01?t=3189), [0:54:09–0:54:44](/transcripts/ai/AI_Lec01?t=3249)]).
- Automated portfolio/watchlist Monday-morning newsletters ([[0:53:09](/transcripts/ai/AI_Lec01?t=3189)]).
- Screening prompts, presentation creation, deep-dive research reports, bull/base/bear scenario analysis, industry analysis, forensic analysis, DRHP research, and promoter research ([[0:53:09–0:54:44](/transcripts/ai/AI_Lec01?t=3189)]).
- A complete **Hallucination Avoidance Checklist** ([[0:48:25](/transcripts/ai/AI_Lec01?t=2905), [0:54:09](/transcripts/ai/AI_Lec01?t=3249)]).

#### StockScans Enterprise Note & Stage 2 International Screening
Reiterating how StockScans operates in production, the speaker noted they use a Chinese LLM model trained internally over months, cutting token costs to roughly 1/20th–1/30th [? verify vs. 1/10th–1/20th in Stage 2] ([[0:54:44–0:55:20](/transcripts/ai/AI_Lec01?t=3284)]). Day 2 will also demonstrate international stock Stage 2 screening ([[0:54:44–0:55:20](/transcripts/ai/AI_Lec01?t=3284)]).

### c) Examples & case studies
- **Example:** StockScans Chinese LLM Deployment ([[0:54:44–0:55:20](/transcripts/ai/AI_Lec01?t=3284)])
  - Context: Cost optimization in production equity-research AI pipelines.
  - Data/details: Cost reduced to 1/20th–1/30th [? verify] of standard enterprise API costs; developer treats exact stack as a competitive advantage.

### d) Formulas, metrics & thresholds
None stated in this stage.

### e) Visual aid
None needed.

### f) Speaker's cautions & common mistakes
- Running live-market backtests before the 4:00 PM market close, which causes tools to pull previous-day data ([[0:54:44](/transcripts/ai/AI_Lec01?t=3284)]).

Batch complete: 5-8.

---

# AI-Lec01: AI for the Intelligent Investor — Day 1 (Step 1C: Master Lists, Self-Test & Coverage Check)

## 6. CONSOLIDATED FORMULA & METRIC SHEET

| **Metric / Screen** | **Formula / Filter Condition** | **Speaker's Benchmark** | **When to Use** | **Stage** | **Timestamp** |
| --- | --- | --- | --- | --- | --- |
| Enterprise LLM Cost Reduction | Chinese LLM token cost vs. Western models | 1/10th–1/20th (up to 1/100th) at 98–99% accuracy; 1/20th–1/30th [? verify] | Scaling automated concall guidance tracking across thousands of firms | Stage 2, 8 | [[0:08:02–0:08:30](/transcripts/ai/AI_Lec01?t=482), [0:54:44–0:55:20](/transcripts/ai/AI_Lec01?t=3284)] |
| 2 AM Screener Thesis Filter | ROE > 15% (5Y) + Capital Employed Growth < 10% p.a. | High ROE not reinvested → capital return vs. out of runway | Turning generic Screener filters into 30-sec investment theses | Stage 2 | [Slides 8–9] |
| Claude Pro Context & Cost | Context window & monthly price | 200,000 tokens; ₹2,000/mo (\$20/mo) | Deep analysis of 180-page ARs, DRHPs, footnotes & dashboards | Stage 3 | [[0:17:34](/transcripts/ai/AI_Lec01?t=1054)] [Slide 19] |
| Perplexity Free / Pro Limits | Pro search quota & monthly price | 5 Pro/day free; ~₹1,700/mo Pro | Live financial research with clickable source citations | Stage 3 | [[0:17:34](/transcripts/ai/AI_Lec01?t=1054)] [Slide 22] |
| ChatGPT Plus Cost | Monthly subscription | ~₹1,999/mo | Brainstorming, first drafts & meta-prompting (watch long-doc numbers) | Stage 3 | [Slide 17] |
| Gemini Advanced Cost | Monthly subscription | ~₹1,950/mo (includes 2 TB storage) | 5–10 min Deep Research sector reports | Stage 4 | [Slide 24] |
| NotebookLM Capacity | Sources & notebooks (Free vs. Plus) | 50 sources / 100 notebooks (Free); 300 sources (~₹1,650/mo) | Closed-context synthesis with near-zero external hallucination | Stage 4 | [[0:21:38](/transcripts/ai/AI_Lec01?t=1298)] [Slide 28] |
| Monthly AI Time-Savings ROI | (15–20 hrs saved × ₹500/hr) vs. ₹4,000/mo cost | ₹7,500–₹10,000/mo value vs. ₹4,000/mo | Justifying paid AI stack (plus avoiding 1 fraud like Gensol -92%) | Stage 4 | [[0:29:36–0:30:11](/transcripts/ai/AI_Lec01?t=1776)] [Slide 32] |
| Nominal GDP Sweet Spot | India Nominal GDP Growth Rate (2000–2026) | ≥ 11–13% (strong EPS/returns) vs. ~10% (muted/flat) | Top-down macro correlation with Nifty 50 EPS & returns | Stage 6 | [[0:42:21–0:43:20](/transcripts/ai/AI_Lec01?t=2541)] |
| Nifty P/E Value Entry | Nifty 50 P/E Threshold (1999–2026 backtest) | ≤ 20x (18–20x bucket) | 96% win rate; 16.6% 3Y / 16.3% 5Y median CAGR; -11% worst CAGR | Stage 7 | [[0:44:58](/transcripts/ai/AI_Lec01?t=2698), [0:51:40](/transcripts/ai/AI_Lec01?t=3100)] |
| Nifty P/E Rich Entry | Nifty 50 P/E Threshold (1999–2026 backtest) | 25x | -36% worst CAGR near-term, but 100% win rate over 7 years | Stage 7 | [[0:44:58–0:45:45](/transcripts/ai/AI_Lec01?t=2698)] |
| FII Outflow & DII Decoupling | FY26 FII Selling / 4-Year Cumulative | ₹1,76,000 cr (FY26) / ₹4.25 lakh cr (4Y); INR ₹85 → ₹94.3 | Understanding Sensex resilience via domestic liquidity | Stage 7 | [[0:48:58–0:50:56](/transcripts/ai/AI_Lec01?t=2938)] |

---

## 7. GLOSSARY
- **Closed-Context Research:** Uploading specific documents (e.g., annual reports or brokerage PDFs into NotebookLM or Claude) so the AI answers strictly from provided sources, minimizing external hallucination [[0:12:45](/transcripts/ai/AI_Lec01?t=765), [0:16:37–0:17:11](/transcripts/ai/AI_Lec01?t=997)].
- **Contrarian ("Thesis Breaker") Prompt:** Step 3 of the deep-dive prompt framework where the LLM acts as a risk-focused analyst to list the top 5 data-backed reasons a stock could underperform [[0:36:50–0:37:38](/transcripts/ai/AI_Lec01?t=2210)] [Slide 36].
- **CRP Framework (Context, Role, Prompt):** Structured prompting method specifying uploaded documents/scope (**Context**), analyst persona (**Role**), and exact questions + output format (**Prompt**) [[0:32:02](/transcripts/ai/AI_Lec01?t=1922), [0:35:47–0:36:20](/transcripts/ai/AI_Lec01?t=2147)].
- **DII-Led Decoupling:** Market dynamic where domestic institutional investor (DII) inflows keep Indian indices (Sensex) positive despite record FII selling (₹4.25 lakh cr over 4 years) [[0:49:39–0:50:23](/transcripts/ai/AI_Lec01?t=2979)].
- **Forensic Prompt:** Step 2 of the deep-dive framework scanning for accounting policy changes, RPTs outpacing revenue, contingent liabilities, auditor qualifications, and CFO vs. PAT divergence [[0:36:50](/transcripts/ai/AI_Lec01?t=2210)] [Slide 36].
- **LLM (Large Language Model):** Statistical pattern-recognition engine trained on billions of text pages that predicts the next likely word rather than verifying truth [[0:00:49](/transcripts/ai/AI_Lec01?t=49), [0:04:53–0:05:54](/transcripts/ai/AI_Lec01?t=293)] [Slides 5–6].
- **Meta-Prompting:** Asking one LLM (e.g., ChatGPT) to write a detailed, structured quantitative/Python prompt to feed into another LLM (e.g., Claude) [[0:39:23–0:40:22](/transcripts/ai/AI_Lec01?t=2363)].
- **Open-Context Research:** Giving an LLM a broad query (e.g., in Gemini Deep Research or Perplexity) so it searches across external web articles, concalls, and DRHPs [[0:12:45](/transcripts/ai/AI_Lec01?t=765)].
- **Prediction Engine vs. Truth Engine:** Core mental model distinguishing how LLMs generate statistically plausible text/numbers without knowing whether those facts are true [[0:04:53–0:05:54](/transcripts/ai/AI_Lec01?t=293)] [Slides 5–6].
- **RPT (Related-Party Transaction):** Transactions with promoter-linked entities flagged when growing faster than revenue (e.g., 300% jump) [[0:09:10](/transcripts/ai/AI_Lec01?t=550), [0:36:50](/transcripts/ai/AI_Lec01?t=2210)].
- **Walk the Talk (StockScans):** Color-coded (*Met*, *Missed*, *In Progress*) guidance tracker covering 12–16 conference calls with direct source-page links [[0:07:13](/transcripts/ai/AI_Lec01?t=433), [0:23:23–0:25:37](/transcripts/ai/AI_Lec01?t=1403)] [Slide 30].

---

## 8. EXAMPLES INDEX

| **Company / Example** | **Sector** | **Concept Illustrated** | **Stage** | **Timestamp** |
| --- | --- | --- | --- | --- |
| Omnitech Engineering [?] | Engineering / IPO | 10-page DRHP forensic summary; Perplexity dashboard; Tijori live concall | Stage 1, 3, 4 | [[0:00:49](/transcripts/ai/AI_Lec01?t=49), [0:18:10](/transcripts/ai/AI_Lec01?t=1090), [0:26:18](/transcripts/ai/AI_Lec01?t=1578)] |
| Titan | Consumer / Jewellery | Personal judgment AI cannot replicate (holding at 40x earnings); briefly mentioned | Stage 1 | [Slide 4] |
| StockScans "Walk the Talk" | FinTech / Research Tool | Chinese LLM cost optimization (1/10th–1/20th, up to 1/100th) at 98–99% accuracy | Stage 2, 8 | [[0:07:13–0:09:10](/transcripts/ai/AI_Lec01?t=433), [0:54:44–0:55:20](/transcripts/ai/AI_Lec01?t=3284)] |
| Bajaj Finance, Tata Power [?], Pidilite [?] | NBFC / Power / Chemicals | Monday-morning watchlist alert (RBI rules, solar PPAs, 0.3% promoter sale) | Stage 2 | [[0:09:10–0:09:36](/transcripts/ai/AI_Lec01?t=550)] [Slide 13] |
| Gravita India | Recycling / Metals | Claude vs. ChatGPT Q3 FY26 concall retrieval; 3-step prompt on FY25 AR | Stage 3, 5 | [[0:16:09](/transcripts/ai/AI_Lec01?t=969), [0:36:20](/transcripts/ai/AI_Lec01?t=2180)] |
| Infotech [?] | IT / Engineering | Single-prompt interactive stock dashboard in Perplexity/Claude | Stage 3 | [[0:18:10](/transcripts/ai/AI_Lec01?t=1090)] |
| Indian Hospital Sector & Diagnostics | Healthcare | Gemini Deep Research sector mapping; NotebookLM multi-report consensus | Stage 4 | [[0:19:18](/transcripts/ai/AI_Lec01?t=1158), [0:22:36](/transcripts/ai/AI_Lec01?t=1356)] [Slides 24–25, 29] |
| GPIL (Godawari Power & Ispat) | Metals / Power | StockScans Guidance Tracker linking to ₹25,000 cr FY30 revenue target | Stage 4 | [[0:24:43–0:25:02](/transcripts/ai/AI_Lec01?t=1483)] |
| HVDC Sector (Siemens, Hitachi [?], Quality Power, KSH Intl, GE Vernova) | Power T&D | 40–50 page value-chain report generated via Claude + Gemini | Stage 4 | [[0:28:28–0:29:04](/transcripts/ai/AI_Lec01?t=1708)] |
| Gensol | Renewable / EV | 92% drawdown; avoiding 1 fraud via forensic prompts justifies AI ROI | Stage 4 | [[0:30:11](/transcripts/ai/AI_Lec01?t=1811)] [Slide 32] |
| Infosys | IT Services | Bad vs. good CRP prompt on Q3 FY26 guidance & deal TCV commentary | Stage 5 | [[0:32:02](/transcripts/ai/AI_Lec01?t=1922)] [Slide 34] |
| Divi's Laboratories | Pharma / CDMO | Goldman Sachs-style PDF report prompt with bull/base/bear scenarios | Stage 5 | [[0:32:40–0:33:15](/transcripts/ai/AI_Lec01?t=1960)] |
| Sai Life [?] | Pharma / CDMO | Export data molecule-to-geography mapping & scenario probability assignment | Stage 5 | [[0:35:47](/transcripts/ai/AI_Lec01?t=2147)] |
| India Nominal GDP vs. Nifty 50 EPS | Macro / Index | Perplexity interactive dashboard (2000–2026 correlation) | Stage 6 | [[0:37:38–0:43:20](/transcripts/ai/AI_Lec01?t=2258)] |
| Nifty 50 P/E Backtest (1999–2026) | Index Valuation | Claude backtest (P/E ≤ 20x vs. 25x) & standalone-to-consolidated EPS caveat | Stage 7 | [[0:43:20–0:46:47](/transcripts/ai/AI_Lec01?t=2600), [0:51:40](/transcripts/ai/AI_Lec01?t=3100)] |
| FII Outflows vs. USD/INR & Sensex | Macro / Flows | 20-year Claude dashboard (FY26 ₹1.76L cr selling, DII decoupling) | Stage 7 | [[0:47:14–0:51:40](/transcripts/ai/AI_Lec01?t=2834)] |

---

## 9. Q&A HIGHLIGHTS
*No dedicated Q&A segment was held during this Day 1 session; participant questions were deferred to the Day 2 (1:00–5:00 PM) workshop.*

---

## 10. CONCLUSION & NEXT STEPS
- **Closing Message:** Day 1 concluded at [[0:55:20](/transcripts/ai/AI_Lec01?t=3320)] as a 1-hour foundation on LLM principles, tool selection, prompting, and macro/backtesting dashboards, inviting attendees to Day 2 (1:00–5:00 PM) [[0:53:09–0:55:20](/transcripts/ai/AI_Lec01?t=3189)].
- **Resources & Day 2 Roadmap:**
  - **Library of Prompts:** Consolidated PDF and Google Drive release (8,200 [?] prompts referenced at [[0:34:02](/transcripts/ai/AI_Lec01?t=2042)]) covering screening, presentations, deep-dive reports, bull/base/bear scenarios, industry/forensic/DRHP/promoter research, and Monday-morning portfolio newsletters [[0:53:09–0:54:44](/transcripts/ai/AI_Lec01?t=3189)].
  - **Hallucination Avoidance Checklist & Live-Market Rule:** Detailed hallucination guardrails and running live-market backtests only after the 4:00 PM market close so tools do not pull prior-day data [[0:54:09–0:54:44](/transcripts/ai/AI_Lec01?t=3249)].
  - **International Screening:** Day 2 will demonstrate Stage 2 screening for international/US stocks [[0:03:02](/transcripts/ai/AI_Lec01?t=182), [0:54:44–0:55:20](/transcripts/ai/AI_Lec01?t=3284)].

---

## 11. SELF-TEST (8 Questions)
1. **Conceptual:** Why does the speaker call an LLM a "prediction engine, not a truth engine," and what practical habit does this require?
  - *Answer:* LLMs predict the statistically next likely word without verifying facts, so confident-sounding numbers (like an EBITDA margin) can be hallucinations and must always be verified against primary filings (Stage 1).
2. **Conceptual:** When should an investor choose closed-context tools (NotebookLM / uploaded PDFs in Claude) over open-context web research (Gemini Deep Research / Perplexity)?
  - *Answer:* Use closed-context when analyzing specific annual reports, DRHPs, or brokerage PDFs to minimize external hallucination; use open-context for broad sector overviews or live cited news (Stages 3–4).
3. **Applied (Tool Comparison):** In the speaker's test on Gravita's Q3 FY26 concall, how did ChatGPT and Claude compare?
  - *Answer:* ChatGPT failed to find the Q3 concall 8 out of 10 times and struggles with 30–40+ page PDFs, whereas Claude (200K context window) retrieved it reliably with far fewer hallucinations (Stage 3).
4. **Applied (Subscription ROI):** How does the speaker justify spending ~₹4,000/month on Claude Pro (₹2,000) + Perplexity Pro (~₹1,700)?
  - *Answer:* Saving 15–20 hours/month at ₹500/hr equals ₹7,500–₹10,000/month in time value, and avoiding just one fraud like Gensol (-92%) pays for the tools 100x over (Stage 4).
5. **Conceptual (Prompting):** What does the **CRP Framework** stand for, and what are the 3 sequential prompts for a 300-page annual report?
  - *Answer:*  **Context, Role, Prompt**; the 3-step deep dive runs **1. Overview Prompt**, **2. Forensic Prompt** (accounting changes, RPTs, contingent liabilities, CFO vs. PAT), and **3. Contrarian ("Thesis Breaker") Prompt** (Stage 5).
6. **Applied (Macro Dashboard):** In Perplexity's 2000–2026 India Macro Dashboard, how did Nifty 50 EPS and returns behave at ~15% (11–13%+) vs. ~10% nominal GDP growth?
  - *Answer:* At ~15% nominal GDP growth, EPS surged (up to 95%) and Nifty returned >24%; as nominal GDP slowed to ~10%, EPS dropped to 8% / negative and Nifty returns turned flat to -12.7% (Stage 6).
7. **Applied (Valuation Backtest):** What were the 3Y/5Y median CAGRs and win rates for Nifty 50 at P/E ≤ 20x vs. 25x in Claude's backtest, and what 2021 data caveat did Claude flag?
  - *Answer:* At P/E ≤ 20x: 16.6% (3Y) / 16.3% (5Y) median CAGR, 96% win rate, -11% worst CAGR; at 25x: -36% worst CAGR near-term but 100% 7Y win rate. Caveat: Nifty shifted from standalone to consolidated EPS in 2021 (Stage 7).
8. **Applied (Live Market Timing):** Why should investors avoid running live-market backtest prompts before 4:00 PM?
  - *Answer:* Market data is published after the 4:00 PM close; querying earlier causes tools to pull previous-day data (Stage 8).

---

## 12. GAPS & VERIFICATION LIST
- **Phonetic STT / Unverified Entity Names ([?]):**
  - Stage 1 & 3: Omnitech Engineering [? STT: "omni tech engineering"] [[0:00:49](/transcripts/ai/AI_Lec01?t=49), [0:18:10](/transcripts/ai/AI_Lec01?t=1090), [0:26:18](/transcripts/ai/AI_Lec01?t=1578)].
  - Stage 2: Tata Power [? STT: "startup our new solar"] and Pidilite [? STT: "bill light"] [[0:09:10–0:09:36](/transcripts/ai/AI_Lec01?t=550)] (company names confirmed from Slide 13).
  - Stage 3: Infotech [?] [[0:18:10](/transcripts/ai/AI_Lec01?t=1090)].
  - Stage 4: Hitachi [? STT: "Itachi"] [[0:29:04](/transcripts/ai/AI_Lec01?t=1744)].
  - Stage 5: auditor qualifications [? STT: "order qualifications"] [[0:36:50](/transcripts/ai/AI_Lec01?t=2210)]; Sai Life [? STT: "same life"] [[0:35:47](/transcripts/ai/AI_Lec01?t=2147)].
- **Numbers / Figures to Verify ([? verify]):**
  - Stage 8 [[0:34:02](/transcripts/ai/AI_Lec01?t=2042), [0:53:09](/transcripts/ai/AI_Lec01?t=3189)]: 8,200 [?] prompts in the Library of Prompts.
  - Stage 8 [[0:54:44](/transcripts/ai/AI_Lec01?t=3284)]: Token cost reduction stated as 1/20th–1/30th [? verify vs. 1/10th–1/20th and 1/100th stated in Stage 2 at 0:08:02–0:08:30].
- **Slides Not Reached in Recording:**
  - Slides 37–61 of Lec01_Day_1AI_for_the_Intelligent_Investor.pdf (covering Piotroski, DuPont, Company Research, and Forensic Fraud Cases) were not covered in the Day 1 recording.

---

## 13. COVERAGE CHECK
Full coverage confirmed across [[0:00:06–0:55:20](/transcripts/ai/AI_Lec01?t=6)] (Stages 1–8 cover the entire Day 1 transcript from first to last timestamp with no gaps).
