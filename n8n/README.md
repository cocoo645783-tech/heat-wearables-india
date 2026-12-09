# AI agent workflow: EPC lead scout

An n8n workflow that finds new construction contract awards in India every week and turns them into scored sales leads for the heat-warning band. A person checks every lead before it is used.

```
Run now / Every Monday 9am
  → Search queries (5 Google News India searches, last 7 days)
  → Fetch Google News RSS → RSS to JSON → Flatten and dedupe (newest 5 per search)
  → Extract contract details  (AI: GPT-5 mini, extracts only what the headline states)
  → Score heat risk and size  (fixed rules, no AI)
  → Save to epc_leads         (verified = false until a person checks it)
```

## Scoring rules

| Part | Points |
|---|---|
| Heat risk of the state | 3 IMD core heatwave states · 2 hot and humid states · 1 other · 0 unknown (counted twice) |
| Contract size | 3 ≥ ₹1,000 crore · 2 ≥ ₹250 crore · 1 any stated value · 0 none |
| New award | +2 |

`lead_score = (heat_risk × 2 + size + award) ÷ 11 × 100`. Repeat stories from several outlets are merged and headlines scoring 0 are dropped.

## Files

| File | What it is |
|---|---|
| `epc-lead-scout.workflow.json` | Import into n8n (Workflows → Import from file). Add your own OpenAI credential and create a data table `epc_leads` with the columns listed below |
| `sample_output_2026-12-09.csv` | Real output of the run on 9 December 2026 (14 leads, not yet human-verified) |

Data table columns: `title, link, published, source_query, contractor, project_type, state, value_crore, is_contract_award, summary, heat_risk, size_score, lead_score, verified, verifier_note`.

## Limits

Headlines only: contracts not reported in the news are missed, and the AI does not guess a state from a city name. That is why every lead stays `verified = false` until it is checked by hand.

## Second workflow: storefront quote form

`TaapGuard quote and pilot requests` receives every quote, rental, pilot and distributor request sent from the live storefront (https://heat-band-india.vercel.app), cleans the fields, estimates bands for a quarter of the crew and saves it to the `quote_requests` data table. A hidden honeypot field drops bot submissions. This closes the loop of the 2B plan: the lead scout finds contractors, the storefront turns interest into a pilot request.

## Third workflow: link checker

A small utility workflow in the same n8n folder reads [`docs/links.txt`](../docs/links.txt) from this repository, opens every source link and records the HTTP status. Its result on 9 December 2026 is shown in [`docs/sources.md`](../docs/sources.md) (✓ opened, ⚠ site blocks automated visitors).
