---
title: Control-M Migration & Job Reliability
date: 2026-10-01
featured: true
category: professional
tags: [control-m, esp, powershell, batch scheduling, sre]
summary: "Led migration work moving scheduled financial and database workloads from ESP to Control-M, as part of a 600+ job program, while hardening scripts and validating dependencies and reruns."
role: "Project lead and hands-on contributor"
org: "BNY"
year_label: "BNY, 2023–present (individual project dates not specified)"
year_short: "2023–now"
highlights:
  - { value: "600+", label: "jobs in the migration program" }
  - { value: "ESP → Control-M", label: "legacy scheduling to a consistent platform" }
  - { value: "15", label: "maintenance scripts in recorded credential hardening" }
diagrams:
  arch:
    caption: "Migration architecture. A sanitized view of logical relationships, not exact infrastructure topology."
    rows:
      - [ { t: "Legacy schedules", d: "ESP + existing scripts" }, { t: "Migration inventory", d: "Compare active job lists" }, { t: "Control-M definitions", d: "Schedules + dependencies" } ]
      - [ { t: "Execution hosts", d: "Correct environment / agent" }, { t: "Batch workloads", d: "PowerShell, batch, Python" }, { t: "Operational checks", d: "Logs, outputs, reruns" } ]
  chain:
    caption: "An illustrative dependency chain, not a named BNY workflow. Each link has to hold before the next job runs."
    rows:
      - [ { t: "A. Upstream job", d: "run / finish" }, { t: "B. File condition", d: "check readiness" }, { t: "C. Processing job", d: "run on agent" }, { t: "D. Validation", d: "verify outputs" } ]
  workflow:
    caption: "The end-to-end migration workflow I followed. Some workloads needed a file watcher, a different host or a more controlled transition."
    rows:
      - [ { t: "1. Discover", d: "job lists, owners, gaps" }, { t: "2. Understand", d: "timing, host, deps, recovery" }, { t: "3. Prepare", d: "definitions, access, scripts" }, { t: "4. Validate", d: "run under the scheduler" } ]
      - [ { t: "5. Investigate", d: "scheduler vs agent vs script" }, { t: "6. Transition", d: "plan, approvals, comms" }, { t: "7. Stabilize", d: "last-run evidence, runbooks" } ]
---

Time-sensitive financial and database processing ran as **chains of scheduled jobs**. Each chain depended on schedules, hosts, prerequisite jobs, files and clean script exits. I led migration work moving these workloads from the legacy **ESP** scheduler to **Control-M**, inside a wider program the team reported at **600+ jobs**.

## Why it mattered

A missed dependency, the wrong agent, a hanging script or an unsafe rerun can delay downstream processing, or make the same work run twice. The goal was to move every job **without losing the behaviour that made it dependable**: its timing, execution environment, prerequisites, completion signals and recovery steps.

{% include diagram.html id="arch" %}

## My role

I led the work described here in coordination with scheduling, development, QA, infrastructure and SRE colleagues:

- Reviewed the job inventory and migration status, comparing legacy jobs and schedules with the target list
- Worked through schedules, prerequisites, host and agent configuration, and PowerShell and batch scripts
- Investigated jobs that waited indefinitely or didn't exit cleanly, using configuration, dependencies and job logs
- Supported UAT and production validation, including rerun and recovery behaviour, to reduce duplicate-processing risk
- Coordinated fixes and handoffs across the teams that owned workloads and infrastructure

The 600+ figure is the program's scope. It is not a count of jobs I personally rewrote.

## Know what must move

Migration starts with knowing what exists. One approach compared three lists: the master job list, the jobs running in ESP, and the jobs present in Control-M. That surfaces active jobs missing from the target and names that need review. For each job I captured:

| Field | Question to answer |
|---|---|
| Schedule / calendar | When should it run? Do time zone, holidays and windows matter? |
| Command / script | Which script, arguments, working directory and account? |
| Host / agent | Where does it run in each environment, and does that environment have access? |
| Dependencies / input | Which prior job, file or data condition must be satisfied? |
| Completion / output | What tells the next step this job finished? |
| Recovery | Can it be retried, and what must be checked before a rerun? |

**Matching caveat:** similar names aren't always the same job. I kept the original identifiers and sent ambiguous matches to the workload owner rather than merging them silently.

## Protect the chain

{% include diagram.html id="chain" %}

A job can start successfully and still cause a downstream problem if it runs before its prerequisite finishes, reads an incomplete file or points at the wrong environment. I checked that each job waits for the intended predecessor or condition, that the host, agent, account and paths are right, and what a successful exit means for the next job. A related risk: a production job copied to QA can still point at production-only hosts, paths or downstream systems.

## Scripts that run unattended

A script that works at a console can behave differently when a scheduler runs it. The project records describe batch jobs **hanging on interactive `PAUSE` prompts**, so removing interactive behaviour was a real hardening theme. When reviewing a script, I check for:

- prompts or waits that a scheduler can't answer
- working directory, environment variables, paths and permissions under the scheduled account
- whether a child command's failure survives as a non-zero exit code
- log locations and timeouts, so support can see what happened
- credentials embedded in scripts. A separate recorded work item covered moving credentials out of **15 database-maintenance scripts**.

```bat
@echo off
setlocal
call "C:\example\run_task.cmd"
set "rc=%ERRORLEVEL%"
if not "%rc%"=="0" exit /b %rc%
exit /b 0
```

The snippet above is a generic example, not BNY code. It shows how to pass a failure's exit code back to the scheduler.

## The migration workflow

{% include diagram.html id="workflow" %}

## Failure investigation and safe reruns

| Symptom | What I investigate | Before recovering |
|---|---|---|
| Job doesn't start | Schedule, prerequisites, calendar, agent availability | Confirm why it was held before releasing it |
| Job waits indefinitely | Job output and script, including interactive prompts or external waits | Remove the root cause; check if it's still running |
| Wrong host or environment | Target agent, paths, account, configuration | Correct the mapping; prevent a second unintended run |
| Downstream job missing | Predecessor status and file or completion condition | Confirm data state before triggering the next step |

**Rerun principle:** before retrying, find out whether the earlier run already created files, loaded data or sent a message, and involve the owner if the job isn't known to be safe to rerun.

## Cutover readiness

Before cutover I made sure there was evidence for each of these: schedule parity, the correct execution environment, dependency behaviour (success and failure), job behaviour under the scheduler, recovery steps, first production runs, and a handover with owner, troubleshooting steps and escalation path.

## Outcome

The work moved important scheduled workloads onto a consistent scheduling platform. It also made problems with scripts, agents and dependencies much easier to find and fix. The migrated batch flows ran reliably, which reduced risk to time-sensitive processing. I describe that as a qualitative outcome, not a measured failure-rate change.

## Stack

Control-M · ESP · PowerShell · Windows Batch · Python · SQL Server · Windows / Linux agents
