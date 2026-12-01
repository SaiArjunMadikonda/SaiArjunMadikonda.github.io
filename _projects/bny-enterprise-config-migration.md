---
title: Enterprise Domain & Configuration Migration
date: 2026-05-01
featured: true
category: professional
tags: [migration, configuration, gitlab, cross-team]
summary: "An organization-wide domain change, delivered as 100+ merge requests across 50+ repositories."
role: "Contributor"
org: "BNY"
---

An organization-wide domain and URL change that touched almost every layer of the platform.

## The problem
Legacy domain references were spread across routes, service URLs, reporting and integration components, scheduler agents, databases, network paths, Windows services, MQ, GitLab, Artifactory and configuration files. Every reference had to be found and changed without breaking internal dependencies.

## What I did
- Inventoried legacy references across repositories and deployment configuration
- Submitted updates in waves: **100+ merge requests across 50+ repositories**
- Coordinated testing, release merges and follow-up fixes with the owning teams

## Stack
GitLab · Git · OpenShift routes · Control-M agents · MQ · Artifactory · PowerShell
