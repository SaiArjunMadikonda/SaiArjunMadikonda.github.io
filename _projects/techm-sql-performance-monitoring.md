---
title: SQL Server Performance Monitoring & Health-Check Automation
date: 2022-06-02
category: professional
tags: [sql server, performance tuning, monitoring, sql sentry, vbscript]
summary: "Key contributor to SQL Server performance monitoring and health checks: slow-query investigation, execution plans and index analysis, maintenance, SQL Sentry, DPA and SolarWinds, and a VBScript daily health-check report."
role: "Data Analyst / Database Administrator (key contributor)"
org: "Tech Mahindra"
year_label: "Tech Mahindra tenure: 2020–2022 (individual workstream dates not specified)"
year_short: "2020–22"
diagrams:
  flow:
    caption: "Conceptual performance investigation. Individual incidents can follow different steps."
    rows:
      - [ { t: "Identify symptom", d: "what is slow, and when" }, { t: "Review monitoring", d: "SQL Sentry, DPA, SolarWinds" }, { t: "Analyze query & plan", d: "SSMS, execution plans" }, { t: "Investigate indexes & resources", d: "missing, unused, duplicate" }, { t: "Validate & monitor", d: "confirm the change" } ]
---

At Tech Mahindra I was a key contributor to **SQL Server performance monitoring, database health checks and operational troubleshooting**: slow-running queries, execution plans and indexes, monitoring and recurring maintenance. I also automated a **daily health-check report in VBScript**.


{% include figure.html src="/assets/img/projects/tech-mahindra/performance-concept.jpg" kind="ai" caption="Concept illustration of database monitoring. The charts don't show actual performance data or monitoring output." %}

## The problem

Database performance problems affect applications, reports and operational processes. A slow query might come down to the query itself, its execution plan, indexing, resource pressure or something else. Teams also need a repeatable way to monitor health, capacity, storage and maintenance.

## My role

- Investigated **slow-running SQL queries** and database performance issues
- Reviewed **execution plans** and analyzed **missing, unused and duplicate indexes**
- Supported index and statistics maintenance, **DBCC**, capacity checks and storage monitoring
- Used **SQL Sentry, Database Performance Analyzer, SolarWinds and SSMS** for monitoring and investigation
- Automated **daily health-check reporting with VBScript**
- Worked with other teams when database issues affected applications

## Conceptual workflow

{% include diagram.html id="flow" %}

## From symptom to evidence

An investigation starts by pinning down what is slow and when. Monitoring data shows how the database and its resources are behaving. Query text and execution plans then show how SQL Server is actually processing the workload.

## Indexes and maintenance

Index and statistics analysis is part of evaluating a query or workload. An index recommendation has to be weighed against the real workload and its trade-offs, not applied automatically. DBCC, capacity, storage and health checks support wider operations.

## Daily health-check automation

Recurring checks help a team review its database environments the same way every day. I automated **daily health-check reporting using VBScript** to support that kind of routine review.

{% include figure.html src="/assets/img/projects/tech-mahindra/performance-example-chart.jpg" kind="illustrative" caption="Fictional example values: how a before-and-after comparison could be presented. 120 and 75 seconds are not measured Tech Mahindra results; real results need comparable workloads, data, conditions and repeated runs." %}

## Outcome

The work supported a more consistent approach to SQL Server monitoring. My part included:

- Investigating slow-running queries using monitoring data, execution plans and index analysis
- Supporting index and statistics maintenance, DBCC, capacity checks and storage monitoring
- Automating daily health-check reporting using VBScript
- Working with other teams when database issues affected applications

## Stack

SQL Server · T-SQL · SSMS · SQL Sentry · Database Performance Analyzer · SolarWinds · VBScript · DBCC
