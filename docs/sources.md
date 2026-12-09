# Sources

Every quoted figure in the deck comes from a source below. Links were collected between October and December 2026.
Calculated figures (market funnel, landed cost, forecast, channel margins) are not quoted: they come from [`analysis/model.py`](../analysis/model.py), and each input in [`analysis/data/assumptions.csv`](../analysis/data/assumptions.csv) is marked as evidence, decision or assumption.

**Link check, 9 December 2026:** an n8n workflow opened all 136 links. 104 opened normally (✓). 32 are marked ⚠: most of these sites (IndiaMART, Business Standard, ResearchGate, The Guardian) refuse automated visitors but open in a normal browser.

## Part A · Sources used in the deck, by slide

### Slide 2 · The global event

- ILO (2024). Ensuring safety and health at work in a changing climate. 2.4 billion workers (71%) likely exposed to excessive heat  
  <https://www.ilo.org/resource/news/climate-change-creates-cocktail-serious-health-hazards-70-cent-worlds> ✓
- Lancet Countdown on Health and Climate Change, 2025 report. About 640 billion potential labour hours lost to heat in 2024; $1.09 trillion income loss (WHO summary)  
  <https://www.who.int/news/item/29-10-2025-climate-inaction-is-claiming-millions-of-lives-every-year--warns-new-lancet-countdown-report> ✓
- Lancet Countdown 2025 full report (PDF)  
  <https://info.thelancet.com/hubfs/Press%20embargo/ClimateCountdown25.pdf> ⚠ large PDF, download stopped by the automated check

### Slide 3 · Why India, why now

- PIB. Periodic Labour Force Survey Annual Report 2025 (construction employment)  
  <https://www.pib.gov.in/PressReleasePage.aspx?PRID=2150169> ✓
- CEEW. Mapping climate risks of extreme heat in Indian districts (57% of districts at high risk)  
  <https://www.ceew.in/publications/mapping-climate-risks-of-extreme-heat-in-indian-districts> ⚠ blocks automated checks (403), open in a browser
- Venugopal et al. Quantifying the impact of heat stress on labour productivity in outdoor workplaces in Southern India (PMC13139379)  
  <https://pmc.ncbi.nlm.nih.gov/articles/PMC13139379/> ✓
- IIED (2026). Extreme heat costing Indian workers billions in lost wages  
  <https://www.iied.org/extreme-heat-costing-indian-workers-billions-lost-wages> ✓
- HeatWatch India (2026). Struck by Heat: a stocktake of India's 2026 summer  
  <https://www.heatwatch.in/report/struck-by-heat-a-stocktake-of-indias-2026-heat-summer/> ✓
- Business Standard. Budget FY27: capex up 11.5% to ₹12.2 trillion  
  <https://www.business-standard.com/budget/news/budget-fy27-capex-push-rs-12-trillion-126020100870_1.html> ⚠ blocks automated checks (403), open in a browser
- Business Today. Budget 2026: roads ministry gets record ₹3.09 lakh crore  
  <https://www.businesstoday.in/union-budget/story/budget-2026-roads-ministry-gets-record-rs309-lakh-crore-as-govt-doubles-down-on-infra-push-514108-2026-02-01> ✓
- PIB (28 Apr 2026). NHAI heatwave guidelines for highway workers  
  <https://www.pib.gov.in/PressReleasePage.aspx?PRID=2256267> ✓
- News On AIR (28 Apr 2026). NHAI issues heatwave guidelines to protect highway workers  
  <https://www.newsonair.gov.in/nhai-issues-heatwave-guidelines-to-protect-highway-workers/> ✓
- PIB (28 Apr 2026). Ministry of Labour heatwave advisory  
  <https://www.pib.gov.in/PressReleasePage.aspx?PRID=2256186> ✓
- Taxmann. Government notifies the Occupational Safety, Health and Working Conditions Code  
  <https://www.taxmann.com/post/blog/govt-notifies-enforcement-of-occupational-safety-health-working-conditions-code> ✓

### Slides 4–5 · Competitors and white space (prices Nov 2026)

