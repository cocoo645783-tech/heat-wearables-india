"""
Heat-warning wearables for Indian construction - reproducible calculations.

Run:  pip install pandas matplotlib
      python model.py

Reads the input tables in ./data, writes result tables to ./outputs and
charts to ./outputs/charts. Every number used in the presentation that is a
calculation (not a quoted fact) is produced here.
"""
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import pandas as pd

HERE = Path(__file__).parent
DATA = HERE / "data"
OUT = HERE / "outputs"
CHARTS = OUT / "charts"
CHARTS.mkdir(parents=True, exist_ok=True)

NAVY, BLUE, HEAT, GREY, LIGHT = "#13233D", "#1F6F99", "#B8461A", "#8C9AB0", "#BFCBDA"
plt.rcParams.update({"font.size": 11, "axes.spines.top": False, "axes.spines.right": False})

a = pd.read_csv(DATA / "assumptions.csv").set_index("key")["value"].astype(float)


def save(df: pd.DataFrame, name: str) -> None:
    df.to_csv(OUT / f"{name}.csv", index=False)
    print(f"\n== {name} ==\n{df.to_string(index=False)}")


# 1. Market funnel (Deliverable 2) -------------------------------------------
total = a.construction_workers
hot = total * a.high_heat_district_share
organized = hot * a.organized_share
bands = organized * a.high_exertion_share
funnel = pd.DataFrame({
    "stage": ["All construction workers", "In high-heat districts", "In the organized sector",
              "In high-exertion roles (serviceable bands)"],
    "workers": [total, hot, organized, bands],
})
funnel["millions"] = (funnel.workers / 1e6).round(2)
save(funnel, "market_funnel")
sam_value_inr_cr = bands * a.price_inr / 1e7
print(f"Serviceable market value: INR {sam_value_inr_cr:,.0f} crore "
      f"(USD {bands * a.price_inr / a.fx_inr_per_usd / 1e6:,.1f} million)")

fig, ax = plt.subplots(figsize=(8, 3.6))
ax.barh(funnel.stage[::-1], funnel.millions[::-1], color=[HEAT, BLUE, "#EFB78F", GREY])
for y, v in enumerate(funnel.millions[::-1]):
    ax.text(v + 0.8, y, f"{v:.2f} M", va="center")
ax.set_xlabel("Million workers")
ax.set_title("From total workforce to serviceable market")
fig.tight_layout(); fig.savefig(CHARTS / "market_funnel.png", dpi=160); plt.close(fig)

# 2. Landed cost (Deliverable 2) ---------------------------------------------
fob = a.fob_usd * a.fx_inr_per_usd
freight = fob * a.freight_insurance_rate
cif = fob + freight
bcd = cif * a.bcd_rate
sws = bcd * a.sws_rate
bis = a.bis_and_adaptation_inr
landed = cif + bcd + sws + bis
igst = (cif + bcd + sws) * a.igst_rate
landed_tbl = pd.DataFrame({
    "item": ["FOB Shenzhen", "Freight and insurance", "Basic customs duty", "Social welfare surcharge",
             "BIS testing and adaptation", "Landed cost (excl. IGST)", "IGST paid and reclaimed"],
    "inr": [fob, freight, bcd, sws, bis, landed, igst],
})
landed_tbl["inr"] = landed_tbl.inr.round(0)
landed_tbl["usd"] = (landed_tbl.inr / a.fx_inr_per_usd).round(2)
save(landed_tbl, "landed_cost")
margin = (a.price_inr - landed) / a.price_inr
print(f"Gross margin at INR {a.price_inr:.0f}: {margin:.1%}")

# 3. Price sensitivity (Deliverable 3) ---------------------------------------
crew_buy = a.price_inr * a.high_exertion_share
crew_rent = a.rental_inr_month * a.rental_months * a.high_exertion_share
ppe_inr = a.ppe_spend_per_worker_usd_2026 * a.fx_inr_per_usd
afford = pd.DataFrame({
    "option": ["Buy, high-exertion quarter of crew", "Rent for heat season, quarter of crew",
               "Buy at EU price for every worker"],
    "inr_per_crew_member_year": [crew_buy, crew_rent, 57.81 * 92],
})
afford["share_of_ppe_budget"] = (afford.inr_per_crew_member_year / ppe_inr).round(3)
afford["inr_per_crew_member_year"] = afford.inr_per_crew_member_year.round(0)
save(afford, "affordability")
print(f"Yearly PPE budget per worker: INR {ppe_inr:,.0f}  (EU price uses EUR 1 = INR 92)")

comp = pd.read_csv(DATA / "competitors.csv")
comp_plot = comp.dropna(subset=["price_low_inr"]).copy()
comp_plot["mid"] = (comp_plot.price_low_inr + comp_plot.price_high_inr) / 2
comp_plot = comp_plot.sort_values("mid")
fig, ax = plt.subplots(figsize=(8, 3.8))
colors = [HEAT if "ours" in p else LIGHT for p in comp_plot["product"]]
ax.barh(comp_plot["product"], comp_plot.mid, color=colors,
        xerr=[comp_plot.mid - comp_plot.price_low_inr, comp_plot.price_high_inr - comp_plot.mid],
        error_kw={"ecolor": GREY, "capsize": 3})
