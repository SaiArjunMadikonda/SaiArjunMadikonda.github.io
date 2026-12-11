---
title: Point-in-Time Recovery for an ETF Basket Application
date: 2026-08-01
featured: true
category: professional
tags: [disaster recovery, aws s3, python, react, rest api]
summary: "Led a two-engineer recovery initiative: timestamped transaction capture to Amazon S3, plus an API, React dashboard and replay workflow for recovering a selected window of business activity."
role: "Project lead, built with another engineer"
org: "BNY"
year_label: "BNY, 2023–present (individual project dates not specified)"
year_short: "2023–now"
highlights:
  - { value: "2", label: "engineers: I led, with one collaborator" }
  - { value: "15", label: "application modules described in project notes" }
  - { value: "up to 24h", label: "potential data-loss exposure before this work" }
  - { value: "near real time", label: "capture goal (not a measured RPO)" }
diagrams:
  arch:
    caption: "Recovery architecture. A conceptual reconstruction: exact capture points, API operations, S3 layout and replay semantics are simplified."
    rows:
      - [ { t: "Basket application", d: "transactions across modules" }, { t: "Capture services", d: "Python + timestamps" }, { t: "Amazon S3", d: "retained transaction data" } ]
      - [ { t: "React dashboard", d: "select recovery window" }, { t: "Recovery API / job", d: "locate + initiate replay" }, { t: "Target + checks", d: "replay, audit, validate" } ]
  flow:
    caption: "The end-to-end recovery sequence. The real procedure, ordering and approvals follow the implementation."
    rows:
      - [ { t: "1. Identify", d: "time + scope" }, { t: "2. Restore", d: "stable state" }, { t: "3. Locate", d: "captured records" }, { t: "4. Replay", d: "selected window" }, { t: "5. Validate", d: "data + audit" } ]
  rpo:
    type: compare
    caption: "The recovery goal. The 24-hour figure is the earlier exposure; near real time is the capture objective, not a measured result."
    bars:
      - { label: "Earlier exposure", value: "up to 24 h", pct: 100, tone: base }
      - { label: "Capture objective", value: "near real time", pct: 4, tone: target }
---

A database replica can faithfully copy an **unwanted change** along with the good ones. Restoring to an earlier backup can leave a **gap** in recorded business activity. I led a two-engineer initiative to close that gap for an **ETF basket application**: capture timestamped transaction information outside the normal database path, then use it to locate and replay a selected window of activity during recovery.

## The recovery problem

**What kind of recovery this is.** This case study describes **application-level transaction capture and replay**, which is one part of a broader recovery process alongside the normal database restore procedures. It is different from database-native point-in-time recovery, which replays the database's own transaction log from backups. (My separate [PostgreSQL lab](/projects/database-recovery-time-machine) demonstrates that database-native approach, using backups and WAL.)

When a system is restored to an earlier stable state, valid changes made after that point can be missing. A high-availability replica doesn't protect against a bad logical change, because it receives that change too. The project kept timestamped transaction information separately, so a chosen interval of activity could be found and recovered.

{% include diagram.html id="arch" %}

| Component | Purpose |
|---|---|
| Basket modules | Produce the business activity the recovery has to cover |
| Capture services (Python) | Attach timestamps to transaction information and keep it for recovery |
| Amazon S3 | Store captured data separately from the database path |
| REST API / recovery job | Find stored records and drive the recovery workflow |
| React dashboard | Choose recovery parameters and follow progress and history |
| Audit / integrity checks | Show what was requested and whether recovered data matches expectations |

## My role

I led the project and worked with the other engineer across the whole capability. That covered understanding the basket workflow, working with Python and S3 transaction capture, supporting the recovery API and dashboard, and testing and validating recovered data across modules.

## How a recovery runs

{% include diagram.html id="flow" %}

1. **Identify** the affected modules, the wrong or missing activity, the target time and who owns the recovery
2. **Restore** a stable baseline using the database recovery procedure
3. **Locate** captured records for the selected module and time window
4. **Replay** after confirming the scope and prerequisites
5. **Validate** using job status and the audit trail, comparing recovered data with expected business state
6. **Reconcile** anything missing, failed or later, with an owner-approved follow-up

**The window matters.** Start and end boundaries, timestamp source, time zone and module scope all need precise definitions. A wrong window can leave out valid work or replay activity that shouldn't be applied.

## RPO, RTO and the goal

{% include diagram.html id="rpo" %}

- **RPO** (recovery point objective) is the maximum acceptable data loss, measured in time. Before this work, potential exposure was **up to 24 hours**. The project's **goal** was to move toward **near-real-time capture**. That is a design goal, not a measured production RPO.
- **RTO** (recovery time objective) is the **maximum acceptable time to restore a service** after an interruption. The actual recovery duration is measured, for example in a drill, and compared with that target. Low capture lag doesn't make recovery fast on its own, because restore, selection, replay and validation all take time.

To prove the result, you measure capture lag and completeness over time and run timed recovery drills. You report what was measured, not the design's intention.

## The hard part: safe replay

Replay creates risk as well as value. Re-running an operation that already took effect can duplicate state or side effects, and missing one leaves the system incomplete. Duplicate replay was a specific concern from the start.

| Risk | Question for the recovery owner |
|---|---|
| Duplicate execution | Did an earlier attempt already change data or send a downstream message? |
| Incomplete capture | Are all relevant operations in the selected window and modules? |
| Ordering | Does the workflow need a specific sequence across records or modules? |
| Time boundaries | Are time zone, timestamps and inclusive/exclusive edges right? |
| Side effects | Could replay trigger notifications or integrations that need separate handling? |

## Testing and validation

A job finishing successfully isn't enough; the resulting business state has to be checked. Testing covered **window boundaries** (records just before, at and after the cut-off), **module scope**, **capture completeness**, **replay behaviour**, **duplicate handling**, **business integrity** (relationships, not just counts) and the **audit trail**.

## Stack

Python · Amazon S3 · REST API · React · SQL Server · audit and integrity checks

*Related, but different: my public [Database Recovery Time Machine](/projects/database-recovery-time-machine) is an independent PostgreSQL lab that demonstrates **database-native** PITR with backups and WAL. This BNY project used **application-level** transaction capture and replay.*