- IndiaMART. Heat stress monitors (WBGT site meters)  
  <https://dir.indiamart.com/impcat/heat-stress-monitors.html> ⚠ blocks automated checks (429), open in a browser
- IndiaMART. HT30 heat stress WBGT meter  
  <https://www.indiamart.com/proddetail/ht30-heat-stress-wbgt-meter-274387810> ⚠ blocks automated checks (429), open in a browser
- IndiaMART. HTC HD-01 heat stroke meter  
  <https://www.indiamart.com/proddetail/htc-hd-01-heat-stroke-meter-2859436778> ⚠ blocks automated checks (429), open in a browser
- Moglix. HTC HD-01 heat stroke meter  
  <https://www.moglix.com/htc-hd-01-instruments-heat-stroke-meter/mp/msn8580zrjml92> ✓
- Smartprix. Fire-Boltt smartwatches under ₹5,000  
  <https://www.smartprix.com/smartwatches/fire_boltt-brand/price-below_5000> ⚠ blocks automated checks (403), open in a browser
- StartupPedia (2025). Jarsh Safety AC helmets  
  <https://startuppedia.in/tech-innovation/3-hyderabad-friends-built-jarsh-safety-to-develop-ac-helmets-electrical-voltage-detectors-12575406> ✓
- IndiaMART. Jarsh ActivCooling AC helmet  
  <https://www.indiamart.com/proddetail/jarsh-activcooling-portable-ac-helmet-for-forklift-operators-21795632748.html> ⚠ blocks automated checks (429), open in a browser
- Tata Communications. IoT Safety Watch  
  <https://iot.tatacommunications.com/product/safety-watch> ✓
- ET Telecom. Tata Communications on IoT verticals  
  <https://telecom.economictimes.indiatimes.com/news/enterprise-services/tata-communications-says-smart-cities-manufacturing-verticals-driving-iot-biz-growth/105122005> ✓
- Indofuture. Canaria Plus heatstroke prevention watch (India reseller)  
  <https://www.indofuture.com/products/hm1020> ✓
- Murata / Biodata Bank. Heat risk prevention devices  
  <https://article.murata.com/en-global/article/heat-mitigation-device> ✓
- Descours & Cabaud. Canaria Plus datasheet (PDF)  
  <https://medias.descours-cabaud.com/d180001/medias/docus/58/P70MPMI_FT_EN.pdf> ✓

### Slide 6 · The product

- CMN Tech / ROOTFIT. RF11 wristband (CMZ-RF11) product page  
  <https://heatstrokewear.com/cmz-rf11-wearable/> ✓
- CMN Tech. Enterprise information  
  <https://heatstrokewear.com/cmn-tech/> ✓
- CMN Tech. About us  
  <https://www.cmn-tech.com/about-us/> ✓
- Underheat.nl. CMZ-RF11 European retail price  
  <https://www.underheat.nl/en/heatstroke-prevention-wristband.html> ⚠ slow site, timed out in the automated check

### Slide 7 · Market size, growth and import structure

- Ken Research (2025). India personal protective equipment market  
  <https://www.kenresearch.com/industry-reports/india-personal-protective-equipment-market> ✓
- XIMPEX (UN Comtrade data). India imports of HS 9025, 2024: $191.7M from 59 countries  
  <https://ximpex.in/import/hydrometers-and-similar-floating-instruments-thermometers/2024> ⚠ returned 410 to the automated check; page was live in web search on 9 Dec 2026
- XIMPEX. HS 9025 imports from China, 2022–2024  
  <https://ximpex.in/import/hydrometers-and-similar-floating-instruments-thermometers/from-china> ⚠ returned 410 to the automated check; page was live in web search on 9 Dec 2026

### Slide 8 · Tariffs and certification

- EximPe. Indian customs tariff for HS 9025.19.10 (BCD, IGST)  
  <https://eximpe.com/hsncode-finder/90251910> ✓
- Sunlith Energy. BIS certification for lithium-ion batteries in India  
  <https://sunlithenergy.com/bis-certification-lithium-ion-batteries-india/> ✓
- Naccon. Lithium battery BIS CRS guide  
  <https://www.naccon.com/Lithium-Battery-BIS-Certification-A-Complete-Guide-To-The-Indian-BIS-CRS-Scheme-id41835485.html> ✓

