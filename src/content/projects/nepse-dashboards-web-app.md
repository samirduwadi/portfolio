---
title: NEPSE Dashboards web app
summary: A web app where you query stock market data in SQL and turn the results into dashboards.
intro: "Write a query, make a chart and build a dashboard, all in the browser with nothing to install. Twelve ready-made templates cover the market, single stocks, dividends and more."
date: October 2026
tools: React, TypeScript, Vite, SQL, DuckDB in the browser, ECharts, Vercel
image: ../../assets/web_app_dashboard.jpg
imageAlt: "Market overview dashboard in the web app: the NEPSE index at 2,664.06, a 12-month chart, turnover, transactions, market capitalisation and market breadth for 28 October 2026."
gallery:
  - image: ../../assets/web_app_query.jpg
    alt: "Query page of the web app: a list of 22 tables, a five-line SQL query for one year of the NEPSE index, and its 234 result rows."
    caption: "A SQL query and its result, run in the browser"
live: https://nepse-dashboard-two.vercel.app/#/templates
liveNote: Demo on sample data ending 29 Oct 2026
order: 3
---

## The question

Can someone explore the data without installing anything or asking me for a file?

## What I built

An interface inspired by Dune, where a query, a chart and a dashboard are all built in the browser from a sample of the database.

The sample is 22 tables. The queries run on the visitor's own computer, so there is no database server to run or pay for.

## How I made it

I designed this app with the help of AI, and AI coding tools wrote the code. The data comes from my own pipeline, the [NEPSE Market Database](/projects/nepse-market-database/).

## Limits

This is a demo on sample data. The data ends on 29 Oct 2026.
