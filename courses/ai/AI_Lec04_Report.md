# AI-Lec04: Building Institutional-Grade Stock Research Dashboards with Claude (Step 1A: Skeleton & Lecture Map)

<!-- SOIC_AUDIO_BANNER_START -->
::: tip 🎧 Interactive Audio Transcript & Reader
Listen to this lecture in audio mode with synchronized text highlighting, keyword search & citations:  
👉 **[Open Interactive Transcript & Audio Player (47:54) →](/transcripts/ai/AI_Lec04)**
:::
<!-- SOIC_AUDIO_BANNER_END -->

## 1. LECTURE HEADER
- **Lecture ID:** AI-Lec04
- **Title:** Building Institutional-Grade Stock Research Dashboards with Claude (SOIC Labs: Become an AI-Powered Investor)
- **Duration:** [[00:00:06–00:47:54](/transcripts/ai/AI_Lec04?t=6)]
- **PPT used:** Lec04_Dashboard_complete_GuideExtraction_Generation.pdf (58-page companion guide covering Project A: Equity Research Extraction Pipeline, Project B: Equity Dashboard Generator, complete workflow example, and troubleshooting/FAQs)
- **Prerequisites referenced:** SOIC fundamental and technical ("techno-funda") analysis framework (guest speaker joined SOIC in November 2021) and earlier AI-Powered Investor sessions.

---

## 2. KEY LEARNINGS
- **Build Your Investing Framework Before Using AI:** Dr. Shashank (35-year anesthesiologist, recently retired) emphasizes that technicals alone are insufficient; combining SOIC fundamental and technical analysis into a personal framework must precede AI automation ([[00:01:10–00:03:50](/transcripts/ai/AI_Lec04?t=70)]).
- **Meta-Prompting via Reverse-Engineering:** Instead of copying static prompts, pass an existing HTML dashboard link to Claude to reverse-engineer an initial 7-tab prompt, then iteratively ask Claude to add forensic accounting, capital allocation, ownership intelligence, valuation deep dive, Porter's Five Forces, and supply chain tabs ([[00:03:50–00:07:25](/transcripts/ai/AI_Lec04?t=230)], [[00:15:18–00:16:04](/transcripts/ai/AI_Lec04?t=918)]).
- **Supply Grounded Primary Documents, Not Web Search:** Uploading Screener Excel exports, investor presentations, 5 years of annual reports, concall transcripts, credit rating reports, and peer data preserves validity compared to letting AI retrieve unverified internet sources ([[00:07:25–00:13:11](/transcripts/ai/AI_Lec04?t=445)]).
- **Merge Concalls Latest-to-Oldest:** Combine 6–8 quarterly concall PDFs into a single PDF (e.g., via iLovePDF) ordered latest-to-oldest so Claude grasps the most recent quarter first ([[00:13:11–00:14:36](/transcripts/ai/AI_Lec04?t=791)]).
- **Two-Project Architecture Solves Token Limits:** Claude's 5-hour usage window (~2 lakh / 200k tokens) can exhaust in 1 hour if dumping 100–200 page annual reports directly; splitting into **Project A (Extraction → structured .txt files)** and **Project B (14-tab HTML Dashboard Generation)** eliminates clutter and slashes token burn ([[00:16:49–00:24:27](/transcripts/ai/AI_Lec04?t=1009)]).
- **Strict Anti-Hallucination Extraction Rule:** Project A's instruction panel enforces *"Never summarize, never paraphrase, never infer"* across 5 source categories (Annual Reports, Concalls, Investor Presentations, Credit Ratings, Events & Announcements) ([[00:22:54–00:24:27](/transcripts/ai/AI_Lec04?t=1374)]).
- **Evolution from Plain Chat → Projects → Claude Skills:** Plain chat re-processes full history on every message; Projects store files and instructions; **Skills** (SKILL.md + references/ zipped and uploaded in Cowork) automate the entire local-folder extraction and 14-tab HTML generation via a one-line trigger ([[00:25:02–00:35:22](/transcripts/ai/AI_Lec04?t=1502)]).
- **Edge-Case Slot & Dashboard UX Polish:** Include an attachment slot in Project B for late-breaking analyst PDFs or post-quarter events without re-running Project A, and configure tabs to scroll to top on click with dark mode support ([[00:36:42–00:41:20](/transcripts/ai/AI_Lec04?t=2202)]).
- **Token-Saving Habits & Mandatory Settings Toggles:** Avoid unnecessary follow-up messages in long chats, monitor session/weekly usage meters, enable **Notify on completion**, **Generate Memory**, **Inline visualization**, and **Code execution & file creation**, and toggle each uploaded Skill **blue (ON)** under Customize → Skills ([[00:42:51–00:47:07](/transcripts/ai/AI_Lec04?t=2571)]).

---

## 3. LECTURE MAP

