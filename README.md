# When Work Becomes Too Hot

**Market potential of a Chinese heat-warning wearable for India's construction sector**

International Marketing Strategy · Shenzhen University · 10 December 2026

Presented by **Sid (丽春)** · Presented to **Prof. Dr. Xieer Dai**

This repository holds everything behind the project: the pitch deck, the market model, the AI lead-scouting workflow, the product adaptation webpage and every source, so each number can be checked.

## Quick links

| What | Where |
|---|---|
| Live storefront: TaapGuard, the India edition (Deliverable 4) | https://heat-band-india.vercel.app (Home, Shop, About us, Partner with us) |
| Pitch deck (PDF, 19 slides) | [presentation/heat-wearables-india-deck.pdf](presentation/heat-wearables-india-deck.pdf) |
| Speaker notes and timing | [docs/speaker-notes.md](docs/speaker-notes.md) |
| All sources with links | [docs/sources.md](docs/sources.md) |
| Syllabus checklist (where each deliverable is) | [docs/syllabus-checklist.md](docs/syllabus-checklist.md) |
| AI use log (tools, prompts, checks) | [docs/ai-use-log.md](docs/ai-use-log.md) |
| Market model (Python) | [analysis/](analysis/) |
| AI lead scout (n8n workflow) | [n8n/](n8n/) |

## The project in one paragraph

Heat now puts 2.4 billion workers at risk worldwide (ILO, 2024). India has 73.9 million construction workers, and 57% of its districts face high heat risk. CMN Technology in Shenzhen already makes the ROOTFIT CMZ-RF11, an offline heat-warning wristband. This project asks whether it can be imported, adapted and sold to Indian construction contractors. The answer is a priced, adapted India edition (₹2,299 or ₹249 a month for rent) sold first to large EPC contractors through paid pilots, and a recommendation to fund one gated heat-season pilot (₹25 lakh, about $29,000) rather than a full launch.

## Repository map

```
presentation/   Pitch deck as PDF
docs/           Speaker notes, sources, syllabus checklist, AI use log
analysis/       Input data, Python model, result tables and charts
n8n/            Lead-scout workflow (importable JSON) and a real sample run
site/           TaapGuard concept storefront (static HTML/CSS/JS, deployed on Vercel)
```

## The five deliverables

1. **Target market and global event:** heat at work as a global phenomenon, why India and why now (slides 2–5)
2. **Macro market:** size funnel, PPE growth, HS 9025 import structure, tariffs and BIS (slides 6–8)
3. **Micro demand:** buyer, price sensitivity, sales forecast (slides 9–10)
4. **Product adaptation:** India edition and site protocol (slide 11, plus the live store on slide 12)
5. **2B marketing plan and channels:** funnel, distributor incentives, channel economics, route to site (slides 13–15)

Plus the analytics and AI workflow (slide 16), the recommendation (slide 17) and references (slide 19).

## How to check the numbers

```bash
cd analysis
pip install pandas matplotlib
python model.py
```

Every calculated number in the deck (market funnel, landed cost, affordability, forecast, channel margins) is produced by `model.py` from the tables in `analysis/data`. Each input row says whether it is evidence (with a link), a decision, or an assumption.

## Notes

- Money is shown in rupees with US dollars at a fixed planning rate of ₹85 = $1.
- This is a student project. It is not affiliated with, or endorsed by, CMN Technology or the ROOTFIT brand. The factory price is an assumption until the supplier quotes.
- The band is a warning tool, not a medical device. It does not measure core body temperature.