ax.axvline(ppe_inr, color=NAVY, ls="--", lw=1)
ax.text(ppe_inr + 300, -0.6, f"Yearly PPE budget per worker ≈ ₹{ppe_inr:,.0f}", color=NAVY, fontsize=9)
ax.set_xscale("log"); ax.set_xlabel("Price in India, INR (log scale)")
ax.set_title("Where our price sits against what Indian sites can buy")
fig.tight_layout(); fig.savefig(CHARTS / "price_ladder.png", dpi=160); plt.close(fig)

# 4. Sales forecast (Deliverable 3) ------------------------------------------
# Base case funnel: pilots x 100 bands + converted firms x sites x 250 bands + replacements
scen = {
    "conservative": [(5, 1, 2, 0), (10, 5, 2, 0), (12, 10, 3, 300)],
    "base":         [(8, 3, 2, 0), (15, 9, 3, 250), (20, 18, 4, 1000)],
    "optimistic":   [(12, 5, 2, 0), (20, 16, 3, 400), (25, 30, 4, 7500)],
}
rows = []
for name, years in scen.items():
    for year, (pilots, firms, sites, extra) in zip([2027, 2028, 2029], years):
        units = pilots * 100 + firms * sites * 250 + extra
        rows.append({"scenario": name, "year": year, "pilots": pilots, "firms_rolled_out": firms,
                     "sites_per_firm": sites, "replacements_or_tenders": extra, "bands": units,
                     "revenue_inr_cr": round(units * a.price_inr / 1e7, 2),
                     "revenue_usd_k": round(units * a.price_inr / a.fx_inr_per_usd / 1e3, 0)})
fc = pd.DataFrame(rows)
save(fc, "sales_forecast")
base29 = fc.query("scenario=='base' and year==2029").bands.iloc[0]
print(f"2029 base case = {base29 / bands:.1%} of serviceable bands")

fig, ax = plt.subplots(figsize=(8, 3.8))
w = 0.26
for i, (s, c) in enumerate([("conservative", LIGHT), ("base", BLUE), ("optimistic", "#EFB78F")]):
    d = fc[fc.scenario == s]
    ax.bar(d.year + (i - 1) * w, d.bands, w, label=s.capitalize(), color=c)
    for x, v in zip(d.year + (i - 1) * w, d.bands):
        ax.text(x, v + 400, f"{v/1000:.1f}k", ha="center", fontsize=8)
ax.set_xticks([2027, 2028, 2029]); ax.set_ylabel("Bands sold per year")
ax.set_title("Sales forecast, three scenarios"); ax.legend(frameon=False)
fig.tight_layout(); fig.savefig(CHARTS / "sales_forecast.png", dpi=160); plt.close(fig)

# 5. Channel economics (Deliverable 5) ---------------------------------------
ch = pd.read_csv(DATA / "channels.csv")
gross = a.price_inr - landed
annual_bands_on_platform = 500


def keep(row, rate):
    fixed = row.fixed_fee_inr_year / annual_bands_on_platform if row.fixed_fee_inr_year else 0
    return gross - a.price_inr * rate - fixed


ch["keep_low_inr"] = ch.apply(lambda r: keep(r, r.fee_high), axis=1).round(0)
ch["keep_high_inr"] = ch.apply(lambda r: keep(r, r.fee_low), axis=1).round(0)
ch["keep_low_usd"] = (ch.keep_low_inr / a.fx_inr_per_usd).round(1)
ch["keep_high_usd"] = (ch.keep_high_inr / a.fx_inr_per_usd).round(1)
save(ch[["channel", "fee_type", "acquisition_cost", "logistics_returns", "buyer_data", "role",
         "keep_low_inr", "keep_high_inr", "keep_low_usd", "keep_high_usd"]], "channel_economics")

fig, ax = plt.subplots(figsize=(8, 3.6))
order = ch.sort_values("keep_high_inr")
ax.barh(order.channel, order.keep_low_inr, color=[BLUE if r.startswith("Lead") else GREY for r in order.role])
ax.barh(order.channel, order.keep_high_inr - order.keep_low_inr, left=order.keep_low_inr, color=LIGHT)
ax.set_xlabel("INR kept per ₹2,299 band, before sales and ad costs")
ax.set_title("Channel portfolio: what we keep per band")
fig.tight_layout(); fig.savefig(CHARTS / "channel_economics.png", dpi=160); plt.close(fig)

# 6. Import structure (Deliverable 2) ----------------------------------------
imp = pd.read_csv(DATA / "india_imports_hs9025_2024.csv")
fig, ax = plt.subplots(figsize=(7, 3))
ax.barh(imp.country[::-1], imp.import_usd_m[::-1], color=[LIGHT] * 4 + [HEAT])
for y, (v, s) in enumerate(zip(imp.import_usd_m[::-1], imp.share_pct[::-1])):
    ax.text(v + 0.8, y, f"${v}M · {s}%", va="center", fontsize=9)
ax.set_xlabel("USD million, 2024")
ax.set_title("India's imports of HS 9025 instruments by source, 2024")
fig.tight_layout(); fig.savefig(CHARTS / "india_imports_hs9025.png", dpi=160); plt.close(fig)

print("\nDone. Tables in outputs/, charts in outputs/charts/.")
