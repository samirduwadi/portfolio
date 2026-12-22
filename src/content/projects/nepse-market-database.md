---
title: NEPSE Market Database
summary: A data pipeline that collects, checks and publishes Nepal Stock Exchange data after every trading day.
intro: "It holds every trade since May 2014, more than 100 million of them, and daily prices back to 1995. A day is marked complete only when its totals match at least two independently reported figures."
date: Started September 2026, ongoing
tools: Python, Polars, DuckDB, Parquet, MotherDuck, Backblaze B2, GitHub Actions, pytest
code: https://github.com/samirduwadi/Nepse-DB
order: 2
---

## The question

No single NEPSE source is complete or always right. How do you build one dataset you can trust?

## What I built

- A record of every trade since May 2014 (more than 100 million) and daily prices back to 1995.
- A merge step that combines overlapping sources and logs every mismatch.
- A daily job that runs by itself after the market closes and sends an alert if it fails.

## A problem I solved

Sources disagree with each other. A day is only marked complete when its trade count and turnover match at least two independently reported totals. Rows that fail a check are kept in a separate file with the reason, so nothing disappears silently.

## Limits

Some recent bonus share adjustments can arrive late. This is a known fix on the to-do list.
