---
title: Git + Jira Engineering Knowledge Service (RAG)
date: 2026-07-02
featured: true
category: professional
tags: [ai, rag, python, sql server, control-m]
summary: "Led work on a team knowledge service that links Git and Jira records in SQL Server, refreshes them on a schedule, and feeds relevant records to a company-managed language model as context."
role: "Project lead: Python and data workflow"
org: "BNY"
year_label: "BNY, 2023–present (individual project dates not specified)"
year_short: "2023–now"
diagrams:
  arch:
    caption: "Architecture and information flow. The scheduled refresh updates the store; retrieval reads it at question time."
    rows:
      - [ { t: "Git + Jira", d: "source records" }, { t: "Ingestion", d: "Python / pyodbc" }, { t: "SQL Server", d: "records + links" }, { t: "Retrieval", d: "select evidence" }, { t: "Model + chat", d: "answer with context" } ]
  refresh:
    caption: "The scheduled refresh: bring changes in without losing relationships or hiding failures."
    rows:
      - [ { t: "Schedule", d: "Control-M" }, { t: "Extract", d: "source changes" }, { t: "Map", d: "records + links" }, { t: "Load", d: "SQL Server" }, { t: "Check", d: "status + errors" } ]
  rag:
    caption: "Retrieval-augmented answering: the model gets context at question time. It isn't trained or fine-tuned on these records."
    rows:
      - [ { t: "Ask", d: "user question" }, { t: "Retrieve", d: "relevant records" }, { t: "Assemble", d: "source context" }, { t: "Model", d: "generate answer" }, { t: "Review", d: "verify evidence" } ]
---

A developer tracing an engineering change often has to connect a **repository and commit** to a **Jira issue**, its description and related work, searching each system by hand. Our team built a knowledge service that **links Git and Jira records** and lets engineers ask questions about them. I led the **Python and data workflow** side.

{% include diagram.html id="arch" %}

## My role

- Worked with the team on how Git and Jira data should be modelled and used to answer engineering questions
- Built **Python and database workflows** with **pyodbc** and **SQL Server**
- Worked on the **scheduled refresh**: Control-M running daily PowerShell, batch and Python jobs
- Supported the retrieval step, which supplies relevant records to a **company-managed language model** as context

## Data model

The service stores repositories, commits, Jira issues and the links between commits and issues.

| Entity | Purpose |
|---|---|
| Repository | Identifier and name; groups related commits |
| Commit | Identifier, repository, timestamp and change metadata |
| Jira issue | Key, title, status and other permitted fields |
| Commit–issue link | Connects a commit to the issue(s) it relates to |

For example, if commit `C-101` references issue `OPS-23`, a query can find the commit, its repository and the linked issue. (These identifiers are invented for illustration.)

## Keeping knowledge current

{% include diagram.html id="refresh" %}

The engineering challenge is bringing in new and changed records **without losing relationships or hiding failures**. That means answering these questions:
- How are new and changed records identified?
- How are updates applied without creating duplicates?
- How are failed or incomplete refreshes detected?
- Can a failed refresh be safely rerun?

## Retrieval-augmented answering

{% include diagram.html id="rag" %}

A user asks a question, the service retrieves relevant records, and the model answers using them as context. If no supporting link exists, the right answer is **"the evidence isn't there"**, not an invented connection.

Retrieval improves grounding, but it **doesn't guarantee an accurate answer**: the retrieved records can be stale, incomplete or wrongly linked, and the model can still misread them. Access control is also a separate design problem. It has to be enforced on the data and the retrieval step, not assumed. The checks below are how a service like this is evaluated.

## What makes answers trustworthy

| Dimension | How to check it |
|---|---|
| Freshness | Compare the last successful refresh with recent source changes |
| Record correctness | Sample commits and issues against the source systems |
| Link correctness | Verify that each claimed commit–issue relationship is real |
| Grounding | Check the answer reflects the retrieved records |
| Missing data | Confirm the service can say it doesn't know |
| Access | Check that users can only retrieve information they're permitted to see |

## Stack

Python · pyodbc · SQL Server · Control-M · PowerShell · Git · Jira · company-managed LLM (RAG)
