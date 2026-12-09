---
title: SQL Server Data Lifecycle, Security & Data Movement
date: 2022-06-01
category: professional
tags: [sql server, ssis, partitioning, tde, cdc]
summary: "Key contributor to SQL Server data management: SSIS data movement, table partitioning and archiving, Transparent Data Encryption, and Change Data Capture and Change Tracking."
role: "Data Analyst / Database Administrator (key contributor)"
org: "Tech Mahindra"
year_label: "Tech Mahindra tenure: 2020–2022 (individual workstream dates not specified)"
year_short: "2020–22"
diagrams:
  flow:
    caption: "Conceptual data lifecycle. It doesn't imply that every listed technology was connected in one production workflow."
    rows:
      - [ { t: "Source data", d: "operational tables" }, { t: "Data movement", d: "SSIS packages" }, { t: "Operational / reporting tables", d: "partitioned where needed" }, { t: "Retention & archival", d: "per requirements" }, { t: "Historical data access", d: "protected at rest" } ]
---

At Tech Mahindra I was a key contributor to **SQL Server data management**: moving data with **SSIS**, keeping large tables manageable with **partitioning and archiving**, protecting data at rest with **Transparent Data Encryption**, and tracking changes for downstream processes with **Change Data Capture and Change Tracking**.


{% include figure.html src="/assets/img/projects/tech-mahindra/lifecycle-concept.jpg" kind="ai" caption="Concept illustration of data management, archival and protection. It isn't a production architecture." %}

## The problem

Organizations need to manage how data moves, how growing tables are maintained, how older data is retained, how stored information is protected, and how changes are identified for downstream processes. Each of these needs its own operational controls.

## My role

- Built and maintained **SSIS packages** for data movement and integration
- Worked on **table partitioning and archival**
- Implemented and supported **Transparent Data Encryption (TDE)**
- Worked with **Change Data Capture (CDC) and Change Tracking (CT)**
- Supported database maintenance and troubleshooting, and coordinated database changes with other teams

## Conceptual workflow

{% include diagram.html id="flow" %}

## Data movement with SSIS

SSIS moves and prepares data between sources and destinations. My work included building and maintaining packages and supporting data integration. The [healthcare reporting case study](/projects/techm-healthcare-reporting) covers one business context for this SSIS work, so the two pages describe overlapping skills rather than separate implementations.

## Partitioning and archiving

**Partitioning** organizes a table or index by a defined partitioning scheme. **Archiving** moves or retains selected data according to organizational requirements. They're different capabilities: partitioning on its own doesn't archive anything.

## Transparent Data Encryption

**TDE** protects SQL Server database and log files at rest. It's one layer of protection. Access controls, key and certificate management, backups and encryption in transit cover other needs.

## Change Data Capture and Change Tracking

**Change Data Capture** records information about changes for downstream processes to consume. **Change Tracking** identifies which rows changed, so a process can work out what to synchronize.

{% include figure.html src="/assets/img/projects/tech-mahindra/lifecycle-capabilities.jpg" kind="diagram" caption="Conceptual comparison of what partitioning, archiving, TDE, CDC and Change Tracking are for, and where each one stops. Not a complete inventory of any particular system, and not a claim that all were part of one pipeline." %}

## Outcome

- SSIS packages built and maintained for data movement and integration
- Partitioning and archiving applied to growing tables, in line with retention requirements
- TDE implemented and supported to protect database and log files at rest
- CDC and Change Tracking set up so downstream processes could identify changed data

## Stack

SQL Server · T-SQL · SSIS · table partitioning · archiving · Transparent Data Encryption · Change Data Capture · Change Tracking
