# Market model

Reproducible calculations behind every calculated number in the deck.

```bash
pip install pandas matplotlib
python model.py
```

| Section in `model.py` | Deliverable | Output |
|---|---|---|
| 1. Market funnel | 2 Macro | `outputs/market_funnel.csv`, `charts/market_funnel.png` |
| 2. Landed cost | 2 Macro | `outputs/landed_cost.csv` |
| 3. Price sensitivity | 3 Micro | `outputs/affordability.csv`, `charts/price_ladder.png` |
| 4. Sales forecast | 3 Micro | `outputs/sales_forecast.csv`, `charts/sales_forecast.png` |
| 5. Channel economics | 5 Channels | `outputs/channel_economics.csv`, `charts/channel_economics.png` |
| 6. Import structure | 2 Macro | `charts/india_imports_hs9025.png` |

## Inputs

- `data/assumptions.csv`: every input with a `type` column: **evidence** (with source link), **decision** (our choice, such as price) or **assumption** (to be confirmed).
- `data/competitors.csv`: products and India prices, November 2026.
- `data/channels.csv`: fee structure of each sales channel.
- `data/india_imports_hs9025_2024.csv`: top source countries for HS 9025 imports (UN Comtrade via XIMPEX).

## Key results

| Result | Value |
|---|---|
| Serviceable market | 1.05 million bands (73.9 M workers × 57% high-heat districts × 10% organized × 25% high-exertion) |
| Market value at list price | ₹242 crore (about $28.5 M) |
| Landed cost per band | ₹1,626 (IGST reclaimed) · gross margin about 29% at ₹2,299 |
| Base-case forecast | 2,300 → 8,500 → 21,000 bands (2027–2029) |