### Slides 9–10 · Buyer, price and forecast

- L&T Business Responsibility and Sustainability Report FY2024-25 (PDF)  
  <https://investors.larsentoubro.com/pdf/2025/Business%20Responsibility%20and%20Sustainability%20Reporting.pdf> ✓
- Tata Group. Mission Zero safety programme  
  <https://www.tata.com/newsroom/business/tata-group-safety-zero-harm> ✓
- Moglix. Jarsh ActivCooling helmet listing  
  <https://www.moglix.com/jarsh-activcooling-polypropylene-copolymer-shell-polyster-yellow-red-safety-helmet-with-inbuilt-battery-clear-visor-achyrcye/mp/msno5wn72xew51> ✓

### Slide 11 · Product adaptation and protocol

- OSHA. Heat: planning and supervision  
  <https://www.osha.gov/heat-exposure/planning> ✓
- CQRA. Is your construction site ready for the October heatwave?  
  <https://blog.cqra.com/heat-stress-construction-sites-india-safety-audit/> ✓
- CMN Tech. CMZ-RF12 heat safety watch (sister model)  
  <https://heatstrokewear.com/cmz-rf12-wearable/> ✓
- PubMed. Validity and reliability of wearable heat stress monitors  
  <https://pubmed.ncbi.nlm.nih.gov/42613781/> ✓
- PMC. Free-living core body temperature monitoring using a wrist-worn sensor  
  <https://pmc.ncbi.nlm.nih.gov/articles/PMC10010220/> ⚠ blocks automated checks (403), open in a browser

### Slides 12–14 · 2B plan and channels

- IndiaMART. Paid service (MDC) price list  
  <https://corporate.indiamart.com/indiamart-paid-service-mdc/> ✓
- Amazon India. Selling fees and pricing  
  <https://sell.amazon.in/fees-and-pricing> ✓
- Builders Association of India. Members directory  
  <https://www.baionline.in/search> ✓

## Part B · Full research bibliography

All sources gathered during desk research (Gemini Deep Research plus manual searches). Not every item is cited in the deck; some were read and not used. Numbering follows the original research log; entries with no usable link were removed.

1. Periodic Labour Force Survey (PLFS) Annual Report, 2025  
   <https://www.pib.gov.in/PressReleasePage.aspx?PRID=2246009&lang=1&reg=3> ✓
2. Periodic Labour Force Survey (PLFS) Annual Report, 2025  
   <https://visionias.in/current-affairs/monthly-magazine/2026-05-22/economy/periodic-labour-force-survey-plfs-annual-report-2025> ✓
4. Heat Warning Watch CANARIA PLUS - Descours & Cabaud  
   <https://medias.descours-cabaud.com/d180001/medias/docus/58/P70MPMI_FT_EN.pdf> ✓
5. Heat risk prevention Devices - Biodata Bank - Murata Manufacturing  
   <https://article.murata.com/en-global/article/heat-mitigation-device> ✓
6. Heat Warning Bracelet - ASP Events  
   <https://cdn.asp.events/CLIENT_Nineteen_F7A1E73F_5056_B725_6BE81DEAAC036B43/sites/ESS2025/media/libraries/exhib-brochures/221981-cnriaplus25-pamph4p-en-1209-.pdf> ✓
7. Personal Protective Equipment (PPE) in the Construction Industry  
   <https://ytcventures.com/2025/10/29/personal-protective-equipment-ppe-in-the-construction-industry-a-comprehensive-analysis/> ✓
8. Labour Codes Tracker 2026: State-Wise Implementation Status  
   <https://www.praansconsultech.com/labour-codes> ✓
9. Heat As An Occupational Hazard: Enforcement Gap In India's  
   <https://www.livelaw.in/articles/occupational-hazard-enforcement-gap-india-labour-climate-law-542733> ✓
10. (PDF) Enhancing Indian worker resilience through legal reform and  
   <https://www.researchgate.net/publication/410648119_Enhancing_Indian_worker_resilience_through_legal_reform_and_integration_of_international_occupational_heat_stress_guidance> ⚠ blocks automated checks (403), open in a browser
