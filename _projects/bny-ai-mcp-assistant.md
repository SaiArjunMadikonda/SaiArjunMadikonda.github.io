---
title: MCP Engineering Assistant for GitLab, Jira & Splunk
date: 2026-07-03
featured: true
category: professional
tags: [ai, mcp, python, gitlab, llm evaluation]
summary: "Led integration and validation on a team initiative connecting an AI coding assistant to GitLab, Jira and Splunk through a shared Python MCP service, checking its answers against the source evidence."
role: "Project lead: integration and validation"
org: "BNY"
year_label: "BNY, 2023–present (individual project dates not specified)"
year_short: "2023–now"
diagrams:
  arch:
    caption: "Conceptual tool flow. The exact services, hosting and enabled tools varied by integration."
    rows:
      - [ { t: "Engineer", d: "asks a question" }, { t: "AI client", d: "Devin / model" }, { t: "MCP interface", d: "tool definitions" } ]
      - [ { t: "Python service", d: "routes tool calls" }, { t: "Engineering APIs", d: "GitLab / Jira / logs" }, { t: "Evidence", d: "result and source" } ]
  flow:
    caption: "How I validated a failed-pipeline answer. I read the source first, then checked whether the assistant's explanation matched it."
    rows:
      - [ { t: "Question", d: "which job failed?" }, { t: "Tool call", d: "retrieve job" }, { t: "Source", d: "job log" }, { t: "Answer", d: "explanation" }, { t: "Review", d: "compare evidence" } ]
---

Understanding a failure usually means hopping between **pipeline logs, work items and operational logs**. Our team built a shared **Python MCP (Model Context Protocol) service** that exposes GitLab, Jira and Splunk as tools an AI coding assistant (**Devin**) can call. I led the **integration and validation** work.

## The problem and the idea

Engineers spend time collecting evidence from several systems before they can explain a failure. MCP gives an AI client a structured way to **discover and call tools** that a server makes available. So instead of pasting logs into a chat, an engineer can ask "why did this pipeline fail?" and the assistant can fetch the actual job output.

{% include diagram.html id="arch" %}

| Component | Role |
|---|---|
| Engineer | Asks the question and reviews the result |
| AI client | Interprets the request and picks an available tool |
| MCP service (Python) | Exposes the tools through one interface and connects each call to an integration |
| GitLab / Jira / Splunk | The source systems for pipelines, work items and operational logs |
| Response | Source information the assistant explains and the engineer can verify |

## My role

This was a **team initiative**. The team built the shared Python MCP service, its integrations and the connection to the AI client. I led the **integration and validation** work within it:

- Helped the team understand and integrate **GitLab and Jira** behaviour in the MCP workflow. Splunk was part of the broader integration.
- Tested real **failed-pipeline scenarios** end to end
- Worked with teammates on how much engineering information to expose to an assistant, and how
- Used my release and production-support experience to judge whether an explanation actually matched the failure

## Evidence over fluency

{% include diagram.html id="flow" %}

1. **Pick a real failure:** an actual failed GitLab job, and identify the relevant stage
2. **Read the source myself:** the job output, the error and its context
3. **Ask the assistant** through the MCP tool integration
4. **Compare:** did it reference the right job, and does its explanation agree with the log?
5. **Follow up** on any mismatch or unsupported claim with the integration team

**Why the manual comparison matters:** a fluent answer can still describe the wrong job, miss the relevant error or invent a cause the log doesn't support. Checking against the raw output keeps the engineer responsible for the decision.

| What I check | Example |
|---|---|
| Correct source | Did it fetch the intended project, pipeline and job? |
| Evidence fidelity | Is the failure it reports actually in the log? |
| Uncertainty | Does it separate what the log says from an inferred root cause? |

## Responsible design

Connecting an assistant to engineering systems raises real questions:
- **authentication and authorization:** do users only see data they're allowed to see?
- **secrets handling:** where are API credentials stored, and are they kept out of logs?
- **bounding and redacting** log excerpts before they reach a model
- **traceability:** can every statement be traced back to its source?
- **access separation:** read-only investigation is kept apart from any write actions

## Takeaway

MCP makes engineering evidence easy to reach, but it doesn't guarantee the model picks the right tool or explains correctly. The value comes from **grounding answers in the source and verifying them**.

## Stack

Python · Model Context Protocol (MCP) · Devin · GitLab API · Jira API · Splunk
