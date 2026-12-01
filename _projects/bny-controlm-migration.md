---
title: Control-M Migration & Job Reliability
date: 2026-10-01
featured: true
category: professional
tags: [control-m, automation, powershell, scheduling, sre]
summary: "Migrating 600+ financial and database jobs to Control-M, then hardening them to run unattended."
role: "Migration coordinator & automation"
org: "BNY"
---

Moving financial-processing and database jobs from ESP and Windows Task Scheduler to Control-M, then making them run reliably unattended.

## The problem
Scheduled jobs drove financial processing and database operations. Migrating them meant keeping every job's behaviour intact: when and where it ran, what it depended on, which files it waited for, and how it recovered.

## My role
I led and coordinated migration work within a program covering **600+ scheduled jobs**, working with Scheduling, SRE, application and infrastructure teams.

## What I did
- Reviewed source schedules, commands, target hosts and agents, dependencies, file conditions, run windows, alerts and rerun behaviour
- Compared ESP and Control-M schedules and last-run data, and supported lower-environment and production cutover testing
- Worked on Linux and Windows agent setup for QA/Test and Production, and cleaned up obsolete non-production jobs
- **Hardening:** removed interactive `PAUSE` prompts that made batch jobs hang under Control-M
- **Security:** removed exposed credentials from **15 database-maintenance and update-statistics scripts**, moving them to a central configuration key and a standardized SQL/DTEXEC call pattern
- Investigated failed and long-running jobs, wrong schedules and file-watcher / file-transmission issues

## Stack
Control-M · ESP · Windows Task Scheduler · PowerShell · Windows Batch · Python · SQL Server · SSIS/DTEXEC · Linux