11. India Personal Protective Equipment Market Size, Share & Forecast  
   <https://www.kenresearch.com/industry-reports/india-personal-protective-equipment-market> ✓
12. 3 Hyderabad friends built Jarsh Safety to develop AC helmets  
   <https://startuppedia.in/tech-innovation/3-hyderabad-friends-built-jarsh-safety-to-develop-ac-helmets-electrical-voltage-detectors-12575406> ✓
13. CMN TECH Enterprise information  
   <https://heatstrokewear.com/cmn-tech/> ✓
14. About Us - CMN-TECH  
   <https://www.cmn-tech.com/about-us/> ✓
15. www.tianyancha.com  
   <https://www.tianyancha.com/company/2358222121> ⚠ blocks automated checks (419), open in a browser
16. RF11 Wristband (CMZ-RF11) – Heat Warning Bracelet | ROOTFIT  
   <https://heatstrokewear.com/cmz-rf11-wearable/> ✓
17. CMZ-RF12 Heat Safety Watch  
   <https://heatstrokewear.com/cmz-rf12-wearable/> ✓
18. The Toll of Extreme Heat on India's Laborers | Think Global Health  
   <https://www.thinkglobalhealth.org/article/toll-extreme-heat-indias-laborers> ✓
19. BIS Certification for Lithium-Ion Batteries in India (2025 Guide)  
   <https://sunlithenergy.com/bis-certification-lithium-ion-batteries-india/> ✓
20. Lithium Battery BIS Certification - A Complete Guide To The Indian  
   <https://www.naccon.com/Lithium-Battery-BIS-Certification-A-Complete-Guide-To-The-Indian-BIS-CRS-Scheme-id41835485.html> ✓
21. Contact ROOTFIT for Pilot Projects  
   <https://heatstrokewear.com/contacts/> ✓
22. CMZ-RF11 Heatstroke Prevention Wristband - UNDERHEAT  
   <https://www.underheat.nl/en/heatstroke-prevention-wristband.html> ⚠ slow site, timed out in the automated check
23. How to Get BIS Certification for Lithium-Ion Batteries in India? - Reddit  
   <https://www.reddit.com/r/bisofficial/comments/1xuu070/how_to_get_bis_certification_for_lithiumion/> ⚠ blocks automated checks (403), open in a browser
24. BIS Certified Power Bank India Market Entry: A Practical Guide for  
   <https://seller.alibaba.com/blogs/2026/southeast-asia/electronics/bis-certification-power-bank-india-guide-alibaba-compliance> ✓
25. Lithium Battery Import: Rules You Can't Ignore Before ... - YouTube  
   <https://www.youtube.com/shorts/KdZJBp-fEiQ> ✓
26. 'The heat took him from me': India's death toll rises amid escalating  
   <https://www.theguardian.com/world/2026/jul/29/extreme-heat-deaths-india-climate-crisis-environment> ⚠ blocks automated checks (403), open in a browser
27. India's Informal Construction Sector Is Largely Rural, Shows MOSPI  
   <https://www.forbesindia.com/article/news/rural-dominates-indias-informal-construction-sector/2993067/1> ✓
29. Indus Action_BoCW Whitepaper  
   <https://indusaction.org/wp-content/uploads/2026/02/Indus-Action_BoCW-Whitepaper.pdf> ✓
31. Business Responsibility & Sustainability Reporting - L&T India  
   <https://investors.larsentoubro.com/pdf/2025/Business%20Responsibility%20and%20Sustainability%20Reporting.pdf> ✓
32. LARSEN & TOUBRO - image  
   <https://bsmedia.business-standard.com/_media/bs/data/announcements/bse/26052025/63959ce8-b641-4bd4-9a62-43ab52301856.pdf> ✓
33. Struck by Heat: A Stocktake of India's 2026 Summer - HeatWatch India  
   <https://www.heatwatch.in/report/struck-by-heat-a-stocktake-of-indias-2026-heat-summer/> ✓
34. India heatwave data and heat deaths, from IMD - Swechha  
   <https://swechha.in/now/heat> ✓
