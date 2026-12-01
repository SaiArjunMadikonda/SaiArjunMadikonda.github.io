---
title: Java / .NET Modernization & Application Security
date: 2026-06-01
featured: true
category: professional
tags: [java, spring boot, .net, appsec, veracode]
summary: "Java 25, Spring Boot 4.1 and .NET 10 upgrades, plus 26 Veracode and Sonar remediation items."
role: "Platform engineer"
org: "BNY"
---

Keeping services on supported runtimes and free of known vulnerabilities, without changing their business behaviour.

## Java & Spring Boot
- Upgraded cache and pricing services from **Java 17 → 21 → 25** and to **Spring Boot 4.1**
- Moved a service from JUnit 4/PowerMock to **JUnit 5 / Mockito 5** and raised test coverage
- Validated upgrades through Maven tests, Postman API checks and the delivery pipeline. When an upgrade broke in Test, it was rolled back and reworked.

## .NET
- **.NET 8 → .NET 10** upgrades for file-retention, audit, email, logging and messaging services and libraries
- Fixed the build issues that came with them: SDK pinning, runner truststores, scanner versions, package-path length and coverage configuration

## Application security
- Worked through **26 AppSec remediation items** from Veracode SAST and SCA findings, then supported rescans
- Fixes included log sanitization for log-injection findings, CORS hardening, trimming over-detailed health responses, selected XSS fixes and dependency upgrades
- Fixed Sonar quality-gate and coverage failures in the delivery process

## Stack
Java · Spring Boot · Maven · JUnit 5 · .NET · C# · Veracode · SonarQube · GitLab CI/CD
