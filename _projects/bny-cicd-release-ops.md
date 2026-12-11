---
title: Enterprise CI/CD & Release Operations
date: 2026-11-01
featured: true
category: professional
tags: [gitlab ci/cd, release management, uat, liquibase, sre]
summary: "Release owner and primary UAT contact for nine engineering pods on an ETF and fund-processing platform, also working hands-on with GitLab pipelines, Liquibase deployments and production issues."
role: "Project lead and hands-on contributor"
org: "BNY"
year_label: "BNY, 2023–present (individual project dates not specified)"
year_short: "2023–now"
highlights:
  - { value: "9 pods", label: "release owner and primary UAT contact" }
  - { value: "12 + 5+", label: "monthly releases and hotfixes coordinated" }
  - { value: "45–50", label: "microservices in the wider platform" }
  - { value: "20+", label: "service and interface pipeline setups recorded" }
diagrams:
  arch:
    caption: "How changes move through delivery. This sanitized conceptual view shows responsibility and information flow, not exact network paths."
    rows:
      - [ { t: "Engineering pods", d: "Application + SQL changes" }, { t: "GitLab repositories", d: "Branches, merge requests" }, { t: "CI/CD pipelines", d: "Build, checks, packaging" } ]
      - [ { t: "Release coordination", d: "Sequence, readiness, support" }, { t: "Application + database deploys", d: "Services; Liquibase to SQL Server / Oracle" }, { t: "Observability & checks", d: "Logs, SQL, test feedback" } ]
  lifecycle:
    caption: "The release lifecycle I coordinated. Individual services could repeat steps or follow a different order."
    rows:
      - [ { t: "1. Scope & readiness", d: "Changes, pods, dependencies" }, { t: "2. Branch & build", d: "MRs, pipelines, artifacts" }, { t: "3. Test & investigate", d: "Deploy, logs, data checks" } ]
      - [ { t: "4. UAT / Load", d: "Test readiness and evidence" }, { t: "5. Release", d: "Sequence, communication" }, { t: "6. Stabilize", d: "Monitor, fix or escalate" } ]
  pipeline:
    caption: "A generic service pipeline. Actual jobs, security gates and approvals differ by repository."
    rows:
      - [ { t: "Change", d: "code / DB" }, { t: "Build", d: "compile / package" }, { t: "Validate", d: "tests + scans" }, { t: "Publish", d: "versioned artifact" }, { t: "Deploy", d: "target environment" }, { t: "Verify", d: "logs + tests" } ]
  liquibase:
    caption: "The database-change path through Liquibase, simplified. Some validation and approvals happen before deployment."
    rows:
      - [ { t: "Change", d: "DDL / DML" }, { t: "Changelog", d: "ordered changes" }, { t: "Pipeline", d: "target settings" }, { t: "Database", d: "SQL Server / Oracle" }, { t: "Validate", d: "schema + data" } ]
---

On an ETF and fund-processing platform with roughly **45–50 microservices and 100+ repositories**, I was the **release owner and primary UAT contact for nine engineering pods**. The job had two halves. One was coordination: what each team needed to deploy, in what order, and when QA could start. The other was hands-on: fixing the technical problems that blocked delivery.

## The challenge

Many application teams, shared environments and database changes had to move together. A failed pipeline, a mismatch between environments or a missing dependency could stop teams from testing or delay a planned release. The hard part wasn't starting deployments. It was getting the **right changes into the right environment in the right order**, giving QA a usable environment, investigating failures quickly and keeping everyone informed.

{% include diagram.html id="arch" %}

## My role

I brought the application, QA, database, infrastructure and support teams together around release readiness. On the hands-on side I reviewed pipeline logs, supported deployment configuration, troubleshot failures and helped validate application and database behaviour. "Lead" here means project and release responsibility, not formal people management.

## The release lifecycle

{% include diagram.html id="lifecycle" %}

| Phase | What I coordinated or supported |
|---|---|
| Scope & readiness | Collected changes and dependencies; checked environment availability, ownership, timing and known blockers |
| Branch & build | Supported release branches, merges and protections; found failed build or configuration stages |
| Test deployment | Supported lower-environment deployments and data checks; worked with owners on failures and environment differences |
| UAT & Load | Coordinated testing availability, helped QA validate data with SQL, compared UAT, Load and Automation readiness |
| Production release | Communicated sequence and progress, coordinated application and database steps, supported issues during the window |
| Stabilization | Reviewed issues after release; coordinated fixes, hotfixes or escalation |