| **Stage #** | **Stage Title** | **Timestamp Range** | **Slides / Guide Ref** | **Core Concepts** | **Examples/Companies Used** | **TVGP Tag** |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Guest Introduction, Techno-Funda Journey & Framework First | [[00:00:06–00:03:50](/transcripts/ai/AI_Lec04?t=6)] | N/A | SOIC student spotlight; technicals vs. fundamentals; forming a personal techno-funda framework before AI | Dr. Shashank (Lilavati Hospital, Mumbai; joined SOIC Nov 2021) | — |
| 2 | Meta-Prompting & Reverse-Engineering an HTML Dashboard | [[00:03:50–00:07:25](/transcripts/ai/AI_Lec04?t=230)] | N/A | AI-assisted prompt creation; reverse-engineering an HTML dashboard link; iterative tab expansion (7 tabs → forensic, capital allocation, ownership, valuation) | Telegram member HTML dashboard; Claude | — |
| 3 | Document Sourcing, Annual Report Clutter & Merging Concalls | [[00:07:25–00:14:36](/transcripts/ai/AI_Lec04?t=445)] | Guide Section 1–2 | Document-to-tab mapping; 5 FY annual report extracts (Auditor's report, MD&A, RPT, contingent liabilities); local files vs. internet validity; merging 6–8 concalls newest-to-oldest | Screener Excel, iLovePDF (one love PDA [?]), FY25 extracts | — |
| 4 | Iterative Prompt Expansion (14 Tabs) & Token Window Constraints | [[00:14:36–00:19:13](/transcripts/ai/AI_Lec04?t=876)] | Guide Project B | Adding Industry, Porter's 5 Forces, Supply Chain, and charts; styling; 5-hour / 2-lakh token window limit; 12-page prompt hitting single-prompt ceiling | Claude 5-hour / 200k token limit | — |
| 5 | Two-Project Architecture: Project A (Extraction) vs. Project B (Generation) | [[00:19:13–00:29:39](/transcripts/ai/AI_Lec04?t=1153)] | Guide Project A & B | Splitting Extraction (Project A) and Dashboard Generation (Project B); folder naming; "Never summarize, never paraphrase, never infer"; Chat vs. Projects | Watchlist company (unnamed, disclaimer given) | — |
| 6 | Automating with Claude Skills (Cowork, Local Folders & Zip Upload) | [[00:29:39–00:42:51](/transcripts/ai/AI_Lec04?t=1779)] | Guide Sections 1–4 | Converting Projects into Skills (SKILL.md + references/); zip upload; local folder automation; 14-tab HTML output, scroll-to-top fix, dark mode, last-minute PDF/events slot | Extraction Skill & Equity Dashboard Generator Skill | — |
| 7 | Token Optimization, Settings Toggles, Skill Activation & Wrap-Up | [[00:42:51–00:47:54](/transcripts/ai/AI_Lec04?t=2571)] | N/A | Chat-history token burn; Usage limits UI; Capabilities toggles (Memory, Code Execution, Inline Viz); Customize → Skills blue toggle; "Institutional grade" keyword hack | Claude Cowork Settings & Customize UI | — |

---

## 4. CONCEPT FLOW
Stage 1: Personal Techno-Funda Framework (Pre-AI Foundation) ↓ Stage 2: Meta-Prompting (Reverse-Engineer HTML → Iterative Prompt Refinement) ↓ Stage 3: Primary Source Preparation (5-Year AR Extracts + Merged Concalls Latest-to-Oldest) ↓ Stage 4: Single-Prompt Limits (14 Tabs & 12-Page Prompt vs. 5-Hour / 2-Lakh Token Cap) ↓ Stage 5: Two-Project Architecture (Project A: Strict .txt Extraction → Project B: Dashboard Generation) ↓ Stage 6: Claude Skills Automation (Zip SKILL.md + Local Subfolders + 14-Tab Dark-Mode HTML + Edge-Case Slot) ↓ Stage 7: Operational Mastery (Usage Limits, Memory/Code Toggles, Blue Skill Switch & "Institutional Grade" Prompting)

---

## 5. DETAILED STAGE-BY-STAGE NOTES

# AI-Lec04: Building Institutional-Grade Stock Research Dashboards with Claude (Step 1B: Stages 1–4)

## AI-Lec04 – Stage 1: Guest Introduction, Techno-Funda Journey & Framework First  [[00:00:06–00:03:50](/transcripts/ai/AI_Lec04?t=6)]

### a) What this stage answers
Why must an investor build a personal techno-fundamental investing framework before attempting to automate equity research with AI?

### b) Detailed explanation
- **SOIC Labs student spotlight series [[00:00:06–00:01:10](/transcripts/ai/AI_Lec04?t=6)]:** The host introduces a new format where SOIC students demonstrate real-world AI use cases in equity research. The guest speaker, Dr. Shashank (a Mumbai-based anesthesiologist associated with Lilavati Hospital for 35 years who recently took voluntary early retirement to pursue full-time investing and research), built an interactive, institutional-grade HTML stock dashboard using Claude that consolidates Screener financials, concalls, and valuations in a single "Bloomberg-terminal-style" view—all after starting with Claude just one month earlier [[00:00:11–00:01:50](/transcripts/ai/AI_Lec04?t=11)].
- **From pure technicals to techno-fundamental investing [[00:01:50–00:03:17](/transcripts/ai/AI_Lec04?t=110)]:** Dr. Shashank began investing in 2010 relying solely on technical analysis, which proved insufficient for selecting quality businesses or understanding them deeply. After joining SOIC in November 2021 (its first year), he learned fundamental analysis and combined both disciplines into a "techno-funda" routine.
- **Framework before imitation [[00:03:17–00:03:50](/transcripts/ai/AI_Lec04?t=197)]:** You cannot simply imitate or copy others—there is a hard limit to borrowed conviction. Progress requires forming your own investing framework first; only then can AI amplify your workflow.

### c) Examples & case studies
- **Example:** Dr. Shashank's Investing Transition [[00:01:10–00:03:50](/transcripts/ai/AI_Lec04?t=70)]
  - **Context:** Demonstrating the prerequisite mindset before building AI research tools.
  - **Data/details:** 35 years as an anesthesiologist (Lilavati Hospital, Mumbai); started investing in 2010 (technicals only); joined SOIC in November 2021 (learned fundamentals); started using Claude 1 month prior to the session.
  - **Takeaway:** A personal techno-fundamental framework is the foundation; AI is the execution layer built on top of it.

### d) Formulas, metrics & thresholds
None stated in this stage.

### e) Visual aid
**Prerequisite Progression:** Technicals Only (2010) → Fundamental Analysis Foundation (SOIC, Nov 2021) → Personal Techno-Funda Framework → AI-Powered Research Automation (Claude)

### f) Speaker's cautions & common mistakes
- **Copying others without a personal framework:** Imitating another investor's stock picks or prompts without your own underlying framework hits a ceiling quickly [[00:02:41–00:03:50](/transcripts/ai/AI_Lec04?t=161)].

---

## AI-Lec04 – Stage 2: Meta-Prompting & Reverse-Engineering an HTML Dashboard  [[00:03:50–00:07:25](/transcripts/ai/AI_Lec04?t=230)]

### a) What this stage answers
How can a beginner build a sophisticated equity research prompt from scratch using meta-prompting and reverse-engineering instead of relying on static borrowed prompts?

### b) Detailed explanation
- **Moving beyond collecting static prompts [[00:03:50–00:04:31](/transcripts/ai/AI_Lec04?t=230)]:** Beginners often hoard prompts shared by others, but AI can write and refine prompts for you—if you clearly explain what you want, Claude iteratively generates stronger prompts.
- **Reverse-engineering a live HTML dashboard [[00:04:31–00:05:58](/transcripts/ai/AI_Lec04?t=271)]:** Inspired by an HTML stock dashboard posted by a member on the SOIC Telegram channel, Dr. Shashank pasted the HTML dashboard link into Claude and asked it to reverse-engineer the page and build a starter prompt.
  - Claude analyzed the page structure, identified **7 initial tabs**, and returned a structured starter prompt complete with **Role**, **Output Format**, **Design Specifications**, and tab-level instructions.
- **Iterative prompt expansion [[00:05:58–00:07:25](/transcripts/ai/AI_Lec04?t=358)]:** Rather than stopping at the starter prompt, Dr. Shashank asked Claude: *"Can you improve the prompt further?"* Claude suggested high-value additions—such as **Forensic Accounting**, **Capital Allocation**, **Ownership Intelligence**, **Valuation Deep Dive**, and **Events**—and produced a complete, copy-paste-ready updated prompt. Because Claude adapts its language to a beginner's level when asked, the entire prompt-engineering process becomes conversational.

### c) Examples & case studies
- **Example:** Reverse-Engineering a Telegram Member's HTML Dashboard [[00:04:31–00:07:25](/transcripts/ai/AI_Lec04?t=271)]
  - **Context:** Starting from zero coding or prompt-engineering experience.
  - **Data/details:** Passed HTML link → Claude extracted 7-tab architecture → iterative improvement added Forensic Accounting, Capital Allocation, Ownership Intelligence, Valuation Deep Dive, and Events.
  - **Takeaway:** Use AI as a prompt architect (meta-prompting) so you understand every capability inside your prompt rather than blindly pasting someone else's template.

### d) Formulas, metrics & thresholds
None stated in this stage.

### e) Visual aid
**Meta-Prompting Loop:** Paste Reference HTML Link → Reverse-Engineer 7-Tab Starter Prompt (Role + Format + Design) → Ask AI to Suggest Improvements → Merge Additions (Forensics, Cap. Alloc., Ownership, Valuation) → Copy-Paste Master Prompt

### f) Speaker's cautions & common mistakes
- **Passive prompt copying:** Relying only on someone else's static prompt leaves you unaware of how to customize or troubleshoot it [[00:03:50–00:04:31](/transcripts/ai/AI_Lec04?t=230)], [[00:06:40–00:07:25](/transcripts/ai/AI_Lec04?t=400)].

---

## AI-Lec04 – Stage 3: Document Sourcing, Annual Report Clutter & Merging Concalls  [[00:07:25–00:14:36](/transcripts/ai/AI_Lec04?t=445)]

### a) What this stage answers
Which primary company documents should you feed into Claude, why must you extract annual reports instead of dumping raw PDFs, and how should quarterly concalls be prepared?

### b) Detailed explanation
- **Document-to-tab mapping [[00:07:25–00:08:13](/transcripts/ai/AI_Lec04?t=445)]:** After finalizing the prompt, Dr. Shashank asked Claude which documents were required (minimum, maximum, and ideal counts). Claude generated a mapping table showing exactly which tab consumes which document.
- **Solving annual report clutter [[00:08:13–00:11:44](/transcripts/ai/AI_Lec04?t=493)]:** Full annual reports are 100–200+ pages packed with photos, boilerplate, and decorative sections that clutter Claude's context and cause processing errors.
  - Claude recommended extracting only the core forensic and analytical sections for **5 financial years** (e.g., up to FY25) and saving them as clean .txt files:
    1. **MD&A (Management Discussion & Analysis)**
    2. **Auditor's Report** (opinion, qualifications, KAMs, emphasis of matter)
    3. **Related Party Transactions (RPT)**
    4. **Contingent Liabilities & Commitments**
  - Proper file labeling (e.g., [TICKER]_AR_Extracts.txt) is critical so Claude knows exactly where to pull data. Although he briefly considered NotebookLM, keeping extraction inside Claude ensured consistent formatting for the downstream dashboard.
- **Grounded local files vs. internet retrieval [[00:11:44–00:13:11](/transcripts/ai/AI_Lec04?t=704)]:** Alongside the 5-year annual report extracts, Dr. Shashank attached a **Screener.in Excel export** ([TICKER]_MasterData.xlsx with 5 tabs: Financials, Peers, Shareholding, Company, Ratios), investor presentations, credit rating reports, peer company data, and company descriptions.
  - **Rule:** Never let Claude fetch data from the open internet when primary filings are available—otherwise report validity drops because you cannot verify which third-party source it relied on.
- **Merging concalls latest-to-oldest [[00:13:11–00:14:36](/transcripts/ai/AI_Lec04?t=791)]:** Handling 6–8 separate quarterly concall PDFs caused attachment clutter. Using **iLovePDF** (one love PDA [?] in STT), he merged all concalls into a single PDF ordered **latest-to-oldest** so Claude reads the most recent quarter's commentary and guidance first before looking backward.

### c) Examples & case studies
- **Example:** 5-Year Annual Report Extraction & Screener Bundle [[00:09:37–00:14:36](/transcripts/ai/AI_Lec04?t=577)] [Companion Guide Section 1–2]
  - **Context:** Preparing clean inputs for a watchlist stock.
  - **Data/details:** 5 years of AR extracts saved as .txt (MD&A, Auditor's Report, RPT, Contingent Liabilities, Commitments); Screener Excel export (Financials, Peers, Shareholding, Company, Ratios); 6–8 concalls merged latest-to-oldest via iLovePDF.
  - **Takeaway:** Clean, pre-extracted .txt files and merged latest-first concalls prevent context clutter and protect analytical accuracy.

### d) Formulas, metrics & thresholds

| **Item / Input** | **Specification / Rule** | **Purpose** | **Timestamp** |
| --- | --- | --- | --- |
| Annual Report Extracts | 5 financial years saved as .txt (MD&A, Auditor, RPT, Contingent Liabilities, Commitments) | Eliminates 100–200 page PDF clutter | [[00:09:37–00:11:44](/transcripts/ai/AI_Lec04?t=577)] |
| Concall Merging | Merge 6–8 quarterly PDFs latest-to-oldest (e.g., iLovePDF) | Ensures AI grasps latest quarter first | [[00:13:11–00:14:36](/transcripts/ai/AI_Lec04?t=791)] |
| Screener MasterData | Excel export with 5 tabs (Financials, Peers, Shareholding, Company, Ratios) | Anchors quantitative tables offline | [[00:11:44–00:12:26](/transcripts/ai/AI_Lec04?t=704)] |

### e) Visual aid
**Input Preparation Pipeline:** Download Raw PDFs + Screener Excel → Extract 5-Yr AR Core Sections to .txt → Merge 6–8 Concalls (Latest → Oldest) → Attach Grounded Bundle (No Open-Web Guessing)

### f) Speaker's cautions & common mistakes
- **Dumping 100–200 page raw annual reports:** Photos and boilerplate waste context and degrade extraction quality [[00:10:57–00:11:44](/transcripts/ai/AI_Lec04?t=657)].
- **Relying on AI web search:** Letting Claude pull unverified internet figures lowers report validity compared to primary filings [[00:12:26–00:13:11](/transcripts/ai/AI_Lec04?t=746)].

---

## AI-Lec04 – Stage 4: Iterative Prompt Expansion (14 Tabs) & Token Window Constraints  [[00:14:36–00:19:13](/transcripts/ai/AI_Lec04?t=876)]

### a) What this stage answers
What happens when you expand a single dashboard prompt to 14–15 institutional tabs, and why does Claude's token window force a split architecture?

### b) Detailed explanation
- **Expanding to 14 institutional tabs & styling [[00:14:36–00:16:49](/transcripts/ai/AI_Lec04?t=876)]:** After his first dashboard attempt, Dr. Shashank iteratively asked Claude to add **Industry**, **Porter's Five Forces**, and **Supply Chain** tabs, plus embedded charts (Chart.js) and refined CSS styling. Packing maximum high-signal detail into a single offline HTML file meant an investor could review the entire company in one click.
  - *(Companion Guide Project B note: The finalized Master Prompt v4.0 supports 15 tabs—or 14 tabs when optional forward Estimates.txt is omitted—covering Exec Summary, Overview, Business, Industry, Financials, Growth, [Estimates], Forensics, Valuation, Thesis, Risks, Concall, Cap. Alloc., Ownership, and Events.)*
- **Hitting Claude's 5-hour / 2-lakh token ceiling [[00:16:49–00:19:13](/transcripts/ai/AI_Lec04?t=1009)]:**
  - Building the first HTML dashboard took **2 days** because Claude enforces a **5-hour rolling usage window (~2 lakh / 200,000 tokens)**.
  - Sending follow-up messages inside a long chat forces Claude to re-read the entire conversation history every turn, burning through the 5-hour quota in as little as **1 hour**.
  - As the prompt grew into a **12-page detailed specification** (with granular instructions and chart specs per tab) plus all attached raw documents, Claude warned that building the entire extraction + 14-tab HTML dashboard inside a single prompt/session was hitting its limit—leading directly to the two-project split in Stage 5.

### c) Examples & case studies
- **Example:** 12-Page Master Prompt & 2-Day First Build [[00:16:04–00:19:13](/transcripts/ai/AI_Lec04?t=964)]
  - **Context:** Scaling from a 7-tab starter prompt to a 14-tab institutional dashboard.
  - **Data/details:** 5-hour limit window (~2 lakh tokens); exhausted in ~1 hour during heavy raw-PDF chats; 12-page prompt covering all tabs and charts.
  - **Takeaway:** Single-prompt extraction + HTML generation hits token ceilings; separating extraction from generation is essential.

### d) Formulas, metrics & thresholds

| **Constraint / Parameter** | **Value / Threshold** | **Impact** | **Timestamp** |
| --- | --- | --- | --- |
| Claude Usage Window | 5 hours (~2 lakh / 200k tokens) | Can exhaust in 1 hour if dumping raw PDFs & long chat history | [[00:16:49–00:17:38](/transcripts/ai/AI_Lec04?t=1009)] |
| Dashboard Scope | 14 tabs (15 if forward Estimates file attached) | Single-click offline HTML research terminal | [[00:15:18–00:16:49](/transcripts/ai/AI_Lec04?t=918)], [[00:36:42](/transcripts/ai/AI_Lec04?t=2202)] |
| Master Prompt Size | ~12 pages of tab-by-tab instructions | Too heavy to combine with raw PDF extraction in one prompt | [[00:18:23–00:19:13](/transcripts/ai/AI_Lec04?t=1103)] |

### e) Visual aid
None required.

### f) Speaker's cautions & common mistakes
- **Sending frequent follow-up messages in a loaded chat:** Every reply re-processes the full conversation and attachments, rapidly exhausting the 5-hour / 2-lakh token cap [[00:16:49–00:17:38](/transcripts/ai/AI_Lec04?t=1009)].

Batch complete: 1-4.

---

# AI-Lec04: Building Institutional-Grade Stock Research Dashboards with Claude (Step 1B: Stages 5–7)
---

## AI-Lec04 – Stage 5: Two-Project Architecture: Project A (Extraction) vs. Project B (Generation)  [[00:19:13–00:29:39](/transcripts/ai/AI_Lec04?t=1153)]

### a) What this stage answers
Why and how should an investor split a single monolithic research prompt into a two-project architecture (**Project A: Extraction** and **Project B: Dashboard Generation**) to overcome Claude's token limits?

### b) Detailed explanation
When the speaker attempted to run his 12-page, 14-tab HTML dashboard prompt alongside raw 100–200 page annual reports in a single chat, Claude advised that building the entire HTML project in one prompt was too heavy and suggested bifurcating the workflow into **two separate projects** [[00:19:13](/transcripts/ai/AI_Lec04?t=1153)].

- **Why the Two-Project Split Works (Token Optimization Hack):**
  - Claude enforces a **5-hour rolling token window** (~2 lakh / 200,000 tokens); feeding raw PDFs directly into the dashboard prompt can exhaust that 5-hour quota within just **1 hour**, forcing a 4-hour wait for the next window [[00:16:49](/transcripts/ai/AI_Lec04?t=1009), [00:20:38](/transcripts/ai/AI_Lec04?t=1238), [00:22:07](/transcripts/ai/AI_Lec04?t=1327)].
  - By separating **Extraction (Project A)** from **Generation (Project B)**, Project A converts bulky PDFs (Annual Reports, Concalls, Investor Presentations, Credit Ratings, Events) into clean, structured .txt extract files once [[00:22:07](/transcripts/ai/AI_Lec04?t=1327), [00:22:54](/transcripts/ai/AI_Lec04?t=1374)]. Project B then ingests only those compact .txt files (plus MasterData.xlsx) to generate the HTML dashboard—slashing token burn and eliminating PDF clutter [[00:22:07](/transcripts/ai/AI_Lec04?t=1327), [00:28:48](/transcripts/ai/AI_Lec04?t=1728)].
  - Although the speaker initially considered using NotebookLM for extraction, he stayed entirely within Claude so the same model's extraction format would align seamlessly with its dashboard generator [[00:19:58](/transcripts/ai/AI_Lec04?t=1198)].
- **Project A (Extraction) Setup & Strict Anti-Hallucination Rule [[00:22:54–00:24:27](/transcripts/ai/AI_Lec04?t=1374)] [Guide pp. 2, 19]:**
  - Configure Project A with a dedicated **project name**, **description**, **full extraction prompt**, and **instruction panel**.
  - **Core Instruction Panel Rule:**  *"Never summarize, never paraphrase, never infer"* [[00:22:54](/transcripts/ai/AI_Lec04?t=1374)].
  - Claude defined a standardized folder and .txt naming convention across 5 source categories:
    1. Annual_Reports/ → [TICKER]_AR_Extracts.txt
    2. Concalls/ → [TICKER]_Concall.txt
    3. Investor_Presentations/ → [TICKER]_InvestorPres.txt
    4. Credit_Rating_Reports/ → [TICKER]_RatingReports.txt
    5. Events_Announcements/ → [TICKER]_Events.txt
- **Evolution: Plain Chat vs. Claude Projects [[00:25:02–00:29:39](/transcripts/ai/AI_Lec04?t=1502)]:**
  - **Plain Chat:** Anyone can paste prompts into plain chat, and the speaker built his very first dashboard there, but plain chat re-processes the entire conversation history on every message, burning tokens rapidly [[00:25:02](/transcripts/ai/AI_Lec04?t=1502), [00:26:37](/transcripts/ai/AI_Lec04?t=1597)].
  - **Claude Projects:** Guided by SOIC Telegram community experts (who suggested using Projects and .md files), the speaker moved to two Projects [[00:26:37](/transcripts/ai/AI_Lec04?t=1597), [00:27:22](/transcripts/ai/AI_Lec04?t=1642)]. In Projects, you upload files once into the project files section and store instructions once—saving tokens [[00:25:45](/transcripts/ai/AI_Lec04?t=1545), [00:28:48](/transcripts/ai/AI_Lec04?t=1728)].
  - **Friction in Projects:** Project B (Dashboard Generation) became effortless because all .txt files were uploaded together, but Project A still required manual swapping—uploading Annual Reports, extracting, removing them, then uploading Credit Ratings, Investor Presentations, and Concalls one category at a time while editing/pasting category-specific instructions [[00:27:22–00:28:48](/transcripts/ai/AI_Lec04?t=1642)].

### c) Examples & case studies
- **Example:** Watchlist Company Dashboard (Unnamed)  [[00:24:27–00:25:02](/transcripts/ai/AI_Lec04?t=1467)]

  - **Context:** First full dashboard generated using Project A extracts.
  - **Data/details:** Speaker explicitly issued a disclaimer that the company shown from his personal watchlist is neither a buy/sell recommendation nor investment advice.
  - **Walkthrough:** Extracted all 5 document categories via Project A, fed the .txt outputs into the generator prompt, and produced an interactive HTML research dashboard.
  - **Takeaway:** Separating extraction from generation makes multi-document institutional dashboards repeatable on any watchlist stock.

- **Example:** KEC International Limited (KEC) — Reference Workflow in Companion Guide  [[00:22:54](/transcripts/ai/AI_Lec04?t=1374), [00:35:22](/transcripts/ai/AI_Lec04?t=2122)] [Guide pp. 2, 52]

  - **Context:** End-to-end 2-project folder and file structure documented in the companion PDF guide (Lec04_Dashboard_complete_GuideExtraction_Generation.pdf).
  - **Data/details:** Root folder /Research/KEC_International/ containing KEC_MasterData.xlsx plus 29 PDFs across 5 subfolders (8 Annual Reports, 4 Concalls, 3 Investor Presentations, 2 Credit Rating Reports, 12 Events/Announcements) → Project A (~20 min, ~15 min extraction) produces 5 .txt files (KEC_AR_Extracts.txt, KEC_Concall.txt, KEC_InvestorPres.txt, KEC_RatingReports.txt, KEC_Events.txt) → Project B (~15 min) builds KEC_Dashboard.html.
  - **Walkthrough:** Demonstrates the exact two-phase handoff from raw PDFs to structured .txt extracts to the final offline HTML dashboard.
  - **Takeaway:** A strict folder and file-naming convention keeps multi-year, multi-source equity research organized and reproducible.

### d) Formulas, metrics & thresholds (if any)

| **Metric/Formula/Screen Filter** | **Definition or Expression** | **Speaker's benchmark/threshold** | **Interpretation** | **Timestamp** |
| --- | --- | --- | --- | --- |
| Claude Token Window | Rolling session limit | 5-hour window (~2 lakh / 200k tokens) | Dumping raw PDFs in one chat exhausts the 5-hour quota in ~1 hour | [[00:16:49](/transcripts/ai/AI_Lec04?t=1009), [00:20:38](/transcripts/ai/AI_Lec04?t=1238), [00:22:07](/transcripts/ai/AI_Lec04?t=1327)] |
| Project A Anti-Hallucination Rule | Extraction instruction constraint | "Never summarize, never paraphrase, never infer" | Preserves verbatim numbers, auditor flags, and management language | [[00:22:54](/transcripts/ai/AI_Lec04?t=1374)] |

### e) Visual aid
```
Phase 1: Raw PDFs (Annual Reports, Concalls, Presentations, Credit Ratings, Events)
   ↓
Project A (Extraction Project: "Never summarize, never paraphrase, never infer")
   ↓
Structured .txt Extracts ([TICKER]_AR_Extracts.txt, _Concall.txt, _InvestorPres.txt, _RatingReports.txt, _Events.txt)
   + [TICKER]_MasterData.xlsx (Screener.in export)
   ↓
Project B (Dashboard Generation Project) → Self-Contained HTML Dashboard
```

### f) Speaker's cautions & common mistakes
- **Never mix raw 100–200 page PDFs directly into the dashboard generation chat**—it clutters the context and burns through the 5-hour token limit in ~1 hour [[00:16:49](/transcripts/ai/AI_Lec04?t=1009), [00:22:07](/transcripts/ai/AI_Lec04?t=1327)].
- **Never allow Project A to summarize, paraphrase, or infer** during extraction, or downstream valuation and forensic tabs lose factual precision [[00:22:54](/transcripts/ai/AI_Lec04?t=1374)].
- Using plain chat instead of Projects forces re-uploading files and re-processing full chat history on every turn [[00:25:02](/transcripts/ai/AI_Lec04?t=1502), [00:25:45](/transcripts/ai/AI_Lec04?t=1545)].

---

## AI-Lec04 – Stage 6: Automating with Claude Skills (Cowork, Local Folders & Zip Upload)  [[00:29:39–00:42:51](/transcripts/ai/AI_Lec04?t=1779)]

### a) What this stage answers
How do Claude **Skills** inside **Cowork** eliminate manual file swapping in Projects and automate local-folder extraction and 14-tab (or 15-tab) HTML dashboard generation with a one-line trigger?

### b) Detailed explanation
After learning from SOIC Telegram community members that Projects could be upgraded further into **Skills**, the speaker asked Claude to convert his Project A (Extraction) and Project B (Dashboard Generator) workflows into two reusable **Claude Skills** [[00:29:39](/transcripts/ai/AI_Lec04?t=1779), [00:30:29](/transcripts/ai/AI_Lec04?t=1829)].

- **What a Skill Solves (Full Local-Folder Automation):**
  - Instead of manually uploading/removing PDFs category-by-category in Projects, a Skill bundles the workflow (SKILL.md) plus a references/ folder (containing the Annual Report prompt, Concall prompt, Investor Presentation prompt, Credit Rating prompt, and Events prompt) into a **.zip file** uploaded under **Cowork → Customize → Skills** [[00:30:29](/transcripts/ai/AI_Lec04?t=1829), [00:33:02](/transcripts/ai/AI_Lec04?t=1982), [00:33:41](/transcripts/ai/AI_Lec04?t=2021)].
  - Point Claude Cowork to a **local company folder** on the user's computer containing the 5 standardized subfolders (Annual_Reports/, Concalls/, Investor_Presentations/, Credit_Rating_Reports/, Events_Announcements/) [[00:31:47](/transcripts/ai/AI_Lec04?t=1907), [00:39:50](/transcripts/ai/AI_Lec04?t=2390)].
  - **Working locally is faster:** When Claude accesses local folders directly, it scans all subfolders, checks which files are present or missing, asks for confirmation (*"I found these files in this folder and it is complete. Now can I proceed?"*), runs all 5 extractions sequentially, and writes each .txt output directly into its respective subfolder automatically [[00:31:47](/transcripts/ai/AI_Lec04?t=1907), [00:32:17](/transcripts/ai/AI_Lec04?t=1937), [00:34:30](/transcripts/ai/AI_Lec04?t=2070)].
- **One-Line Trigger for Dashboard Generation:**
  - Once Extraction finishes, the user invokes the **Equity Dashboard Generator Skill** with a single line—e.g., *"Now create a dashboard for this particular folder"* [[00:34:30](/transcripts/ai/AI_Lec04?t=2070)].
  - In the speaker's workflow, extraction takes ~20 minutes live [[00:38:19](/transcripts/ai/AI_Lec04?t=2299)], while the Generator Skill outputs a self-contained offline [TICKER]_Dashboard.html file with **14 tabs** (or **15 tabs** when an optional [TICKER]_Estimates.txt file is included for Tab 6: Estimates) [[00:36:42](/transcripts/ai/AI_Lec04?t=2202)] [Guide p. 50]:
    - Tab 0: Exec Summary | Tab 1: Overview | Tab 2: Business | Tab 3: Industry | Tab 4: Financials | Tab 5: Growth | Tab 6: Estimates *(optional)* | Tab 7: Forensics | Tab 8: Valuation | Tab 9: Thesis | Tab 10: Risks | Tab 11: Concall | Tab 12: Cap. Alloc. | Tab 13: Ownership | Tab 14: Events.
- **UX Polish & Edge-Case Handling [[00:36:42–00:40:33](/transcripts/ai/AI_Lec04?t=2202)]:**
  - **Scroll-to-Top Fix:** Early versions opened new tabs scrolled to the bottom of the page; the speaker refined the prompt so every tab click resets scroll position to the top [[00:37:34](/transcripts/ai/AI_Lec04?t=2254)].
  - **Dark Mode:** Looks cleaner and improves readability [[00:37:34](/transcripts/ai/AI_Lec04?t=2254)].
  - **Last-Minute Edge-Case Attachment Slot:** The speaker built an explicit attachment hook into Project B so late-breaking analyst PDFs or post-quarter corporate announcements/events can be attached directly during dashboard generation without re-running Project A [[00:39:50](/transcripts/ai/AI_Lec04?t=2390), [00:40:33](/transcripts/ai/AI_Lec04?t=2433)].
- **Beginner Onboarding:** The speaker compiled the entire copy-pasteable two-project workflow and prompts into the 58-page companion PDF guide (Lec04_Dashboard_complete_GuideExtraction_Generation.pdf) so beginners can replicate his 1-month learning curve step by step [[00:35:22](/transcripts/ai/AI_Lec04?t=2122), [00:40:33](/transcripts/ai/AI_Lec04?t=2433), [00:41:20](/transcripts/ai/AI_Lec04?t=2480)].

### c) Examples & case studies
- **Example:** Extraction Skill + Equity Dashboard Generator Skill (2-Skill Pipeline)  [[00:33:02–00:38:19](/transcripts/ai/AI_Lec04?t=1982)] [Guide pp. 38, 50]
  - **Context:** End-to-end automated equity research pipeline inside Claude Cowork.
  - **Data/details:** Zip package containing SKILL.md + references/ (category-specific prompts); operates on local company folders; outputs 5 .txt files and a 14-tab (or 15-tab with Estimates.txt) self-contained dark-mode HTML dashboard.
  - **Walkthrough:** Upload zipped skills → Point Cowork to local company folder → Trigger Extraction Skill → Verify file completeness check → Trigger Equity Dashboard Generator Skill with a one-line prompt (plus any last-minute analyst PDF/event) → Open [TICKER]_Dashboard.html offline in browser.
  - **Takeaway:** Converting Projects into zipped Skills inside Cowork turns a manual multi-step upload routine into a one-line local automation.

### d) Formulas, metrics & thresholds (if any)

| **Metric/Formula/Screen Filter** | **Definition or Expression** | **Speaker's benchmark/threshold** | **Interpretation** | **Timestamp** |
| --- | --- | --- | --- | --- |
| Skill Package Structure | SKILL.md + references/ compressed into .zip | Uploaded via Cowork → Customize → Skills | Enables one-line invocation of multi-step extraction and dashboard workflows | [[00:33:41](/transcripts/ai/AI_Lec04?t=2021)] |
| Dashboard Tab Count | Self-contained HTML tabs | 14 tabs (15 tabs if [TICKER]_Estimates.txt provided) | Packs institutional research from Exec Summary to Live Events in one offline file | [[00:36:42](/transcripts/ai/AI_Lec04?t=2202)] [Guide p. 50] |
| Live Extraction Time | End-to-end local folder extraction | ~20 minutes (depends on PDF volume) | Runs autonomously once local subfolders are verified | [[00:38:19](/transcripts/ai/AI_Lec04?t=2299)] |

### e) Visual aid
```
Local Company Folder (5 PDF Subfolders + [TICKER]_MasterData.xlsx)
   ↓  (One-line trigger → Extraction Skill [.zip: SKILL.md + references/])
Claude Cowork verifies files → Extracts 5 structured .txt files back into local subfolders
   ↓  (One-line trigger → Equity Dashboard Generator Skill + optional last-minute PDF/Events)
Self-Contained [TICKER]_Dashboard.html (14–15 Tabs, Dark Mode, Scroll-to-Top, Offline)
```

### f) Speaker's cautions & common mistakes
- **Forgetting the .zip packaging:** A Claude-created Skill is not active automatically—you must compress SKILL.md and references/ into a .zip folder and upload it in Cowork [[00:33:02](/transcripts/ai/AI_Lec04?t=1982), [00:33:41](/transcripts/ai/AI_Lec04?t=2021)].
- **Missing subfolder discipline:** Local subfolders must be clearly named (Annual_Reports, Concalls, Investor_Presentations, Credit_Rating_Reports, Events_Announcements) so the Skill locates inputs and saves .txt outputs cleanly [[00:31:47](/transcripts/ai/AI_Lec04?t=1907), [00:39:50](/transcripts/ai/AI_Lec04?t=2390)] [Guide p. 2].
- **Scroll-to-top UX bug:** Explicitly instruct the dashboard prompt to scroll to the top when switching tabs [[00:37:34](/transcripts/ai/AI_Lec04?t=2254)].

---

## AI-Lec04 – Stage 7: Token Optimization, Settings Toggles, Skill Activation & Wrap-Up  [[00:42:51–00:47:54](/transcripts/ai/AI_Lec04?t=2571)]

### a) What this stage answers
Which Claude settings, usage-monitoring habits, skill activation switches, and prompt keywords are required to run the Skill pipeline reliably without burning tokens or failing silently?

### b) Detailed explanation
In the final stage, the speaker shares practical operational "hacks" from his 1-month learning curve to prevent silent failures and wasted tokens [[00:42:51–00:47:07](/transcripts/ai/AI_Lec04?t=2571)]:

1. **Token-Saving Conversation Habits [[00:42:51](/transcripts/ai/AI_Lec04?t=2571)]:**
  - Every follow-up message in a long chat forces Claude to re-read the entire prior chat history, multiplying token consumption. Avoid unnecessary back-and-forth messages once a task is running [[00:16:49](/transcripts/ai/AI_Lec04?t=1009), [00:42:51](/transcripts/ai/AI_Lec04?t=2571)].
2. **Essential Claude Settings & Capabilities Toggles [[00:44:06–00:44:54](/transcripts/ai/AI_Lec04?t=2646)]:**
  - **Notify on completion:** Turn ON so Claude alerts you when a ~20-minute extraction or dashboard build finishes [[00:44:06](/transcripts/ai/AI_Lec04?t=2646)].
  - **Usage Meters:** Monitor both **Current Session** (5-hour window) and **Weekly Limit** usage bars in Settings [[00:44:06](/transcripts/ai/AI_Lec04?t=2646)].
  - **Generate Memory:** Keep ON so Claude remembers your document, spreadsheet, and presentation workflow preferences across sessions [[00:44:06](/transcripts/ai/AI_Lec04?t=2646), [00:44:54](/transcripts/ai/AI_Lec04?t=2694)].
  - **Inline visualization:** Keep ON [[00:44:06](/transcripts/ai/AI_Lec04?t=2646)].
  - **Code execution and file creation:**  **Must be ON** whenever using Skills so Claude can read local folders, write .txt extracts, and generate the .html dashboard [[00:44:06](/transcripts/ai/AI_Lec04?t=2646)].
3. **Mandatory Blue Skill Activation Toggle [[00:45:34–00:46:21](/transcripts/ai/AI_Lec04?t=2734)]:**
  - In **Cowork → Customize → Skills**, each uploaded Skill (e.g., Extraction and Dashboard Generator) has an individual on/off switch on the right that turns **blue** when enabled [[00:45:34](/transcripts/ai/AI_Lec04?t=2734), [00:46:21](/transcripts/ai/AI_Lec04?t=2781)].
  - If a Skill is accidentally left toggled OFF (not blue), Claude will not invoke it and the workflow will fail to proceed [[00:45:34](/transcripts/ai/AI_Lec04?t=2734), [00:46:21](/transcripts/ai/AI_Lec04?t=2781)].
4. **The "Institutional Grade" Prompting Hack & Closing Message [[00:46:21–00:47:54](/transcripts/ai/AI_Lec04?t=2781)]:**
  - When asking Claude to build or upgrade a prompt, using the exact phrase **"institutional grade"** signals Claude to produce the highest depth and rigor rather than a generic summary [[00:47:07](/transcripts/ai/AI_Lec04?t=2827)].
  - **Host Wrap-Up (Amit):** Don't just copy someone else's prompt—build your own from scratch using reverse-engineering and meta-prompting so you understand what the prompt is capable of and can adapt it as new AI models emerge [[00:46:21–00:47:54](/transcripts/ai/AI_Lec04?t=2781)].

### c) Examples & case studies
- **Example:** Claude Cowork Settings & Customize → Skills UI Walkthrough  [[00:44:06–00:46:21](/transcripts/ai/AI_Lec04?t=2646)]
  - **Context:** Live screen-share demonstration of mandatory toggles before running the 2-Skill pipeline.
  - **Data/details:** Usage meters (Current Session + Weekly Limit); Capabilities toggles (*Notify on completion*, *Generate Memory*, *Inline visualization*, *Code execution & file creation*); Customize → Skills blue switches for both Extraction and Dashboard Generator.
  - **Walkthrough:** Opened Settings → Verified usage and Capabilities toggles → Navigated to Cowork → Customize → Skills → Confirmed both Skills were toggled blue (ON).
  - **Takeaway:** Even a perfectly zipped Skill will not run unless *Code execution & file creation* and the individual Skill's blue toggle are enabled.

### d) Formulas, metrics & thresholds (if any)

| **Metric/Formula/Screen Filter** | **Definition or Expression** | **Speaker's benchmark/threshold** | **Interpretation** | **Timestamp** |
| --- | --- | --- | --- | --- |
| Mandatory Capabilities Toggles | Settings → Capabilities | *Notify on completion*, *Generate Memory*, *Inline visualization*, *Code execution & file creation* = ON | Required for autonomous local file extraction, HTML generation, and completion alerts | [[00:44:06](/transcripts/ai/AI_Lec04?t=2646)] |
| Skill Activation Switch | Cowork → Customize → Skills | Individual Skill toggle = **Blue (ON)** | Claude cannot execute an uploaded Skill if its toggle is left OFF | [[00:45:34](/transcripts/ai/AI_Lec04?t=2734), [00:46:21](/transcripts/ai/AI_Lec04?t=2781)] |
| Quality-Depth Keyword | Prompting modifier | "institutional grade" | Triggers Claude to generate fund-manager-level depth and rigor | [[00:47:07](/transcripts/ai/AI_Lec04?t=2827)] |

### e) Visual aid
```
Pre-Flight Checklist Before Running Skills in Claude Cowork:
[1] Settings → Usage: Check Current Session (5-hr) & Weekly Limit
[2] Settings → Capabilities: Enable "Notify on completion", "Generate Memory", "Inline visualization", "Code execution & file creation"
[3] Cowork → Customize → Skills: Confirm both Extraction & Dashboard Generator toggles are BLUE (ON)
[4] Prompting Rule: Use "institutional grade" when building/refining prompts; avoid chatty follow-ups
```

### f) Speaker's cautions & common mistakes
- **Forgetting the blue Skill toggle** under *Customize → Skills*—if it's off, Claude will ignore the Skill [[00:45:34](/transcripts/ai/AI_Lec04?t=2734), [00:46:21](/transcripts/ai/AI_Lec04?t=2781)].
- **Leaving** ***Code execution & file creation*** **off**—prevents Claude from reading local directories or writing .txt / .html outputs [[00:44:06](/transcripts/ai/AI_Lec04?t=2646)].
- **Sending chatty follow-up messages** in long threads—forces full chat-history re-processing and burns through the 5-hour token cap [[00:42:51](/transcripts/ai/AI_Lec04?t=2571)].
- **Blindly copying prompts** without building your own—leaves you unable to debug or leverage newer AI models [[00:46:21](/transcripts/ai/AI_Lec04?t=2781), [00:47:54](/transcripts/ai/AI_Lec04?t=2874)].

---

Batch complete: 5-7.

---

# AI-Lec04: Building Institutional-Grade Stock Research Dashboards with Claude (Step 1C: Master Lists, Self-Test & Coverage Check)

## 6. CONSOLIDATED FORMULA & METRIC SHEET

| **Metric/Screen** | **Formula/Filter Condition** | **Speaker's Benchmark** | **When to Use** | **Stage** | **Timestamp** |
| --- | --- | --- | --- | --- | --- |
| Annual Report Core Extracts | 5 FYs saved as .txt (MD&A, Auditor's Report, RPT, Contingent Liabilities, Commitments) | 5 financial years (e.g., up to FY25) | Eliminates 100–200 page PDF clutter before running Project B | Stage 3 | [[00:09:37–00:11:44](/transcripts/ai/AI_Lec04?t=577)] |
| Concall PDF Merging | Merge 6–8 quarterly concalls into 1 PDF via iLovePDF | Latest-to-oldest order | Ensures Claude reads the most recent quarter's guidance first | Stage 3 | [[00:13:11–00:14:36](/transcripts/ai/AI_Lec04?t=791)] |
| Screener MasterData Export | Excel export ([TICKER]_MasterData.xlsx) | 5 tabs: Financials, Peers, Shareholding, Company, Ratios | Anchors quantitative tables without open-web guessing | Stage 3 | [[00:11:44–00:12:26](/transcripts/ai/AI_Lec04?t=704)] |
| Claude Token Window | Rolling session usage limit | 5-hour window (~2 lakh / 200k tokens) | Budget token burn; avoid dumping raw PDFs directly into generation | Stage 4, 5 | [[00:16:49](/transcripts/ai/AI_Lec04?t=1009), [00:20:38](/transcripts/ai/AI_Lec04?t=1238), [00:22:07](/transcripts/ai/AI_Lec04?t=1327)] |
| Dashboard Tab Count | Self-contained offline HTML ([TICKER]_Dashboard.html) | 14 tabs (15 tabs if [TICKER]_Estimates.txt attached) | Single-click institutional equity research review | Stage 4, 6 | [[00:15:18–00:16:49](/transcripts/ai/AI_Lec04?t=918), [00:36:42](/transcripts/ai/AI_Lec04?t=2202)] |
| Project A Anti-Hallucination Rule | Extraction instruction constraint | "Never summarize, never paraphrase, never infer" | Protects verbatim numbers, auditor flags, and management quotes | Stage 5 | [[00:22:54](/transcripts/ai/AI_Lec04?t=1374)] |
| Skill Package Format | SKILL.md + references/ folder compressed into .zip | Uploaded via Cowork → Customize → Skills | Converts manual Project workflows into one-line local automation | Stage 6 | [[00:33:41](/transcripts/ai/AI_Lec04?t=2021)] |
| Live Extraction Runtime | Autonomous local folder extraction | ~20 minutes | Expected wait time when running Extraction Skill across 5 subfolders | Stage 6 | [[00:38:19](/transcripts/ai/AI_Lec04?t=2299)] |
| Mandatory Capabilities Toggles | Settings → Capabilities | *Notify on completion*, *Generate Memory*, *Inline visualization*, *Code execution & file creation* = ON | Required before invoking Skills on local folders | Stage 7 | [[00:44:06](/transcripts/ai/AI_Lec04?t=2646)] |
| Skill Activation Switch | Cowork → Customize → Skills | Individual Skill toggle = **Blue (ON)** | Required for both Extraction and Dashboard Generator Skills to run | Stage 7 | [[00:45:34](/transcripts/ai/AI_Lec04?t=2734), [00:46:21](/transcripts/ai/AI_Lec04?t=2781)] |
| Quality-Depth Prompt Modifier | Keyword included in prompt-building request | "institutional grade" | Signals Claude to generate fund-manager-level rigor | Stage 7 | [[00:47:07](/transcripts/ai/AI_Lec04?t=2827)] |

---

## 7. GLOSSARY
- **Techno-Funda Approach:** Combining fundamental analysis (business quality, forensics, valuations) with technical analysis for stock selection and timing [[00:01:50–00:03:17](/transcripts/ai/AI_Lec04?t=110)].
- **Meta-Prompting / Reverse-Engineering:** Asking AI to inspect an existing output (e.g., an HTML dashboard link) and write or iteratively upgrade the prompt needed to recreate it [[00:04:31–00:07:25](/transcripts/ai/AI_Lec04?t=271)].
- **MD&A (Management Discussion and Analysis):** Core annual report section extracted for 5 years to capture industry context, strategy, and operational commentary [[00:10:57](/transcripts/ai/AI_Lec04?t=657)].
- **RPT (Related Party Transactions):** Core annual report disclosure extracted to check governance and forensic flags [[00:10:57](/transcripts/ai/AI_Lec04?t=657)].
- **Contingent Liabilities & Commitments:** Off-balance-sheet obligations extracted from annual reports for forensic verification [[00:10:57](/transcripts/ai/AI_Lec04?t=657)].
- **MasterData.xlsx:** Screener.in Excel export containing 5 standardized tabs (*Financials, Peers, Shareholding, Company, Ratios*) used as the quantitative anchor [[00:11:44–00:12:26](/transcripts/ai/AI_Lec04?t=704)] [Guide p. 38].
- **iLovePDF**  *[? "one love PDA" in STT]*: Web utility used to merge 6–8 quarterly concall PDFs into a single latest-to-oldest PDF [[00:13:11–00:13:55](/transcripts/ai/AI_Lec04?t=791)].
- **Porter's Five Forces:** Competitive-intensity framework included as a dedicated tab in the expanded 14-tab HTML dashboard [[00:15:18](/transcripts/ai/AI_Lec04?t=918)].
- **Token Window (5-Hour / ~2 Lakh Tokens):** Claude's rolling usage cap (~200,000 tokens per 5 hours) that resets after 5 hours [[00:16:49](/transcripts/ai/AI_Lec04?t=1009), [00:20:38](/transcripts/ai/AI_Lec04?t=1238)].
- **Project A (Extraction):** Dedicated Claude Project/Skill that converts raw PDFs across 5 subfolders into clean .txt extract files without summarizing or inferring [[00:19:13](/transcripts/ai/AI_Lec04?t=1153), [00:22:54](/transcripts/ai/AI_Lec04?t=1374)].
- **Project B (Dashboard Generation):** Dedicated Claude Project/Skill that ingests .txt extracts + MasterData.xlsx (plus optional last-minute PDFs) to build [TICKER]_Dashboard.html [[00:19:13](/transcripts/ai/AI_Lec04?t=1153), [00:34:30](/transcripts/ai/AI_Lec04?t=2070), [00:39:50](/transcripts/ai/AI_Lec04?t=2390)].
- **Claude Cowork:** Claude desktop/workspace mode supporting local folder access, file creation, and zipped Skills under *Customize → Skills* [[00:31:47](/transcripts/ai/AI_Lec04?t=1907), [00:33:02](/transcripts/ai/AI_Lec04?t=1982), [00:45:34](/transcripts/ai/AI_Lec04?t=2734)].
- **SKILL.md & references/:** Core instruction markdown file and prompt subfolder packaged inside a .zip to define a reusable Claude Skill [[00:33:41](/transcripts/ai/AI_Lec04?t=2021)].
- **Generate Memory:** Claude Settings toggle that retains workflow preferences across docs, spreadsheets, and presentations [[00:44:06](/transcripts/ai/AI_Lec04?t=2646), [00:44:54](/transcripts/ai/AI_Lec04?t=2694)].

---

## 8. EXAMPLES INDEX

| **Company/Example** | **Sector** | **Concept Illustrated** | **Stage** | **Timestamp** |
| --- | --- | --- | --- | --- |
| Dr. Shashank (Lilavati Hospital) | Investor Case Study | Transition from pure technicals (2010) to SOIC techno-funda (Nov 2021) to Claude AI dashboards | Stage 1 | [[00:01:10–00:03:50](/transcripts/ai/AI_Lec04?t=70)] |
| Telegram Member's HTML Dashboard | Reference Artifact | Reverse-engineering a 7-tab starter prompt via meta-prompting | Stage 2 | [[00:04:31–00:07:25](/transcripts/ai/AI_Lec04?t=271)] |
| 5-Year AR & Concall Bundle | Workflow Example | Extracting MD&A, Auditor Report, RPT, Contingent Liabilities to .txt + merging 6–8 concalls latest-to-oldest | Stage 3 | [[00:09:37–00:14:36](/transcripts/ai/AI_Lec04?t=577)] |
| 12-Page Master Prompt | Prompt Engineering | Scaling to 14 tabs (Industry, Porter's 5 Forces, Supply Chain, charts) and hitting the 5-hr / 2-lakh token cap | Stage 4 | [[00:14:36–00:19:13](/transcripts/ai/AI_Lec04?t=876)] |
| Watchlist Company (Unnamed) | Equity Research | First full dashboard generated using Project A .txt extracts (with explicit non-recommendation disclaimer) | Stage 5 | [[00:24:27–00:25:02](/transcripts/ai/AI_Lec04?t=1467)] |
| KEC International (KEC) | Infrastructure / EPC (Guide) | Reference 29-PDF folder structure → 5 .txt files → KEC_Dashboard.html in the companion PDF guide | Stage 5, 6 | [[00:22:54](/transcripts/ai/AI_Lec04?t=1374), [00:35:22](/transcripts/ai/AI_Lec04?t=2122)] [Guide pp. 2, 52] |
| Extraction & Dashboard Generator Skills | Automation Pipeline | Zipped .zip Skills (SKILL.md + references/) operating on local folders with one-line triggers | Stage 6 | [[00:33:02–00:40:33](/transcripts/ai/AI_Lec04?t=1982)] |
| Claude Cowork Settings & Skills UI | Tool Configuration | Live walkthrough of Usage meters, Capabilities toggles, and blue Skill activation switches | Stage 7 | [[00:44:06–00:46:21](/transcripts/ai/AI_Lec04?t=2646)] |

---

## 9. Q&A HIGHLIGHTS
- **Host (Amit) → Dr. Shashank: "Can you generate a live dashboard for another company during this session?"**
  - **Answer:** Running extraction live takes ~20 minutes depending on PDF volume, so it was not run end-to-end live; however, the workflow is identical for every stock—place PDFs into the 5 local subfolders, run the Extraction Skill to produce .txt files, and run the Dashboard Generator Skill to build the HTML file [[00:38:19–00:39:07](/transcripts/ai/AI_Lec04?t=2299)].
- **Host (Amit) → Dr. Shashank: "What if you have a last-minute analyst report PDF or post-quarter event?"**
  - **Answer:** Built an explicit edge-case attachment hook into Project B so late-breaking PDFs or recent corporate announcements can be attached directly during dashboard generation without re-running Project A [[00:39:50–00:40:33](/transcripts/ai/AI_Lec04?t=2390)].
- **Host (Amit) → Dr. Shashank: "Why did you toggle those switches blue under Customize → Skills?"**
  - **Answer:** Each uploaded Skill (Extraction and Dashboard Generator) must have its individual switch turned blue (ON) alongside *Code execution and file creation* in Settings; if left off, Claude cannot invoke the Skill [[00:44:06](/transcripts/ai/AI_Lec04?t=2646), [00:45:34–00:46:21](/transcripts/ai/AI_Lec04?t=2734)].
- **Host (Amit) → Dr. Shashank: "What single prompt phrase elevated the output quality?"**
  - **Answer:** Explicitly asking Claude for an **"institutional grade"** prompt instructs it to operate at maximum analytical depth [[00:47:07](/transcripts/ai/AI_Lec04?t=2827)].

---

## 10. CONCLUSION & NEXT STEPS
- **Session Closing:** Host Amit praised Dr. Shashank's 1-month self-taught progression as a "masterclass" and emphasized that investors should build their own prompts from scratch via meta-prompting rather than passively copying templates, so they can adapt as new AI models release [[00:46:21–00:47:54](/transcripts/ai/AI_Lec04?t=2781)].
- **Materials Shared:** The 58-page companion PDF guide (Lec04_Dashboard_complete_GuideExtraction_Generation.pdf) containing the complete copy-pasteable Project A and Project B prompts, folder structure, and KEC International example is attached on the SOIC LMS alongside the session recording [[00:35:22](/transcripts/ai/AI_Lec04?t=2122), [00:40:33](/transcripts/ai/AI_Lec04?t=2433), [00:47:54](/transcripts/ai/AI_Lec04?t=2874)].
- **Actionable Homework for Learners:** Create a local company folder with the 5 subfolders + Screener MasterData.xlsx, configure Claude Settings & blue Skill toggles, and build/run your own Extraction and Dashboard Generator workflow on a watchlist stock [[00:41:20–00:46:21](/transcripts/ai/AI_Lec04?t=2480)].
- **Upcoming Sessions:** Part of a 3–4 session SOIC Labs series featuring SOIC students demonstrating practical AI equity research use cases [[00:00:11](/transcripts/ai/AI_Lec04?t=11)].

---

## 11. SELF-TEST
1. **Why did Dr. Shashank emphasize building a personal techno-fundamental framework before using AI?**
  - *Answer:* You cannot scale borrowed conviction; AI only amplifies an investing framework you already understand (Stage 1).
2. **How did he create his initial 7-tab dashboard prompt without prior coding or prompt-engineering experience?**
  - *Answer:* By pasting a Telegram member's HTML dashboard link into Claude and asking it to reverse-engineer a starter prompt, then iteratively asking Claude to suggest and merge improvements (Stage 2).
3. **Why should you extract 5 years of Annual Reports into .txt files instead of uploading full 100–200 page PDFs into the dashboard chat?**
  - *Answer:* Full PDFs contain photos and boilerplate that clutter context and exhaust Claude's 5-hour (~2 lakh token) limit within ~1 hour (Stages 3, 4, 5).
4. **Applied: Which 4 core Annual Report sections did Dr. Shashank extract, and in what order should 6–8 quarterly concalls be merged?**
  - *Answer:* MD&A, Auditor's Report, Related Party Transactions (RPT), and Contingent Liabilities & Commitments; concalls should be merged **latest-to-oldest** (e.g., via iLovePDF) so Claude reads the newest quarter first (Stage 3).
5. **What is the strict anti-hallucination rule inside Project A's instruction panel?**
  - *Answer:*  *"Never summarize, never paraphrase, never infer"* (Stage 5).
6. **Applied: Suppose your Project A output produces 5 .txt files and you have a Screener.in MasterData.xlsx file, but no Estimates.txt. How many tabs will Project B generate?**
  - *Answer:*  **14 tabs** (Tab 6: Estimates is omitted when Estimates.txt is absent; 15 tabs when included) (Stages 4, 6).
7. **Why do Claude Skills in Cowork outperform Claude Projects for repeated stock research?**
  - *Answer:* Projects require manually swapping PDFs and category prompts one by one, whereas zipped Skills (SKILL.md + references/) scan local folders, verify files, extract all 5 .txt files, and build the HTML dashboard via a one-line trigger (Stages 5, 6).
8. **Applied: You uploaded your zipped Extraction and Dashboard Generator Skills to Cowork, but Claude ignores them. Name the two UI settings you likely forgot to enable.**
  - *Answer:* (1) **Code execution and file creation** under *Settings → Capabilities*, and (2) the individual **blue toggle** for each Skill under *Cowork → Customize → Skills* (Stage 7).
9. **How do you handle a post-quarter analyst PDF or breaking corporate event without re-running the ~20-minute Extraction Skill?**
  - *Answer:* Attach it directly to the Project B / Dashboard Generator prompt's last-minute edge-case attachment slot (Stage 6).
10. **What two-word phrase did Dr. Shashank recommend adding when asking Claude to draft or upgrade a research prompt?**
  - *Answer:* "institutional grade" (Stage 7).

---

## 12. GAPS & VERIFICATION LIST
- **STT / Transcription Clarifications:**
  - [[00:00:06](/transcripts/ai/AI_Lec04?t=6)] "Mrs. Shachang Ji" → STT error for **Dr. Shashank Ji** (confirmed at [[00:01:10](/transcripts/ai/AI_Lec04?t=70)]).
  - [[00:00:11](/transcripts/ai/AI_Lec04?t=11)] "Ishmoid" / "Jhmy" [[00:47:54](/transcripts/ai/AI_Lec04?t=2874)] → Likely **Ishmohit** [? verify] (host/co-founder alongside Amit).
  - [[00:00:11](/transcripts/ai/AI_Lec04?t=11)] "SYC" / "SOACC" [[00:26:37](/transcripts/ai/AI_Lec04?t=1597)] → STT error for **SOIC**.
  - [[00:01:10](/transcripts/ai/AI_Lec04?t=70)] "Lila Vati Hospital" → **Lilavati Hospital**, Mumbai.
  - [[00:13:11](/transcripts/ai/AI_Lec04?t=791)] "one love PDA" → **iLovePDF**.
  - [[00:18:23](/transcripts/ai/AI_Lec04?t=1103)] "12 pages of prom" → **12 pages of prompt**.
  - [[00:28:48](/transcripts/ai/AI_Lec04?t=1728)] "AXT files" / "TXT" → **.txt files**.
  - [[00:36:42](/transcripts/ai/AI_Lec04?t=2202)] "Banat Eseme" → [? Hindi segment unclear] (context: packing maximum information into each tab of the HTML file).
  - [[00:44:06](/transcripts/ai/AI_Lec04?t=2646)] "POMO ACROM" → [? Hindi/STT segment unclear] (context: *Inline visualization* toggle in Claude Settings).
- **Briefly Mentioned Only (Not Elaborated):**
  - NotebookLM as an alternative extraction tool (considered and skipped in favor of staying inside Claude) [[00:08:58](/transcripts/ai/AI_Lec04?t=538), [00:19:58](/transcripts/ai/AI_Lec04?t=1198)].
  - Specific watchlist company used for Dr. Shashank's live demo (kept unnamed with a non-recommendation disclaimer) [[00:24:27](/transcripts/ai/AI_Lec04?t=1467)].
  - NSE delivery data CSV (listed in Companion Guide p. 38 as optional for Tab 13, not discussed verbally in the transcript).
- **Slides / Guide Legibility:**
  - All 58 pages of Lec04_Dashboard_complete_GuideExtraction_Generation.pdf are text-selectable and legible (minor PDF ligature artifacts such as ExtracEon for Extraction and 9cker for ticker due to font encoding).

---

## 13. COVERAGE CHECK
Full coverage confirmed across [[00:00:06–00:47:54](/transcripts/ai/AI_Lec04?t=6)] (Stages 1–7, no timestamp gaps).
