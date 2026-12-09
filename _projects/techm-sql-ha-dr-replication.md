---
title: SQL Server High Availability, Disaster Recovery & Replication
date: 2022-06-04
category: professional
tags: [sql server, log shipping, always on, replication, rubrik]
summary: "Key contributor to SQL Server availability and recovery: Log Shipping, Always On Availability Groups, snapshot and transactional replication, and backups with Rubrik, including recovery validation and DR activities."
role: "Data Analyst / Database Administrator (key contributor)"
org: "Tech Mahindra"
year_label: "Tech Mahindra tenure: 2020–2022 (individual workstream dates not specified)"
year_short: "2020–22"
diagrams:
  flow:
    caption: "Conceptual Log Shipping flow. It doesn't show the client's actual servers, configuration or recovery steps."
    rows:
      - [ { t: "Primary database", d: "production changes" }, { t: "Transaction log backup", d: "on a schedule" }, { t: "Copy to secondary", d: "backup files" }, { t: "Restore log on secondary", d: "in sequence" }, { t: "Secondary database", d: "ready for recovery" } ]
---

At Tech Mahindra I was a key contributor to **SQL Server availability, disaster recovery, replication and backups** across enterprise database environments: supporting database availability, monitoring data-protection processes, and taking part in recovery readiness.


{% include figure.html src="/assets/img/projects/tech-mahindra/hadr-concept.jpg" kind="ai" caption="Concept illustration of database resilience. The server environments and connections are symbolic." %}

## The problem

A server failure, storage problem, failed job or database issue can affect applications and downstream teams. Reliability depends on knowing how a secondary environment is maintained, whether backups complete and can actually be used, how data is distributed, and how issues are found and escalated.

## My role

- Implemented and supported SQL Server **Log Shipping**
- Configured and supported **Always On Availability Groups**
- Supported **Snapshot and Transactional Replication**, including monitoring and troubleshooting
- Worked with database **backups and recovery**, including **Rubrik**
- Took part in **recovery validation and disaster-recovery** activities
- Investigated database issues with application, infrastructure and support teams, and supported high-severity escalations when needed

## Conceptual workflow

{% include diagram.html id="flow" %}

## Log Shipping

Transaction log backups capture changes on the primary database. The backup files are copied to a secondary environment and restored in sequence. The team monitors the backup, copy and restore steps and investigates failures or delays. The actual recovery procedure depends on the environment and the backups available.

## Availability, replication and backups

**Always On Availability Groups** provide availability through configured replicas. **Transactional Replication** distributes changes, while **Snapshot Replication** distributes a snapshot of data for a configured use case. **Backups and restores** are a separate recovery mechanism. These capabilities aren't interchangeable: **replication doesn't replace a backup and recovery strategy.**

## Operational monitoring

The recovery questions that matter: did the backup, copy and restore steps complete? Is the secondary receiving the expected logs? Is replication healthy? How will the team validate a recovered database? My work connected SQL Server administration with application, infrastructure and production support.

{% include figure.html src="/assets/img/projects/tech-mahindra/hadr-recovery-timeline.jpg" kind="illustrative" caption="Fictional scenario: the last restored log is at 09:30 and an incident occurs at 09:40. If no later transaction log (including a tail-log backup) can be recovered, changes in that interval may need recovery. These are not Tech Mahindra measurements." %}

## Outcome

The work supported database availability and recovery readiness. My part included:

- Implementing and supporting Log Shipping, and configuring and supporting Always On Availability Groups
- Supporting snapshot and transactional replication, including monitoring and troubleshooting
- Working with backups and recovery processes, including Rubrik, and participating in recovery validation and DR activities
- Investigating database issues with application, infrastructure and support teams, and supporting high-severity escalation when needed

## Stack

SQL Server · Log Shipping · Always On Availability Groups · Snapshot and Transactional Replication · backups and restores · Rubrik
