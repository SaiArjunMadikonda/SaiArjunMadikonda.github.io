---
title: SQL Server Archival & Performance Engineering
date: 2026-09-01
featured: true
category: professional
tags: [sql server, performance, archival, deadlocks, data engineering]
summary: "Archival pipelines, a parallel 11-database design, and stored-procedure and deadlock tuning for SQL Server."
role: "Database engineer"
org: "BNY"
---

Keeping operational databases fast and lean: archival and retention pipelines, a parallel archival design, and stored-procedure and concurrency tuning in financial-processing workflows.

## Archival & retention
- Built and extended the SQL Server archive process: retention rules, archive-table configuration, new tables and schema issues
- Added **exception handling** so a primary-key exception no longer caused a table to be silently skipped, plus **failure alerts**
- Fixed an archival arithmetic-overflow issue and an archive-column mismatch
- Wrote a **schema-difference script** comparing primary and archive schemas during release preparation
- Worked on Optim archival and deletion performance, including PK/index changes and a restore proof of concept
- Contributed to a **parallel Control-M design across 11 databases** (one job per database), cutting an **~8-hour serial run toward ~1 hour** and saving **40+ hours per month**

## Performance & concurrency
- Tuned **30+ stored procedures** and investigated **25+ deadlock and blocking cases** in basket, order, trade, reconciliation and pricing workflows
- Configured **Extended Events** alerts for long-running queries in Test, UAT and Production
- Removed implicit conversions, rewrote a COALESCE-heavy query, and replaced scalar-function flows with stored-procedure logic
- Converted long Entity Framework queries for order and cash-in-lieu workflows into stored procedures, reviewed with the Orders team
- Applied case-specific concurrency fixes such as splitting `MERGE` logic and targeted `ROWLOCK`/`UPDLOCK` hints

## Stack
SQL Server · T-SQL · Extended Events · SSMS · SQL Sentry · DPA · Optim · Control-M · Liquibase
