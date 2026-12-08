---
title: Database Recovery Time Machine (PostgreSQL PITR Lab)
date: 2026-11-30
featured: true
category: personal
tags: [postgresql, pitr, pgbackrest, docker, python, fastapi, sre]
summary: "A reproducible PostgreSQL point-in-time recovery drill with pre-checks, isolated restore, verification and RTO/RPO reporting."
role: "Author"
links:
  - { label: "GitHub repository", url: "https://github.com/SaiArjunMadikonda/DRS-Database-recovery-system-", icon: "fab fa-github" }
---

A lab that demonstrates **PostgreSQL point-in-time recovery** end to end. A demo database suffers a controlled accidental deletion. The lab restores a copy to just before it in a **separate, disposable instance**, verifies the recovered rows, and reports what came back and how long it took. The scenario setup itself creates and deletes the fictional demo records on the primary; the **recovery drill never writes to that original database**. It restores only to the isolated destination.


## Why I built it
At work I led an application-level point-in-time recovery initiative for a financial application, built on transaction capture and replay. This lab is separate and independent: it demonstrates **database-native** recovery with PostgreSQL backups and WAL, so the full workflow can be shown and tested in the open. It isn't evidence of how the BNY system works.

## How it works
1. **Scenario.** 100 orders are created, a pgBackRest base backup runs, more orders arrive, then **40 orders are accidentally deleted**. Each event is forced into its own WAL segment and recorded in a ledger.
2. **Pre-check.** It validates the recovery target (timezone-qualified, not in the future, after a finished backup). It confirms every WAL segment needed is in the archive and that the destination is an allow-listed, isolated instance. The drill doesn't write to the original database during the restore.
3. **Restore.** A fresh container and volume run `pgbackrest restore --type=time`. PostgreSQL replays WAL up to the target and promotes.
4. **Verify.** It compares restored order IDs with the ledger: deleted rows are back, later rows are absent, the copy is on a new timeline and shares the original's system identifier.
5. **Report.** It records the target, the backup used, measured drill time against the **RTO** objective, the data-loss window against the **RPO** objective, excluded changes and the relevant PostgreSQL log lines.

## Controlled failures
You can hide a WAL segment to watch the pre-check catch the gap, or force the attempt and see PostgreSQL stop short of the target. Invalid targets, targets before the backup, and the original database as destination are all refused with an explanation.

## Stack
PostgreSQL 16 · pgBackRest · Docker Compose · Python · FastAPI · JavaScript dashboard · pytest · GitHub Actions CI