35. Why Can't India Get its Heatwave Mortality Data Right? - The Quint  
   <https://www.thequint.com/climate-change/india-heatwave-heatstroke-deaths-mortality-data> ✓
36. 2024 Indian heat wave - Wikipedia  
   <https://en.wikipedia.org/wiki/2024_Indian_heat_wave> ✓
37. EXTREME HEAT IN INDIA  
   <https://nrdcindia.org/pdf/extreme-heat-India-report1.pdf> ✓
38. The Silent Disaster: Why India Must Build Stronger Heatwave  
   <https://www.teriin.org/article/silent-disaster-why-india-must-build-stronger-heatwave-resilience> ✓
39. Struck by Heat: A News Analysis of Heatstroke Deaths in India in 2025  
   <https://www.preventionweb.net/media/121065/download> ⚠ blocks automated checks (403), open in a browser
40. Reports - HeatWatch India  
   <https://www.heatwatch.in/reports/> ✓
41. Occupational Heat Stress Profiles in Selected Workplaces in India  
   <https://www.mdpi.com/1660-4601/13/1/89> ✓
42. Occupational Heat Stress Profiles in Selected Workplaces in India  
   <https://ideas.repec.org/a/gam/jijerp/v13y2015i1p89-d61435.html> ✓
43. (PDF) Quantifying the impact of heat stress on labour productivity in  
   <https://www.researchgate.net/publication/402818911_Quantifying_the_impact_of_heat_stress_on_labour_productivity_in_outdoor_workplaces_in_Southern_India_amid_a_changing_climate> ⚠ blocks automated checks (403), open in a browser
44. Quantifying the impact of heat stress on labour productivity in ... - PMC  
   <https://pmc.ncbi.nlm.nih.gov/articles/PMC13139379/> ✓
45. Occupational heat stress and Health implications - Naturland Academy  
   <https://academy.naturland.org/pluginfile.php/3944/mod_resource/content/14/2026_Occupational%20heat%20stress%20and%20health%20implications_VIDHYA%20VENUGOPAL.pdf> ✓
46. Perceived heat stress and health effects on construction workers  
   <https://pmc.ncbi.nlm.nih.gov/articles/PMC4765254/> ⚠ blocks automated checks (403), open in a browser
47. Extreme heat costing Indian workers billions in lost wages - IIED  
   <https://www.iied.org/extreme-heat-costing-indian-workers-billions-lost-wages> ✓
48. Heatwaves Impacting Labour Productivity - NEXT IAS  
   <https://www.nextias.com/ca/current-affairs/03-06-2025/heatwaves-labour-productivity-impact> ✓
49. Indian Worker Unions Push for Heat Protection in Labour Codes  
   <https://www.nextgengpost.com/news/india-heat-protection-labour-codes-worker-unions-demand-2026-gig-workers-construction> ✓
50. India's Heat Crisis and the Legislative Vacuum - Drishti IAS  
   <https://www.drishtiias.com/daily-updates/daily-news-analysis/india-heat-crisis-and-the-legislative-vacuum> ✓
51. Is Your Construction Site Ready For the October Heatwave?  
   <https://blog.cqra.com/heat-stress-construction-sites-india-safety-audit/> ✓
52. How Extreme Heat is Impacting India - CEEW  
   <https://www.ceew.in/sites/default/files/mapping-climate-risks-and-impacts-of-extreme-heatwave-disaster-in-indian-districts.pdf> ✓
53. Working on a warmer planet: The impact of heat stress on labour  
   <https://ruralindiaonline.org/library/resource/working-on-a-warmer-planet-the-impact-of-heat-stress-on-labour-productivity-and-decent-work> ✓
54. Workers groups are pushing for legal protections against deadly heat  
   <https://india.mongabay.com/2026/05/workers-groups-are-pushing-for-legal-protections-against-deadly-heat/> ⚠ blocks automated checks (403), open in a browser
55. Prioritizing Heat Mitigation Actions in Indian Cities  
   <https://documents1.worldbank.org/curated/en/099304410282418477/pdf/IDU14636d4df1ab37144601857917779c8690438.pdf> ✓
