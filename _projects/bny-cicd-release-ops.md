---
title: Enterprise CI/CD & Release Operations
date: 2026-11-01
featured: true
category: professional
tags: [gitlab, ci/cd, release management, uat, devops]
summary: "Release ownership and GitLab CI/CD for nine engineering pods on a 45–50 microservice financial platform."
role: "Release owner & CI/CD engineer"
org: "BNY"
---

Release ownership and GitLab CI/CD for nine engineering pods on an ETF and fund-processing platform at BNY, with roughly 45–50 microservices and 100+ repositories.

## The problem
Application pods, databases and dependent services all had to move through shared environments (Test, UAT, Load, Automation, Production) in coordinated release windows. When a pipeline failed or two environments were configured differently, developers were blocked and releases slipped.

## My role
Release owner and primary UAT contact for **nine pods**. I built and supported the pipelines and the environments the releases ran through.

## What I did
- Coordinated **12 monthly releases and 5+ hotfixes**: delivery timing, dependencies, blockers, technology freezes and post-release stabilization
- Set up repositories and GitLab pipelines for **20+ services and interfaces** (Java, .NET, UI), plus daily Test deployments and Load/Automation enablement
- Created, protected and merged monthly release branches across repositories
- Compared Load against UAT configuration to find readiness gaps, and supported a dedicated Load environment that reduced UAT disruption
- Supported QA and business teams with SQL-based data validation during UAT

## How I troubleshoot a failed pipeline
Developer reports a failure → find the failed job and read its actual output → separate code, dependency, configuration, environment, access and infrastructure causes → bring in the owning team → rerun → validate the deployed behaviour.

## Stack
GitLab CI/CD · YAML templates · Maven · Docker · OpenShift · SonarQube · PowerShell · Jira · Confluence · ServiceNow
