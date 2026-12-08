---
title: Health Insurance Dashboard (Tableau + SQL)
date: 2023-10-05
category: academic
tags: [tableau, sql, dashboards, kpi design, healthcare analytics]
summary: "Led a Tableau dashboard project on SQL data that made health-insurance coverage and plan-utilization KPIs explorable through interactive drill-downs."
role: "Project lead"
org: "University of Maryland"
---

I led an academic analytics project that connected **SQL** data to **Tableau** dashboards to explore health-insurance **coverage** and **plan utilization**. Interactive views and drill-downs let users move from a headline KPI to the plan, period and category behind it.

{% include figure.html src="/assets/img/projects/health-insurance/concept-analytics.jpg" kind="ai" caption="Concept image of an insurance analytics dashboard. Not the original dashboard or any real organization's data." %}

## The problem

Insurance data is hard to read when coverage, plan attributes and service activity sit in separate tables. Analysts need one consistent view where they can pick a plan or period and see what drives a number. They also need to trust that the population, dates and denominators behind each KPI are defined the same way.

| Question | Dashboard view |
|---|---|
| Who is covered? | Eligible members by month and plan |
| How is utilization distributed? | Claim activity across plans and time, for a defined population |
| Which service categories contribute? | Breakdown by a consistent service classification |
| What explains a change? | Filter by period, plan and category, then drill into the aggregate |
| Can the figures be trusted? | Reconcile definitions, data grain, dates, statuses and source counts |

## My role

As project lead I set the direction for the SQL reporting layer and the Tableau dashboards, and framed the work around how a user understands the selected population, time period and utilization measures.

## Architecture

SQL source tables feed a prepared reporting layer at a defined grain. Tableau worksheets and calculated fields sit on top of that, with filters and drill-downs for exploration.

{% include figure.html src="/assets/img/projects/health-insurance/architecture.jpg" kind="diagram" caption="SQL to Tableau: source tables → SQL model at the required grain → worksheets and dashboards → users." %}

1. **Source:** identify the insurance records each reporting question needs
2. **SQL preparation:** select, join and aggregate to a clearly defined reporting grain, documenting dates, keys and business rules
3. **Tableau analysis:** calculated fields, worksheets and an assembled dashboard
4. **Exploration:** filters, selections and drill-downs to compare measures within their intended scope

<div class="fig-grid">
{% include figure.html src="/assets/img/projects/health-insurance/exploration-path.jpg" kind="diagram" caption="Exploration path: overview → filter → compare → investigate." %}
{% include figure.html src="/assets/img/projects/health-insurance/data-freshness.jpg" kind="diagram" caption="Live connection vs extract: how each keeps a dashboard current." %}
</div>

## Worked example: getting insurance KPIs right

> **About this section:** the original workbook and dataset aren't available, so this walkthrough uses a small **synthetic** SQLite database with fictional members, plans and claims. It shows how I design and validate this kind of dashboard. The numbers are not findings from the project.

**Define the grain first.** Members, plans, monthly eligibility and claims each live at a different level of detail. Coverage is counted per **member-month**, and claims are aggregated to that same grain *before* joining.

<div class="fig-grid">
{% include figure.html src="/assets/img/projects/health-insurance/data-model.jpg" kind="illustrative" caption="Example data model and grain: member, plan, monthly eligibility and claim (synthetic)." %}
{% include figure.html src="/assets/img/projects/health-insurance/join-fanout.jpg" kind="illustrative" caption="Join fan-out: one member with three claims becomes three joined rows, inflating member counts." %}
</div>

**Keep the zero-claim months.** A `LEFT JOIN` from eligibility to pre-aggregated paid claims keeps every covered member-month, including months with no claims:

```sql
SELECT e.member_id, e.plan_id, e.month_start,
       COUNT(c.claim_id) AS paid_claim_count
FROM demo_eligibility e
LEFT JOIN demo_eligible_paid_claim c
  ON  c.member_id   = e.member_id
  AND c.plan_id     = e.plan_id
  AND c.month_start = e.month_start
GROUP BY e.member_id, e.plan_id, e.month_start;
```

**Name the denominator.** Eligible members, member-months, claimant rate and claims per 1,000 member-months answer different questions:

| Measure | Tableau calculation |
|---|---|
| Eligible members | `COUNTD([member_id])` |
| Member-months | `COUNT([member_id])` |
| Claimants | `COUNTD(IF [paid_claim_count] > 0 THEN [member_id] END)` |
| Claimant rate | `[Claimants] / [Eligible members]` |
| Claims per 1,000 member-months | `1000 * [Paid claims] / [Eligible member-months]` |

{% include figure.html src="/assets/img/projects/health-insurance/kpi-definitions.jpg" kind="illustrative" caption="Key measures and their denominators in the synthetic reporting model." %}

**Build the dashboard on top.** KPI cards, a coverage trend and plan comparisons, each with its denominator stated:

{% include figure.html src="/assets/img/projects/health-insurance/dashboard-mockup.jpg" kind="illustrative" caption="Dashboard mockup built from the synthetic sample. Not a Tableau screenshot; all values are fictional." %}

<div class="fig-grid">
{% include figure.html src="/assets/img/projects/health-insurance/members-by-month.jpg" kind="illustrative" caption="Covered members by month (synthetic). Summing months gives member-months, not unique members." %}
{% include figure.html src="/assets/img/projects/health-insurance/claims-vs-exposure.jpg" kind="illustrative" caption="Paid claims vs eligible member-months over time (synthetic, two different units)." %}
</div>

<div class="fig-grid">
{% include figure.html src="/assets/img/projects/health-insurance/claimant-rate-by-plan.jpg" kind="illustrative" caption="Claimant rate by plan: the share of eligible members with at least one paid claim (synthetic)." %}
{% include figure.html src="/assets/img/projects/health-insurance/claims-per-1000.jpg" kind="illustrative" caption="Claim intensity: paid claims per 1,000 member-months by plan (synthetic)." %}
</div>

<div class="fig-grid">
{% include figure.html src="/assets/img/projects/health-insurance/claims-by-category.jpg" kind="illustrative" caption="Paid claims by service category (fictional counts)." %}
{% include figure.html src="/assets/img/projects/health-insurance/service-mix-by-plan.jpg" kind="illustrative" caption="Service mix by plan (fictional counts)." %}
</div>

**Validate before presenting.** Check that keys are unique at the intended grain, every paid claim matches an eligibility month, and derived totals reconcile with independently counted source values.

<div class="fig-grid">
{% include figure.html src="/assets/img/projects/health-insurance/quality-checks.jpg" kind="illustrative" caption="Data-quality checks run against the synthetic sample only." %}
{% include figure.html src="/assets/img/projects/health-insurance/validation-sequence.jpg" kind="proposed" caption="From data to a trustworthy dashboard: profile → reconcile → test → present." %}
</div>

## Lessons

- **Coverage and claims live at different grains.** Define the population, dates and denominator before comparing any rate.
- **Joins can quietly inflate KPIs.** Aggregate to the reporting grain first, or use carefully scoped distinct counts, and test the result.
- **"Coverage" and "utilization" need a metric dictionary.** A claim header, a claim line, a service and a member are different units.
- **State data freshness honestly.** A live connection and an extract refresh differently, so show the data-as-of time.

{% include figure.html src="/assets/img/projects/health-insurance/kpi-questions.jpg" kind="diagram" caption="Four questions before interpreting a KPI: grain, dates, status and denominator." %}

## Stack

Tableau · SQL · calculated fields · filters and drill-down · dashboard design · KPI definition and validation