56. Rising heat poses growing risk to India's economy, jobs: World Bank  
   <https://www.business-standard.com/economy/news/rising-heat-poses-growing-risk-to-india-s-economy-jobs-world-bank-126073101312_1.html> ⚠ blocks automated checks (403), open in a browser
57. www.pib.gov.in  
   <https://www.pib.gov.in/PressReleasePage.aspx?PRID=2256186> ✓
58. www.pib.gov.in  
   <https://www.pib.gov.in/PressReleasePage.aspx?PRID=2256267> ✓
59. provisions for workers in labour codes  
   <https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2223852&lang=2&reg=48> ✓
60. Occupational Safety, Health & Working Conditions Code, 2020  
   <https://www.taxmann.com/post/blog/govt-notifies-enforcement-of-occupational-safety-health-working-conditions-code> ✓
61. New Labour Codes implemented in India | State wise Status - Lawrbit  
   <https://www.lawrbit.com/article/indias-new-labour-codes/> ⚠ blocks automated checks (403), open in a browser
62. Occupation Safety 2026 | PDF - Scribd  
   <https://www.scribd.com/document/1039801429/Occupation-Safety-2026> ✓
63. New Labour Code Implementation Date 2026: Guide & Checklists  
   <https://employmentlaw.lkslaw.com/guidance> ✓
64. Heat Resilience for Construction workers in Raipur - CEED India  
   <https://ceedindia.org/heat-resilience-for-construction-workers-in-raipur/> ✓
65. Heat Stress Monitors at Best Price in India - IndiaMART  
   <https://dir.indiamart.com/impcat/heat-stress-monitors.html> ⚠ blocks automated checks (429), open in a browser
66. HT30 Heat Stress WBGT Meter at ₹ 20500/piece - IndiaMART  
   <https://www.indiamart.com/proddetail/ht30-heat-stress-wbgt-meter-274387810> ⚠ blocks automated checks (429), open in a browser
67. HTC HD-01 Heat Stroke Meter at ₹ 2600/piece - IndiaMART  
   <https://www.indiamart.com/proddetail/htc-hd-01-heat-stroke-meter-2859436778> ⚠ blocks automated checks (429), open in a browser
68. HTC EMF-54 - Asiameters  
   <https://asiameters.com/product/htc-emf-54/> ✓
69. HEAT Stress Wbgt Globe Anemometer, For Industrial - IndiaMART  
   <https://www.indiamart.com/proddetail/heat-stress-wbgt-globe-anemometer-2853663040448.html> ⚠ blocks automated checks (429), open in a browser
70. Digital Heat Stress Monitoring at ₹ 710000/piece - IndiaMART  
   <https://www.indiamart.com/proddetail/digital-heat-stress-monitoring-2854251077812.html> ⚠ blocks automated checks (429), open in a browser
71. Fire-Boltt Smartwatches Under ₹5,000 - Smartprix  
   <https://www.smartprix.com/smartwatches/fire_boltt-brand/price-below_5000> ⚠ blocks automated checks (403), open in a browser
72. Fire Boltt SMART WATCHES Price List In India (November 2026)  
   <https://gadgetsnow.indiatimes.com/smartwatch/brand/Fire-Boltt-smartwatch-in-india> ⚠ blocks automated checks (403), open in a browser
73. Shop Fire Boltt Smart Watches Online Best Deals in India  
   <https://www.reliancedigital.in/collection/fire-boltt-smart-watches> ⚠ blocks automated checks (403), open in a browser
74. Workplace Heat Stress Prevention | Personalised Heat Safety | Your  
   <https://www.yourhealth-key.com/> ✓
75. IoT-enabled Solutions for Employee Health and Safety Watch by  
   <https://www.youtube.com/watch?v=tUuCU0mM9cM> ✓
76. IoT Based Worker Safety Monitoring Solution for All Industries  
   <https://psiborg.in/worker-safety-monitoring-solution/> ✓
77. Wearable Technologies for Worker Safety in Smart Factories  
   <https://admin.mantechpublications.com/index.php/JoAMST/issue/download/9198/10458> ✓
78. Biodata Bank, known for its heat watch CNRIA™️.  
   <https://biodatabank.co.jp/> ✓
79. Heatstroke Prevention Watch Canaria Plus 2025 Model  
   <https://www.indofuture.com/products/hm1020> ✓
