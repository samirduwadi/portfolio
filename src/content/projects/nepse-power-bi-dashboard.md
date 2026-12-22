---
title: NEPSE Power BI Dashboard
summary: A 4-page Power BI report on 10 years of Nepal Stock Exchange data.
intro: "Pick any trading day and see what the market did, which sectors led and how one stock compared. While checking the numbers, I found and corrected a false 16.85% one-day price fall caused by a bonus share issue."
date: December 2026
tools: Power BI, DAX, Power Query
image: ../../assets/1_market_overview.jpg
imageAlt: "Market Overview page of the Power BI report: a written market summary, key figures, a weekly candlestick chart of the NEPSE index, sector changes, and the top five gainers and losers on 15 December 2026."
gallery:
  - image: ../../assets/2_sector_performance.jpg
    alt: "Sector Performance page of the Power BI report."
    caption: "Sector Performance: which sectors led and where the money went"
  - image: ../../assets/3_stock_analysis.jpg
    alt: "Stock Analysis page of the Power BI report."
    caption: "Stock Analysis: one stock compared with the market"
  - image: ../../assets/4_market_history.jpg
    alt: "Market History page of the Power BI report."
    caption: "Market History: how NEPSE got here"
code: https://github.com/samirduwadi/nepse-power-bi-dashboard
featured: true
order: 1
---

## The question

What happened in the market on any given day, which sectors led, how did one stock compare, and how did NEPSE get here?

## What I built

- A star schema with 447,421 price rows and 36,733 index rows, covering 6 Oct 2016 to 15 Dec 2026.
- Two controls, a date and a look-back period, that move three of the pages to any trading day in the data.
- Written summaries that update themselves when the date changes.

## A problem I solved

The report showed one stock, GVL, falling 16.85% in a day. The company had issued 20% bonus shares, so the exchange had lowered the reference price, and my data had not adjusted for it. The real move was -0.22%. I corrected it, found a second stock with the same problem, and documented both.

## What the data shows

- NEPSE reached 2.9 times its March 2019 level at its August 2021 peak of 3,198, then fell 43% by September 2022.
- Hydro Power took 49% of turnover in the year to 15 Dec 2026, but its index rose only 5.5%. Commercial Banks took 11% and rose 18.9%.
- On 15 Dec 2026, only 49 of 258 stocks (19%) were above their 200-day average.

## Limits

Dividends are not included. Turnover is missing for about 3% of rows from 2017 to 2021. The report needs the free Power BI Desktop app to open.
