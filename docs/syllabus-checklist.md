# Syllabus checklist

Where each course requirement is met. Requirements from the International Marketing Strategy syllabus (2026).

## Project rules

| Rule | How this project meets it |
|---|---|
| Two markets, China on one side; China-exported product to home market | Shenzhen-made heat-warning band (CMN Technology) into India |
| Product not already validated in the target market | No verified sales of standalone heat-warning bands in Indian construction (slide 5) |

## Five deliverables

| Deliverable | Deck | Electronic package |
|---|---|---|
| 1. Target market: event impact, entry barriers, white space | Slides 2–5 | [sources.md](sources.md), [competitors.csv](../analysis/data/competitors.csv) |
| 2. Macro market: size and growth, import structure and source countries, tariffs, certification | Slides 7–8 | [model.py](../analysis/model.py) sections 1, 2, 6; [imports CSV](../analysis/data/india_imports_hs9025_2024.csv) |
| 3. Micro demand and sales forecast: target buyer, price sensitivity, sales range, basis | Slides 9–10 | [model.py](../analysis/model.py) sections 3–4; [sales_forecast.csv](../analysis/outputs/sales_forecast.csv) |
| 4. Product adaptation page, live webpage | Slides 11–12 (live demo) | Live storefront https://heat-band-india.vercel.app: India edition changes, product page with Buy / Rent / Pilot, fleet calculator, distributor page, working quote form · source in [site/](../site/) |
| 5. 2B marketing plan: customers, distributors, incentives, channel policy, roll-out | Slides 13, 15 | [speaker-notes.md](speaker-notes.md) |

## Requirements for every deliverable

| Requirement | Where |
|---|---|
| Data analytics tool with reproducible calculations | Python (pandas, matplotlib): [analysis/](../analysis/) |
| Cross-border channel portfolio: marketplace, DTC, social, B2B platform, distributor on cost, commission, logistics, returns, data, compliance | Slide 14; [channels.csv](../analysis/data/channels.csv); [channel_economics.csv](../analysis/outputs/channel_economics.csv) |
| At least one AI agent workflow, built and used | n8n EPC lead scout: [n8n/](../n8n/) with a real run on 9 Dec 2026 |
| AI-use appendix: tool and model, prompts or workflow, inputs, outputs, verification, corrections, limitations, human decisions | [ai-use-log.md](ai-use-log.md) |
| Label original analysis separately from external evidence | `type` column in [assumptions.csv](../analysis/data/assumptions.csv); Part A vs model outputs in [sources.md](sources.md) |

## Submission components

| Component | Status |
|---|---|
| Oral presentation, 15 minutes | Deck ready, about 14:45 spoken: [PDF](../presentation/heat-wearables-india-deck.pdf), [notes](speaker-notes.md) |
| Electronic package on GitHub: process record, source code, AI prompt log, Markdown docs | This repository: [process-record.md](process-record.md), [ai-use-log.md](ai-use-log.md), code in `analysis/`, `n8n/`, `site/` |
| Showcase output linked from report and package | Product webpage https://heat-band-india.vercel.app |
| Printed report, PDF, max 5,000 words and 20 pages | To do after the presentation (due "Final") |
