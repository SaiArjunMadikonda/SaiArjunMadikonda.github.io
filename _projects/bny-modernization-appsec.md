---
title: Java / .NET Modernization & Application Security
date: 2026-06-01
featured: true
category: professional
tags: [java, spring boot, .net, veracode, appsec]
summary: "Led hands-on modernization of Java/Spring Boot and .NET services, upgrading runtimes and dependencies, fixing compatibility breaks and remediating security findings, while protecting behaviour through testing."
role: "Project lead and hands-on engineer"
org: "BNY"
year_label: "BNY, 2023–present (individual project dates not specified)"
year_short: "2023–now"
highlights:
  - { value: "~16", label: "Java / Spring Boot services in scope" }
  - { value: "~9", label: ".NET services in scope" }
  - { value: "26", label: "AppSec remediation items (work records)" }
diagrams:
  path:
    caption: "The modernization path each service followed. Exact stages and approvals varied by service."
    rows:
      - [ { t: "Source", d: "service + tests" }, { t: "Upgrade", d: "runtime + libraries" }, { t: "Build", d: "CI pipeline" }, { t: "Validate", d: "tests + scans" }, { t: "Release", d: "environment checks" } ]
  security:
    caption: "How a security finding goes from scanner output to closure."
    rows:
      - [ { t: "Finding", d: "scanner / review" }, { t: "Triage", d: "severity + reach" }, { t: "Fix", d: "code / package" }, { t: "Validate", d: "tests + rescan" }, { t: "Close", d: "evidence + owner" } ]
  counts:
    type: compare
    caption: "Approximate modernization scope. These are scope figures, not completion counts."
    bars:
      - { label: "Java / Spring Boot", value: "~16 services", pct: 100, tone: target }
      - { label: ".NET", value: "~9 services", pct: 56, tone: target }
---

The ETF and fund-processing platform ran a **mixed Java/Spring Boot and C#/.NET** estate. Keeping it on supported runtimes and free of known vulnerabilities took more than changing a version number: libraries, build agents, tests, runtime behaviour, APIs, security scans and release order all needed attention. I led and did **hands-on modernization and security work** across these services.

{% include diagram.html id="counts" %}

## My hands-on work

- Updated **Java, Spring Boot, Maven/POM**, compiler and dependency configuration for selected services, and fixed the compatibility problems that followed
- Upgraded **C#/.NET services and shared libraries**, including the build and test problems that came up along the way
- Investigated **application-security and dependency findings**, made the code and configuration changes, and supported testing and rescans
- Ran changes through **GitLab pipelines** and coordinated Test, UAT and release validation with service owners and QA

## How the pieces fit

{% include diagram.html id="path" %}

| Layer | What to consider |
|---|---|
| Runtime / SDK | An approved version and a compatible build environment |
| Framework | Spring Boot or .NET behaviour changes and dependency compatibility |
| Application code | Deprecated APIs, compiler errors, behaviour changes |
| Dependencies | Direct and transitive library alignment, conflicts and vulnerabilities |
| Tests / pipeline | Automated checks, packaging and security scans |
| Deployment | Environment-specific configuration and runtime validation |

## Java and Spring Boot

Upgrade paths were **service-specific**: **17 → 21**, **21 → 25**, and some older **Java 8 or 11** services toward **21**. Not every service went through every version. The work involved inspecting the current Java and Spring Boot versions, the POM and compiler settings, updating dependencies and code for the target, working through compiler, resolution, test and runtime errors, and coordinating deployment and regression checks.

**Lesson:** a build can pass while the application fails at runtime because of a behaviour change, configuration or incompatible dependency. I test both the packaging and the behaviour that matters.

## .NET

.NET services and shared libraries moved from **.NET 8 toward .NET 10**. Recurring issues included:

| Area | What came up |
|---|---|
| SDK / runner | Pinning the SDK and making sure build agents had a compatible version |
| Build paths | Path-length and package-resolution failures specific to Windows runners |
| Tooling | Compatibility of scanners and coverage tools |
| Trust configuration | Certificate and trust settings on runners |

## Application security

{% include diagram.html id="security" %}

The work covered **Veracode SAST and SCA** findings, dependency and framework upgrades, code and configuration changes, **log sanitization**, **CORS** configuration and **Sonar** quality gates. Different findings need different fixes, and a version bump doesn't replace understanding how a vulnerable component is actually used.

| Finding type | Approach |
|---|---|
| Dependency (SCA) | Identify the affected package; upgrade or mitigate through the approved process |
| Logging | Review how untrusted input is logged; sanitize appropriately |
| CORS | Review allowed origins against the service's real needs |
| Quality gate | Investigate test, coverage or static-analysis output and validate the fix |

> **SAST vs SCA.** SAST examines your own code for potential weaknesses. SCA examines third-party components for known vulnerabilities.

## Avoiding regressions

Every change went through compile and packaging, unit tests, API and integration checks, security scans, and environment validation in Test, UAT or Load, then a coordinated release with a recovery plan specific to that change. One upgrade hit a problem in Test: the team **rolled it back, reworked it and re-validated it**. That's the discipline that keeps modernization safe.

## Outcome

Services moved to supported runtimes and security findings were addressed through a tested process: **we identified compatibility and behaviour issues during testing, coordinated fixes, and revalidated the affected services before release**, as with the upgrade that was rolled back and reworked. I don't claim a measured drop in vulnerabilities or incidents, because there's no baseline for that.

## Stack

Java · Spring Boot · Maven · C# / .NET · GitLab CI/CD · Veracode (SAST/SCA) · SonarQube · JUnit · Postman
