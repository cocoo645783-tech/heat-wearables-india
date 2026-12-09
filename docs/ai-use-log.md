# AI-use appendix and prompt log

This log records every AI tool used in the project, what it was asked, what it produced, how the output was checked, what was corrected, and which decisions stayed with me.

## 1. Tools and models

| Tool | Model | Used for |
|---|---|---|
| Google Gemini Deep Research | Gemini (Deep Research mode) | First desk research: market, competitors, regulation, 127 source links |
| ChatGPT | OpenAI (chat) | Early draft of the deck and a first reading of the syllabus. Draft not used |
| Claude | Anthropic Claude Opus | Turning the research into the deck, writing the Python model, building the webpage and the n8n workflow, checking figures |
| n8n (cloud) with Information Extractor | OpenAI GPT-5 mini | The agent workflow: reads weekly contract news and extracts contractor, state and value |
| Python (pandas, matplotlib) | – | Reproducible calculations and charts. No AI at run time |
| Visual Studio Code | – (code editor) | Opening, editing and running the project files: Python model, site pages, n8n workflow file and repo |

## 2. Prompts and workflow instructions (summaries)

| # | Tool | Prompt or instruction (summary) | Output used |
|---|---|---|---|
| P1 | Gemini | Research the market potential of a Chinese heat-warning wearable for Indian construction: heat impact, market size, competitors and prices, import duty, BIS rules, buyers, channels. Give sources. | Research report (PDF) and source list |
| P2 | Claude | Build a formal investor-style deck from the research covering the five syllabus deliverables, the global event and causal chain, forecast logic and AI workflow. Clean visuals, no images of poor workers. | 18-slide deck |
| P3 | Claude | Write a Python model that recomputes every calculated number in the deck from input tables, marking each input as evidence, decision or assumption. | `analysis/model.py` and data tables |
| P4 | Claude | Speaker notes for a 15-minute talk, with prices spoken in US dollars. | `docs/speaker-notes.md` |
| P5 | Claude | Build a live product adaptation webpage, clearly labelled as a student concept, not affiliated with the manufacturer. | `site/` on Vercel |
| P6 | Claude → n8n | Build a weekly agent workflow that finds new EPC contract awards in India, extracts contractor, state and value, scores heat risk and size, and saves leads for human checking. | `n8n/epc-lead-scout.workflow.json` |
| P8 | Claude | Rebuild the product page as a real storefront for the India edition: home, shop with Buy / Rent / Pilot, about us, distributor page, animations, working quote form. Take inspiration from the maker's own RF11 page and use free-licence photos. | `site/` (TaapGuard concept brand), n8n quote workflow |
| P7 | n8n (GPT-5 mini) | System instruction: "You read Indian business news headlines about construction contracts. Extract only what the headline states. Do not guess. If a field is not stated, use an empty string or 0." | Structured fields per headline |

## 3. The agent workflow (n8n EPC lead scout)

1. **Collect:** five Google News India searches for contract awards in the last 7 days (highway, letter of award, "bags order", metro, solar EPC).
2. **Clean:** RSS to JSON, remove duplicate headlines, keep the newest 5 per search.
3. **Extract (AI):** GPT-5 mini reads each headline and returns contractor, project type, state, value in crore, whether it is a new award, and a one-line summary.
4. **Score (rules, not AI):** heat risk 3 for IMD core heatwave states, 2 for hot and humid states, 1 for others, 0 if unknown; size 3 for ₹1,000 crore and above, 2 for ₹250 crore and above, 1 for any stated value; +2 for a new award. Lead score = total ÷ 11 × 100. Repeat stories from several outlets are merged.
5. **Verify (human):** every row is saved with `verified = false`. I open the link and confirm contractor, state and value before any outreach.

**Inputs:** public news headlines only. No personal data.

**Selected output (real run, 9 December 2026):** 14 leads. Top three: GR Infraprojects, ₹1,897 crore railway EPC contract in Madhya Pradesh (score 100); Solarworld Energy Solutions, ₹650 crore solar order in Maharashtra (91); Titagarh Rail Systems, Pune Metro maintenance contract (82). Full table: [`n8n/sample_output_2026-12-09.csv`](../n8n/sample_output_2026-12-09.csv).

Storefront images: product photos are the band images used in the deck; the exploded drawing and packaging image come from the maker's public RF11 page and are credited to CMN Tech; site photos are free Unsplash images credited on each photo. The quote form was tested end to end on 9 December 2026 (one row marked TEST in `quote_requests`).

## 4. How outputs were verified

- Every quoted figure in the deck was traced to a named source with a link ([sources.md](sources.md)). Figures without a usable source were removed.
- Key headline numbers were checked again against the original publisher during the final review: ILO 2.4 billion workers; Lancet Countdown labour hours and $1.09 trillion; Union Budget capex ₹12.2 lakh crore and roads ₹3.09 lakh crore; NHAI guidelines of 28 April 2026; HS 9025 imports of $191.7M with China at 28.2%.
- Every calculation was recomputed in Python, not taken from AI text. The deck numbers match `analysis/outputs/`.
- Source links are checked automatically (see the end of [sources.md](sources.md)).
- The workflow's first test run was inspected row by row. Its extraction was compared with the headlines.

## 5. Corrections made to AI output

| Problem found | Correction |
|---|---|
| The research concluded "do not proceed" with a full launch | Reframed as a gated pilot with three go/no-go tests (accuracy, demand, cost) |
| BIS testing cost was counted twice in the funding ask | Bands at ₹1,546 duty paid (₹15.5 lakh) plus BIS ₹4.0 lakh plus pilots ₹5.5 lakh = ₹25 lakh |
| Lancet labour-hours figure appears as 639 bn (report) and 640 bn (WHO summary) | Kept the report's 639 bn and noted the rounding |
| Speaker script ran over 15 minutes | Cut to about 14:30 |
| Some research links were broken or cut off | Fixed or removed (see sources Part B) |
| Draft visuals used stereotyped images of Indian workers | Removed. The deck uses product images and charts only |
| First workflow run: the AI service rejected the chosen model, and one story appeared many times | Switched model; added merging of repeat stories and a 7-day window |
| Workflow does not guess a state from a city (e.g. Bengaluru) | Kept on purpose. The human check fills these in |

## 6. Limitations

- The band is a warning tool. It does not measure core body temperature; accuracy against a WBGT reference is untested in India. This is the first pilot gate.
- The factory price (FOB $15) is an assumption until CMN Technology sends a quote.
- Funnel rates in the forecast are planning assumptions, not observed conversion rates.
- The lead scout reads headlines only. It misses contracts that are not reported in the news, and a headline can be wrong or incomplete.
- AI tools can invent sources. That is why every figure was traced back to a link and every lead is checked by hand.

## 7. Human decisions

These were mine, not the AI's:

- The product, the target country and the B2B focus on large EPC contractors.
- The price (₹2,299 or ₹249 a month) and the choice to equip only the high-exertion quarter of each crew.
- Recommending a gated pilot instead of a full launch.
- What the India edition adds and leaves out (no screen, GPS or mobile data).
- Visual direction: no images of poor workers; product and data only.
- Every lead from the workflow is approved or rejected by me.