## GitLab CI/CD & developer support

I created and maintained repositories and pipeline configuration, managed deployments in the environments assigned to me, and helped developers with failed builds. The work-history records show pipeline or repository setup for **20+ services and interfaces**.

{% include diagram.html id="pipeline" %}

- **Pipeline configuration:** GitLab CI YAML and included templates, branch settings, variables and repository initialization
- **Build issues:** Maven/POM and dependency problems for Java services, plus packaging and Docker build configuration
- **Failure triage:** using the failing job's output to tell configuration, environment, access, dependency and code problems apart, then bringing in the right owner
- **Environments:** enabling Test, UAT, Load and Automation, and comparing configurations and routes when one environment behaved differently
- **Quality and security stages:** Sonar findings and security gates

**How I troubleshoot a failed pipeline:**
1. Find the failing job and its first meaningful error.
2. Compare the change, variables and environment with a known-good run.
3. Classify the problem.
4. Fix it, or coordinate the fix with its owner.
5. Rerun, and check both the pipeline and the deployed behaviour. A green build alone doesn't prove the application works.

## Database delivery with Liquibase

Applications often depend on database changes, so a release had to cover schema and data as well as application artifacts. I set up and supported Liquibase CI/CD for **SQL Server and Oracle**. That included investigating changelog, script, lock, permission and environment-configuration issues.

{% include diagram.html id="liquibase" %}

**Sequencing matters.** If a new application version needs a new nullable column, the compatible database change can go first and be validated, and the application follows. Destructive changes need a more careful order and their own recovery plan, because not every database change is automatically reversible.

## Making changes testable

A successful deployment is only one step. UAT needs a working environment, relevant test data, available dependencies and clear communication. One recurring part of my work was **preparing UAT, Load and Automation environments, and comparing Load with UAT** to find readiness gaps: configuration and dependency differences, each traced to its owner and resolved.

| Partner | How we worked together |
|---|---|
| Developers / pods | Identify changes and dependencies; investigate build, code, configuration or deployment issues |
| QA / EQE | Share environment readiness; validate data with SQL |
| DBAs | Coordinate change timing, target settings, permissions and verification |
| Infrastructure | Hosts, agents, routes, access and runtime configuration |
| SRE / support | Logs, incidents, escalation and post-release checks |

## From symptom to evidence

I handled first-line investigation and coordination for Test, UAT and production issues: narrowing the failure quickly, preserving evidence, involving the right owner and validating the fix.

| Symptom | Evidence I check | Likely owner |
|---|---|---|
| Build or test fails | Job output, changed files, dependency and build config | Developer / pipeline owner |
| Deploy succeeds, service fails | App and platform logs, startup config, versions, connectivity | Application / platform |
| Works in one environment only | Config, variables, routes, access, artifacts, dependency versions | Application / infrastructure |
| Scheduled step doesn't run | Job status, schedule, agent, prerequisites, output | Scheduling / application |
| Database latency or blocking | SQL evidence, monitoring, blocking/deadlock context | Database / application |

## Release controls I followed

- **Before release:** list changes and owners, find application/database dependencies, check branch and pipeline status, and agree the deployment order
- **During deployment:** track each step, communicate blockers, and never assume a green pipeline means a working service
- **If a change fails:** pause the affected flow, collect logs and context, involve the owner, and follow the approved recovery or rollback plan
- **After release:** track issues and coordinate fixes, then hand current status to the next shift or support team

## Outcomes

I coordinated **12 monthly releases and at least 5 hotfixes** for nine pods. The value was a more predictable delivery process: teams moved through blockers with clear ownership and validation. I don't claim a percentage improvement in deployment time or failure rate, because there's no reliable baseline to measure against.

## Stack

GitLab CI/CD · Git · YAML · Liquibase · SQL Server · Oracle · PowerShell · Docker · Maven · Splunk · SQL Sentry · DPA · Jira · Confluence
