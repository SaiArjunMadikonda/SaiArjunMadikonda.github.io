---
title: Experience
layout: page
eyebrow: Career
lead: Five-plus years across platform engineering, DevOps, SRE and database development, most recently on the SRE team for an ETF and fund-processing platform at BNY.
permalink: /experience/
weight: 2
---

### BNY, New York, USA
#### Software & Platform Engineer, SRE team (ETF / Fund Processing platform) | Jan 2024 – Present

I'm part of the SRE team for an ETF and fund-processing platform that covers basket operations, pricing, pre- and post-order processing, shared services and reporting. The platform has roughly 45–50 microservices and 100+ repositories across Development, Test, UAT, Load, Automation and Production.

**Release management & UAT**
- Release owner and primary UAT contact for **nine engineering pods**. I coordinated **12 monthly releases and 5+ hotfixes**, covering sequencing, blockers, technology freezes and post-release stabilization.
- Prepare and support Test, UAT, Load and Automation environments. I compared Load against UAT configuration to close readiness gaps and support QA with SQL-based data validation.
- Create, protect and merge monthly release branches across repositories, and help teams resolve integration conflicts.

**GitLab CI/CD & developer support**
- Set up repositories and GitLab pipelines for **20+ services and interfaces** (Java, .NET and UI), plus daily Test deployments and Load/Automation enablement.
- Troubleshoot developer-reported pipeline failures from the actual job output: code, dependency, configuration, environment, access or infrastructure. I then work with the owning team on the fix and verify the rerun.
- Work with GitLab CI YAML, shared templates, Maven/POM, Docker builds, Sonar quality gates and compliance stages. PowerShell drives deployment and operational automation.

**Database delivery with Liquibase**
- Built and supported Liquibase pipelines for SQL Server and Oracle DDL/DML across **30+ microservices**, including environment-specific schema configuration and repointing pipelines to a new SQL Server across Dev, Test and UAT.

**Control-M migration & job reliability**
- Coordinated migration work in a program moving **600+ scheduled jobs** from ESP and Windows Task Scheduler to Control-M. This covered schedules, dependencies, agents, file conditions, schedule comparison and production cutover.
- Hardened scheduled operations. I removed interactive prompts that made batch jobs hang under Control-M, and took exposed credentials out of **15 database-maintenance scripts** in favour of a central configuration key.

**Archival, retention & SQL Server performance**
- Built and extended SQL Server archival and retention processes, adding exception handling so one table's failure no longer skips the run, failure alerts, and a primary-vs-archive schema-difference check for releases.
- Contributed to a parallel Control-M archival design across **11 databases**, cutting an **~8-hour serial run toward ~1 hour** and saving **40+ hours per month**.
- Tuned **30+ stored procedures** and investigated **25+ deadlock and blocking cases** in basket, order, pricing and reconciliation workflows. I used Extended Events alerts, execution plans and concurrency fixes, and converted long Entity Framework queries to stored procedures.

**Resilience, modernization & security**
- Worked with another engineer on a **point-in-time recovery** capability for an ETF basket application with **15 modules**. Timestamped transaction capture in AWS S3, a REST API and replay cut potential data-loss exposure from **up to 24 hours to near real time**.
- Contributed to an enterprise-wide domain and configuration migration: **100+ merge requests across 50+ repositories**, covering routes, service URLs, scheduler agents, MQ and build configuration.
- Upgraded Java/Spring Boot services (Java 17 → 21 → 25, Spring Boot 4.1, JUnit 5/Mockito 5) and .NET libraries (.NET 8 → 10). I also worked through **26 application-security remediation items** (Veracode SAST/SCA, log injection, CORS, dependency updates).

**Production support**
- L1 investigation and escalation contact for Production, UAT and Test incidents. I trace failures across Splunk and OpenShift logs, pipelines, Control-M jobs and SQL Server diagnostics, then coordinate fixes with the responsible teams.

**AI-assisted engineering**
- Tested an **MCP integration** that gives an AI coding agent access to GitLab and Jira, checking its explanations of failed pipelines against the real job logs.
- Contributed to a **Git + Jira knowledge service**: engineering records in SQL Server, refreshed daily via Control-M and served as retrieval-augmented context to an LLM.
- Wrote Python tests using historical merge requests for an **LLM-assisted merge-request risk assessment** adopted by **100+ engineers across 127 repositories**.

#### Database & DevOps Engineer Intern | Jun 2023 – Dec 2023
- Investigated query and resource usage, supported database operations, archival and monitoring, and supported development and testing teams.

---

### Tech Mahindra, Hyderabad, India
#### Database Developer | Nov 2020 – Jun 2022
- Led a SQL Server 2016 migration proof-of-concept and evaluated SQL Server 2019 for enterprise readiness
- Implemented SQL Server Log Shipping for disaster recovery, plus Transactional and Snapshot Replication
- Designed table partitioning and archiving; implemented Transparent Data Encryption
- Built and maintained SSIS packages; implemented Change Data Capture and Change Tracking
- Tuned slow queries using execution plans; managed missing, unused and duplicate indexes
- Automated daily health-check reports with VBScript; monitored with SQL Sentry and SolarWinds
- Managed backups (including Rubrik), patching, storage capacity and on-call DBA support, and worked with Microsoft support on high-severity issues
