---
title: Healthcare Data Integration & Operational Reporting
date: 2022-06-05
category: professional
tags: [sql server, t-sql, ssis, reporting, data validation]
summary: "Key contributor to data integration and operational reporting for a multi-hospital healthcare client: SQL Server and T-SQL data preparation, SSIS data movement, and validation of reports against source data."
role: "Data Analyst / Database Administrator (key contributor)"
org: "Tech Mahindra"
year_label: "Tech Mahindra tenure: 2020–2022 (individual workstream dates not specified)"
year_short: "2020–22"
diagrams:
  flow:
    caption: "Conceptual reporting flow. The exact source systems, transformations, tools and connections aren't confirmed."
    rows:
      - [ { t: "Healthcare source systems", d: "operational data" }, { t: "SSIS data movement", d: "integration packages" }, { t: "SQL Server reporting data", d: "prepared with T-SQL" }, { t: "Reports & dashboards", d: "consistent definitions" }, { t: "Operational users", d: "review and feedback" } ]
---

At Tech Mahindra I was a key contributor to **data integration and operational reporting for a multi-hospital healthcare client**. I prepared and retrieved reporting data with SQL Server and T-SQL, developed and supported SSIS packages for data movement, worked with users and team members to understand reporting needs and data definitions, and supported checks between source data and report outputs. The client's details are kept confidential.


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

**What makes a package dependable:** a clear source, a defined transformation, a known destination for the reporting data, a way to spot a failed or incomplete run, and a check that the result is right.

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

The work supported a more structured approach to data movement, operational reporting and validation. In practice that meant:

- Preparing and retrieving reporting data with SQL Server and T-SQL, and supporting the SSIS packages that moved it
- Supporting checks between source data and report outputs, and investigating discrepancies
- Working with users and team members to understand reporting needs and data definitions
- Investigating data-process and database issues with application, infrastructure and support teams

## Stack

SQL Server · T-SQL · SSIS · reporting · data validation and reconciliation
