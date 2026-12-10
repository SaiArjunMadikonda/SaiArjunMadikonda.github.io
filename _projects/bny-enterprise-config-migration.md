---
title: Enterprise Domain & Configuration Migration
date: 2026-05-01
featured: true
category: professional
tags: [configuration, gitlab, migration, release management]
summary: "Led cross-repository work on an organization-wide domain change: finding affected references, updating repositories in coordinated waves, and validating builds, integrations and release merges with component owners."
role: "Project lead and hands-on contributor"
org: "BNY"
year_label: "BNY, 2023–present (individual project dates not specified)"
year_short: "2023–now"
highlights:
  - { value: "101", label: "visible migration merge requests (snapshot)" }
  - { value: "79", label: "of those merged at the snapshot" }
  - { value: "50+", label: "repositories in the broader effort" }
diagrams:
  arch:
    caption: "The migration flow. Dependency owners and deployment order varied by component."
    rows:
      - [ { t: "Inventory", d: "old references" }, { t: "Repositories", d: "code + config" }, { t: "Dependencies", d: "routes + tools" }, { t: "Validation", d: "build + runtime" }, { t: "Release", d: "merge + monitor" } ]
  waves:
    caption: "How each wave of changes was delivered."
    rows:
      - [ { t: "Discover", d: "inventory" }, { t: "Group", d: "owners / waves" }, { t: "Change", d: "branches + MRs" }, { t: "Test", d: "build / service" }, { t: "Promote", d: "release merges" } ]
  mrs:
    type: compare
    caption: "Snapshot counts from a work-history record. The 79 merged are a subset of the 101, and the snapshot isn't a complete lifetime total."
    bars:
      - { label: "Visible migration MRs", value: "101", pct: 100, tone: base }
      - { label: "Merged subset", value: "79", pct: 78, tone: target }
---

A domain or naming change across a whole organization reaches far beyond a browser URL. **Service endpoints, build pipelines, artifact repositories, file and database paths, scheduler agents and integration configuration** can all hold references that need to change together. I led migration work across service repositories, partnering with application, infrastructure, scheduling and release teams.

{% include diagram.html id="arch" %}

## My role

- Found affected references and coordinated the work across repositories and partner teams
- Prepared repository and configuration changes **in waves**, using branches and merge requests
- Supported build and Test deployment issues, **release merges** and follow-up fixes
- Worked with service and infrastructure owners to validate dependencies and environments

## Where references hide

| Surface | What to review |
|---|---|
| Application configuration | Service URLs, environment settings, client configuration |
| Delivery / build | Source-control and artifact repository references, pipeline templates, runners |
| Integrations | Endpoints for files, messaging and dependent services |
| Infrastructure | Routes, DNS, certificates and access, owned by the relevant team |
| Scheduling / data | Job agents, paths, database and file-transfer references |
| Documentation | Runbooks and operational references |

**Finding a reference isn't enough.** A text search finds literal names, but values can be assembled from variables, templates or shared libraries. Each replacement has to be understood in context: the target must exist, credentials and certificates must still work, and dependent services must keep communicating.

## Coordinated change waves

{% include diagram.html id="waves" %}

For each reference I tracked the component and owner, the reference type, which environments use different values, the dependency that must be ready, the merge request and its status, the validation needed, and any follow-up.

## Build-time vs runtime

A made-up example shows why each reference has to be validated in its own way:

```yaml
# before
artifact_host: artifacts.old.example
service_url:   https://api.old.example
# after an approved migration
artifact_host: artifacts.new.example
service_url:   https://api.new.example
```

A **build** can fail if its artifact host is unreachable or authentication changes. Separately, the built service can **start but fail at runtime** if its route, certificate, access or dependent service isn't ready. A successful build doesn't prove the integration works.

**My troubleshooting approach:**
1. Find the failing stage and the exact reference, rather than replacing strings blindly.
2. Confirm the new target with its owner.
3. Check the logs, access and connectivity evidence.
4. Coordinate the fix and rerun the right build or functional check.

## Validation and release controls

The checks I used: a static review to confirm only the intended values changed; build and dependency checks; environment configuration (routes, variables, access, certificates); integration checks; **branch alignment**, so changes reached both release and main branches; monitoring after deployment; and an agreed fallback where needed.

**A common cross-team issue:** a repository update can be correct on its own while the target endpoint, access rule or dependent service isn't ready yet. Coordinating releases means watching both sides of every dependency.

## Scope

{% include diagram.html id="mrs" %}

A work-history snapshot shows about **101 visible migration merge requests, 79 of them merged**, inside a broader effort spanning **50+ repositories**. The snapshot only kept the latest ten merge requests per project, so it understates the full history. Internal domains and paths are deliberately left out of this page.

## Stack

GitLab · Git · merge requests and release branches · pipeline templates · Artifactory · routes and certificates · Control-M agents · PowerShell