80. Heat Stress Guidelines  
   <https://www.fcx.com/sites/fcx/files/documents/policies/heat-stress-guidelines.pdf> ✓
81. Heat Stress Risks for Construction Workers: What the Latest  
   <https://heatstress.com/blog/study-reveals-heat-stress-risks-for-construction-workers> ⚠ blocks automated checks (403), open in a browser
82. EHS Manpower and PPE Budget Proposal | PDF | Glove - Scribd  
   <https://www.scribd.com/document/841944346/Project-EHS-Budget> ✓
83. Effects of heat and personal protective equipment on thermal strain  
   <https://pmc.ncbi.nlm.nih.gov/articles/PMC10791845/> ✓
84. Data-driven estimation of core body temperature during physical  
   <https://pmc.ncbi.nlm.nih.gov/articles/PMC13328076/> ✓
85. A Comprehensive Review of Non-Invasive Core Body Temperature  
   <https://pmc.ncbi.nlm.nih.gov/articles/PMC12900156/> ✓
86. Validity and Reliability of Wearable Heat Stress Monitors ... - PubMed  
   <https://pubmed.ncbi.nlm.nih.gov/42613781/> ✓
87. Free-living core body temperature monitoring using a wrist-worn  
   <https://pmc.ncbi.nlm.nih.gov/articles/PMC10010220/> ⚠ blocks automated checks (403), open in a browser
88. Skin temperature adapted physiological strain index (aPSI) predicts  
   <https://pubmed.ncbi.nlm.nih.gov/40930133/> ✓
89. Physiology, Temperature Regulation - StatPearls - NCBI Bookshelf  
   <https://www.ncbi.nlm.nih.gov/sites/books/NBK507838/> ✓
90. Human temperature regulation under heat stress in health, disease  
   <https://pmc.ncbi.nlm.nih.gov/articles/PMC9394784/> ✓
91. Contact skin temperature measurements and associated effects of  
   <https://pubmed.ncbi.nlm.nih.gov/29870402/> ✓
92. Physiological Responses to Exercise in the Heat - NCBI - NIH  
   <https://www.ncbi.nlm.nih.gov/books/NBK236240/> ✓
93. Investigating Wearable Sensor Placement for Heat Risk Monitoring  
   <https://pubmed.ncbi.nlm.nih.gov/42590613/> ✓
94. Heat Hazards - The Synergist - AIHA  
   <https://publications.aiha.org/201604-heat-hazards> ✓
95. Individualized estimation of human core body temperature using  
   <https://pmc.ncbi.nlm.nih.gov/articles/PMC6032092/> ✓
96. Heat - Planning and Supervision  
   <https://www.osha.gov/heat-exposure/planning> ✓
97. Heat Stress and Monsoon Safety on Construction Sites  
   <https://healthsafetyindia.com/blog/heat-stress-monsoon-safety-construction> ✓
98. Heat exposure in construction: managing an emerging health and  
   <https://www.britsafe.in/safety-management-news/2026/heat-exposure-in-construction-managing-an-emerging-health-and-safety-risk> ✓
99. Construction Workers - HeatWatch India  
   <https://www.heatwatch.in/project/construction-workers/> ✓
100. extreme heat saps health and wages of India's poorest workers  
   <https://www.theguardian.com/environment/2026/jul/20/extreme-heat-india-outdoor-workers-poverty> ⚠ blocks automated checks (403), open in a browser
101. Canaria Plus 2026 Heat Stress Alert Watch Wearable Safety Monitor  
   <https://www.ebay.com/itm/237167113416> ⚠ blocks automated checks (403), open in a browser
102. HTC HD-01 Heat Stroke Meter, For Industrial - IndiaMART  
   <https://www.indiamart.com/proddetail/htc-hd-01-heat-stroke-meter-2857724274> ⚠ blocks automated checks (429), open in a browser
103. Buy HTC HD-01 Instruments Heat Stroke Meter Online At Best Price  
   <https://www.moglix.com/htc-hd-01-instruments-heat-stroke-meter/mp/msn8580zrjml92> ✓
