---
title: AI-Assisted Merge-Request Risk Assessment
date: 2026-07-01
featured: true
category: professional
tags: [ai, llm, gitlab, python, testing]
summary: "Led assessment and testing for an internal GitLab tool that combines Python rules with LLM analysis to give reviewers an advisory risk score and explanation, validated with tests built from historical merge requests."
role: "Project lead: assessment and testing"
org: "BNY"
year_label: "BNY, 2023–present (individual project dates not specified)"
year_short: "2023–now"
highlights:
  - { value: "1–10", label: "advisory score (lower = higher risk)" }
  - { value: "100+", label: "engineers using it" }
  - { value: "127", label: "repositories covered" }
diagrams:
  arch:
    caption: "How an assessment is produced: structured rules and model analysis, with the reviewer making the final call."
    rows:
      - [ { t: "GitLab MR", d: "diff + pipeline" }, { t: "Python rules", d: "structured signals" }, { t: "Context + LLM", d: "service docs" }, { t: "Output", d: "score + reasons" }, { t: "Reviewer", d: "checks evidence" } ]
  bands:
    type: bands
    caption: "The scoring scale. Lower numbers mean more concern; a score is a category, not a probability of failure."
    bands:
      - { range: "1–3", label: "High risk", d: "flag for closer attention", tone: hi }
      - { range: "4–7", label: "Medium", d: "some potential concerns", tone: mid }
      - { range: "8–10", label: "Low", d: "fewer concerns found, not a safety guarantee", tone: lo }
---

A merge request can touch sensitive code, deployment configuration or an area with a history of incidents, and reviewers have limited time to gather that context. Our team built an **internal GitLab assessment** that combines **Python rules** with **LLM analysis** of service context, and posts an **advisory risk score and explanation** on each merge request. I led the **assessment and testing** work.

{% include diagram.html id="arch" %}

| Input | What it contributes |
|---|---|
| Merge request | Change metadata, the diff and affected files |
| Pipeline evidence | Build and test status for the change |
| Service context | Documentation about the service, supplied to the model |
| Python rules | Consistent handling of structured signals |
| LLM analysis | Interpretation and explanation from the available context |
| Reviewer output | A score and explanation shown in GitLab |

## My role

- Shaped and validated the **reviewer-facing** behaviour: what a useful score and explanation look like
- Wrote **Python tests using historical merge requests** to exercise the assessment
- Applied platform, release and incident experience to decide what makes a change deserve a closer look
- Worked with the team on combining rule-based and model-assisted analysis

## Reading the score

{% include diagram.html id="bands" %}

The direction is easy to misread: a **lower number means more concern**. A score of 2 is in the high-risk band. It doesn't mean a 20% chance of an incident. It's a decision aid, not an approval.

## A worked example (illustrative)

A change updates API logic and a deployment configuration file, and its pipeline has one failing test. The service documentation says a dependency relies on that setting. The assessment highlights the **failed test and the configuration change** for review. The reviewer then inspects the diff, the failing test and the dependency, and asks for a fix or an explanation.

A good explanation separates **evidence** ("the test job failed") from **inference** ("this will cause an outage" would need much stronger evidence). Missing pipeline results or context should show up as uncertainty, never as "low risk".

## Testing with historical merge requests

Historical changes are realistic test material: real file types, pipeline states and context.

| Test area | Example check |
|---|---|
| Band boundaries | Scores 3/4 and 7/8 land in the intended bands |
| Evidence handling | Missing, failed and passing pipeline inputs |
| File signals | Sensitive-file matching works as intended |
| Context | Behaviour when service docs are absent or incomplete |
| Regression | A stable historical set is rerun after any rule or prompt change |

## Keeping the signal useful

- **False positives:** reviewers can inspect the evidence behind a score, which helps avoid alarm fatigue
- **False negatives:** normal review and approval still apply, even for a low-risk score
- **Model and prompt changes:** versioned and checked against the regression set
- **Data handling:** source access rules apply before anything is sent to a model

## Adoption

It is used by **100+ engineers across 127 repositories**. That is adoption, not a measure of model accuracy. Accuracy would need a defined evaluation, such as precision, recall and reviewer agreement.

## Stack

Python · Python tests on historical MRs · GitLab API · LLM analysis · rules engine · service documentation as context
