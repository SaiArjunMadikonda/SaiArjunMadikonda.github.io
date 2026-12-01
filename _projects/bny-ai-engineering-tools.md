---
title: AI-Assisted Engineering Tools
date: 2026-07-01
featured: true
category: professional
tags: [ai, llm, mcp, rag, python]
summary: "My part in three team AI initiatives: an MCP integration, a Git + Jira RAG service and an LLM merge-request risk check."
role: "Contributor & tester"
org: "BNY"
---

Three team initiatives that used LLMs to make engineering information easier to reach. My contribution differs for each.

## 1. MCP integration for an AI coding agent
**System:** a shared Python service built on the MCP SDK that connects an AI coding agent (Devin) to GitLab and Jira, so engineers can ask about pipelines and work items in natural language.

**My part:** I tested it on real failed-pipeline scenarios, reading the failed job's log, asking the agent about the failure and checking its explanation against the source. I also helped the team understand GitLab behaviour during integration.

## 2. Git + Jira knowledge service (RAG)
**System:** commits, repositories, Jira issues and their relationships stored in SQL Server (Python + pyodbc) and refreshed daily by Control-M. A chat interface retrieves the relevant records and passes them as context to a company-managed Claude model.

**My part:** I contributed to building the service.

## 3. Merge-request risk assessment
**System:** an internal GitLab integration combining Python rules with LLM analysis of service context (changed files, pipeline results, service documentation) to post an advisory risk score on each merge request. It was adopted by **100+ engineers across 127 repositories**.

**My part:** I wrote Python tests that replayed historical merge requests to evaluate the assessment.

## Stack
Python · MCP SDK · requests · pyodbc · SQL Server · Control-M · GitLab API · Jira API · Claude · Devin