104. About us - Your Health-Key  
   <https://www.yourhealth-key.com/about-us> ✓
105. Tata Communications India IoT Solutions- Employee Health and  
   <https://www.youtube.com/watch?v=1PuIg8al8uQ> ✓
106. IOT Safety Watch | Buy Smart Wearable Device For Healthcare  
   <https://iot.tatacommunications.com/product/safety-watch> ✓
107. Tata Communications says smart cities, manufacturing verticals  
   <https://telecom.economictimes.indiatimes.com/news/enterprise-services/tata-communications-says-smart-cities-manufacturing-verticals-driving-iot-biz-growth/105122005> ✓
108. Prioritising Business Continuity - Tata Group  
   <https://www.tata.com/newsroom/business/business-continuity-tata-communications-scdx> ✓
109. Human-centric IOT: A top priority for business success and branding  
   <https://www.tatacommunications.com/blog/human-centric-iot-for-business-success> ✓
110. Jarsh ActivCooling Polypropylene Copolymer Shell Polyster Yellow  
   <https://www.moglix.com/jarsh-activcooling-polypropylene-copolymer-shell-polyster-yellow-red-safety-helmet-with-inbuilt-battery-clear-visor-achyrcye/mp/msno5wn72xew51> ✓
111. Air Conditioned Safety Helmet at ₹ 14000/piece - IndiaMART  
   <https://www.indiamart.com/proddetail/air-conditioned-safety-helmet-2859272697591.html> ⚠ blocks automated checks (429), open in a browser
112. Jarsh ActivCooling Portable AC Helmet - For Forklift Operators  
   <https://www.indiamart.com/proddetail/jarsh-activcooling-portable-ac-helmet-for-forklift-operators-21795632748.html> ⚠ blocks automated checks (429), open in a browser
113. HEAD PROTECTION - Udyogi Ultra Pro 3000L Series Safety Helmet  
   <https://www.isagency.co.in/head-protection.html> ✓
114. Mission Zero - Tata Group  
   <https://www.tata.com/newsroom/business/tata-group-safety-zero-harm> ✓
115. Sci-fi to reality—Infrastructure to ride on smart solutions - Forbes India  
   <https://www.forbesindia.com/article/12th-anniversary-special/scifi-to-realityinfrastructure-to-ride-on-smart-solutions-cannot-ignore-environmental-impact-sn-subrahmanyan/68081/1> ✓
116. BAI Members Directory - Builder's Association of India (BAI)  
   <https://www.baionline.in/search> ✓
117. How Many General Contracting Companies Are in India? - DiscoLike  
   <https://discolike.com/company-stats/construction/india/general-contracting/> ✓
118. List Of General contractors in India - Rentech Digital  
   <https://rentechdigital.com/smartscraper/business-report-details/list-of-general-contractors-in-india> ✓
119. List of Top Construction Companies in India | PDF - Scribd  
   <https://www.scribd.com/document/503767549/List-of-Construction-Engineering-Company-in-India-With-ISIN-NO-and-Company-Code> ✓
120. L&T Annual Review 2026  
   <https://2025prodstorageaccount-eqdyc8g8hpccdfez.a02.azurefd.net/ltprod/media/md1o2koz/lt-annual-review-2026.pdf> ✓
121. Top 10 Largest Construction Companies in India 2026  
   <https://www.blackridgeresearch.com/blog/list-of-largest-top-construction-epc-companies-contractors-in-india> ✓
123. Construction Management Services in India | IMARC Engineering  
   <https://www.imarcengineering.com/services/construction-management-services> ✓
124. How equipment quality, durability and worker comfort shape  
   <https://www.manufacturingtodayindia.com/equipment-quality-durability> ⚠ blocks automated checks (403), open in a browser
125. 67 Project Hse Manager Job Vacancies In India - Naukri.com  
   <https://www.naukri.com/project-hse-manager-jobs-in-india> ✓
126. MODULE-1 (Introduction to Construction Project Management  
   <https://suk.edu.in/Faculty/public/content-files/1749459611_5e052a79320ad7f4f431.pdf> ✓
127. Safety jobs India | Michael Page  
   <https://www.michaelpage.co.in/jobs/safety/india> ✓
