---
title: SQL Server Performance Monitoring & Health-Check Automation
date: 2022-06-02
category: professional
tags: [sql server, performance tuning, monitoring, sql sentry, vbscript]
summary: "Key contributor to SQL Server performance monitoring and health checks: slow-query investigation, execution plans and index analysis, maintenance, SQL Sentry, DPA and SolarWinds, and a VBScript daily health-check report."
role: "Data Analyst / Database Administrator (key contributor)"
org: "Tech Mahindra"
diagrams:
  flow:
    caption: "Conceptual performance investigation. Individual incidents can follow different steps."
    rows:
      - [ { t: "Identify symptom", d: "what is slow, and when" }, { t: "Review monitoring", d: "SQL Sentry, DPA, SolarWinds" }, { t: "Analyze query & plan", d: "SSMS, execution plans" }, { t: "Investigate indexes & resources", d: "missing, unused, duplicate" }, { t: "Validate & monitor", d: "confirm the change" } ]
---

I played a key role in **SQL Server performance monitoring, database health checks and the investigation of operational issues**. That covered slow-running queries, execution plans and indexes, monitoring and recurring maintenance. I also worked on a **VBScript-based daily health-check report**.

*Tech Mahindra, Hyderabad · June 2020 – July 2022. Client names, exact workstream dates and measured results are intentionally left out.*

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

Recurring checks help teams review database environments consistently. I worked on a **VBScript daily health report** to support that. The specific checks in the original report aren't listed here, and I don't claim time savings from it.

{% include figure.html src="/assets/img/projects/tech-mahindra/performance-example-chart.jpg" kind="illustrative" caption="Fictional example values: how a before-and-after comparison could be presented. 120 and 75 seconds are not measured Tech Mahindra results; real results need comparable workloads, data, conditions and repeated runs." %}

## Outcome

The work supported a more consistent approach to SQL Server monitoring, and strengthened my experience with query investigation, database maintenance and operational troubleshooting.

## Stack

SQL Server · T-SQL · SSMS · SQL Sentry · Database Performance Analyzer · SolarWinds · VBScript · DBCC
