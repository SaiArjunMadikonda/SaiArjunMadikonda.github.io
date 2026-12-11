---
title: SQL Server Archival & Performance Engineering
date: 2026-09-01
featured: true
category: professional
tags: [sql server, archival, performance tuning, deadlocks, control-m]
summary: "Led SQL Server archival and performance work: retention configuration, a schema-comparison utility, a parallel archive design across 11 databases, and stored-procedure, blocking and deadlock investigation."
role: "Project lead and database engineer"
org: "BNY"
year_label: "BNY, 2023–present (individual project dates not specified)"
year_short: "2023–now"
highlights:
  - { value: "11", label: "databases in the parallel archival design" }
  - { value: "~8h → ~1h", label: "serial run vs parallel design target (not yet measured)" }
  - { value: "30+", label: "stored procedures tuned" }
  - { value: "25+", label: "blocking / deadlock cases investigated" }
diagrams:
  arch:
    caption: "Conceptual archival architecture. Selection, verification and deletion mechanisms vary by application."
    rows:
      - [ { t: "Operational data", d: "SQL Server databases" }, { t: "Archive selection", d: "Retention / eligibility" }, { t: "Archive storage", d: "Archive database / Optim" } ]
      - [ { t: "Scheduler", d: "Control-M + scripts" }, { t: "Checks & alerts", d: "Schema, errors, logs" }, { t: "Engineering review", d: "Support and recovery" } ]
  fanout:
    type: fanout
    caption: "The parallel design: one independent Control-M job per database instead of one long serial chain."
    root: { t: "Control-M orchestration", d: "independent job definitions" }
    nodes:
      - { t: "Database 1", d: "archive work" }
      - { t: "Database 2", d: "archive work" }
      - { t: "Database 3", d: "archive work" }
      - { t: "…", d: "" }
      - { t: "Database 11", d: "archive work" }
    note: "Parallelism is bounded by I/O, CPU, locking, live workload and any ordering dependencies."
  runtime:
    type: compare
    caption: "Archive window: the serial baseline vs the design target. The one-hour figure is a target, not a measured post-change result."
    bars:
      - { label: "Serial baseline", value: "~8 h", pct: 100, tone: base }
      - { label: "Parallel design target", value: "~1 h target", pct: 12.5, tone: target }
  tuning:
    caption: "The performance workflow I follow: start from a symptom and evidence, not a predetermined hint or index."
    rows:
      - [ { t: "1. Define symptom", d: "what, when, where" }, { t: "2. Gather evidence", d: "plans, waits, blocking" }, { t: "3. Hypothesis", d: "scans, joins, conversions" } ]
      - [ { t: "4. Targeted change", d: "rewrite, index, types" }, { t: "5. Validate", d: "correctness + resources" }, { t: "6. Monitor", d: "regressions, volume" } ]
---

The ETF and fund-processing platform had two competing needs. Historical records need a controlled lifecycle, and active transaction processing needs predictable database performance. I led work across both: **archival and retention** on one side, **SQL performance and concurrency** on the other, coordinating with database, scheduling and application teams.

## What I worked on

- Configured and supported SQL Server **archival and retention workflows**, including table onboarding, exception handling and failure investigation
- Built a **schema-comparison utility** to catch differences between primary and archive databases during release preparation
- Worked on a **parallel archive design** in Control-M covering **11 databases**, one job per database
- Investigated **stored procedures, slow queries, blocking and deadlocks** using database evidence and monitoring tools
- Worked on Optim archival and deletion performance, and an archive-restore proof of concept

## Archival architecture

{% include diagram.html id="arch" %}

The controls I care about most:
- Understand retention rules and dependencies before selecting data
- Check that source and archive structures are compatible: columns, data types and keys
- Surface errors to the right owner, rather than treating skipped work as success
- Verify archive results with the agreed checks before any permitted source cleanup
- Keep the restore or retrieval path understandable for the teams that own historical data

## Moving beyond serial execution

The archive window ran as one long serial chain of roughly **8 hours**. The design I worked on split it by database, giving each of the 11 databases **its own Control-M job** so independent work could run in parallel.

{% include diagram.html id="fanout" %}

{% include diagram.html id="runtime" %}

The target was to shrink the whole window from **~8 hours toward ~1 hour**. Running more jobs at once isn't automatically faster: contention can make individual databases slower. So I'd measure the outcome over repeated, comparable runs, recording volume, overlap, resource use and any partial failures, not just elapsed time.

**Design questions we had to answer:** which jobs can run at the same time, what limits stop contention with production, how one database's failure affects the rest, and what evidence is needed before retrying a failed job.

## Correctness before speed

| Work area | What it involved |
|---|---|
| Table onboarding | Configuring archive objects and retention for selected operational tables |
| Schema comparison | Comparing source and archive structures before release to catch incompatible or missing columns |
| Primary-key exceptions | Fixing a case where an exception silently skipped a table, and adding handling and alerting |
| Type / column issues | Investigating an arithmetic overflow and an archive-column mismatch |
| Failure visibility | Error handling and alerts so operations teams can investigate failed or skipped work |

**How I investigate an archive failure:** identify the table and run, read the actual error, compare source and archive metadata, work out whether processing partially succeeded, coordinate a fix with the owner, rerun only once recovery conditions are understood, then validate the data.

## Performance engineering

{% include diagram.html id="tuning" %}

The work history describes long-running-query alerts with **Extended Events**, removing implicit conversions, refactoring queries, and moving some function-heavy and ORM-heavy flows into stored procedures. The tools I used were SSMS, SQL Sentry, Database Performance Analyzer and Extended Events.

## Blocking and deadlocks

Blocking is one session waiting on a resource another holds. A deadlock is a cycle where neither can proceed, so SQL Server picks a victim and rolls it back. Similar symptoms can have different causes, so I work from evidence:

| Evidence | What I look for |
|---|---|
| Application symptom | Which workflow, when, and is it repeatable? |
| Deadlock graph | Sessions, resources, lock modes and the cycle |
| Transaction behaviour | Statement order, transaction scope and how long locks are held |
| Plans / indexing | Access patterns that widen the rows or time involved |
| Recent changes | Code, schema, release and data-volume changes |

The records mention case-specific fixes such as **splitting `MERGE` logic** and targeted `ROWLOCK`/`UPDLOCK` hints. Neither is a general cure: the wrong hint can make things worse, so every change is validated for correctness and concurrency under realistic load.

## A note on recovery

Archival isn't a backup, and a faster archive doesn't prove data can be retrieved. Archive verification, restore procedures and backup controls each serve a different purpose, which is why the Optim restore proof of concept was its own piece of work.

## Stack

SQL Server · T-SQL · Extended Events · SSMS · SQL Sentry · Database Performance Analyzer · Optim · Control-M · PowerShell
