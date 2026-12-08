---
title: Healthcare Data Integration & Operational Reporting
date: 2022-06-05
category: professional
tags: [sql server, t-sql, ssis, reporting, data validation]
summary: "Key contributor to data integration and operational reporting for a multi-hospital healthcare client: SQL Server and T-SQL data preparation, SSIS data movement, and validation of reports against source data."
role: "Data Analyst / Database Administrator (key contributor)"
org: "Tech Mahindra"
diagrams:
  flow:
    caption: "Conceptual reporting flow. The exact source systems, transformations, tools and connections aren't confirmed."
    rows:
      - [ { t: "Healthcare source systems", d: "operational data" }, { t: "SSIS data movement", d: "integration packages" }, { t: "SQL Server reporting data", d: "prepared with T-SQL" }, { t: "Reports & dashboards", d: "consistent definitions" }, { t: "Operational users", d: "review and feedback" } ]
---

I played a key role in **data integration and operational reporting for a multi-hospital healthcare client**. The work combined SQL Server database support with data preparation and reporting, helping users reach operational information through consistent reporting processes.

*Tech Mahindra, Hyderabad · June 2020 – July 2022. Client names, exact workstream dates and measured results are intentionally left out.*

{% include figure.html src="/assets/img/projects/tech-mahindra/healthcare-concept.jpg" kind="ai" caption="Concept illustration of multi-hospital data flowing into reporting. The facilities, charts and flow are symbolic. They don't represent actual hospital counts, patient data or system architecture." %}

## The problem

Healthcare operations depend on information from many systems and activities. When reporting draws on several sources, teams need a reliable way to bring the information together, apply consistent definitions, and check that the outputs reflect the underlying data. That takes an understanding of both the technical data and the people who use the reports.

## My role

- Worked with **SQL Server and T-SQL** to prepare and retrieve data for operational reporting
- Developed and supported **SSIS packages** for data movement and integration
- Contributed to reporting and analytics for the healthcare client
- Worked with users and team members to understand reporting needs and data definitions
- Supported **checks between source data and report outputs** and investigated discrepancies
- Investigated issues affecting data processes and database environments, working with application, infrastructure and support teams

## Conceptual workflow

{% include diagram.html id="flow" %}

## Preparing and moving data

I worked with SQL Server data used for reporting and supported the SQL processes needed to retrieve and organize it. SSIS packages handled data movement and integration; I developed and maintained packages and investigated issues affecting those processes.

**How I'd explain a package:** what the source is, what movement or transformation it performs, where the reporting data lands, how a failed or incomplete run is detected, and how the result is validated.

## Validation and reconciliation

A report is useful only when its numbers can be explained. I supported validation and reconciliation by comparing report information with source data, and working with the team to investigate any discrepancy. The questions to ask: do the reporting period and definitions match, did processing complete, and are missing or duplicated records affecting the output?

## Illustrative SQL

The query below is **fictional** SQL Server code, not a query from the healthcare client. It assumes each row in `DemoOperationalEvents` is one event, and shows grouping events by facility and month. It isn't a verified client metric.

```sql
SELECT facility_id,
       DATEFROMPARTS(YEAR(event_date), MONTH(event_date), 1) AS report_month,
       COUNT_BIG(*) AS event_count
FROM dbo.DemoOperationalEvents
GROUP BY facility_id,
         DATEFROMPARTS(YEAR(event_date), MONTH(event_date), 1)
ORDER BY facility_id, report_month;
```

{% include figure.html src="/assets/img/projects/tech-mahindra/healthcare-example-chart.jpg" kind="illustrative" caption="Fictional example data: how a reporting page might compare activity over time. These monthly event counts are invented. They don't represent the client, patient counts or measured results." %}

## How this differs from my Health Insurance Dashboard

This was **professional work for a healthcare client** at Tech Mahindra. My [Health Insurance Dashboard](/projects/health-insurance) is a separate **academic** project at the University of Maryland. The two share skills (SQL, data validation, reporting) but are different pieces of work.

## Outcome

The work supported a more structured approach to data movement, operational reporting and validation, across database development, SSIS, reporting and operational support.

## Stack

SQL Server · T-SQL · SSIS · reporting · data validation and reconciliation
