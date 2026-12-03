---
title: Bank Customer Churn Prediction
date: 2023-11-15
category: academic
tags: [python, scikit-learn, classification, churn, eda]
summary: "Led a team analysis of 10,000 bank customers: churn patterns by segment, plus logistic regression and KNN models evaluated beyond raw accuracy."
role: "Project lead (academic team)"
org: "University of Maryland"
highlights:
  - { value: "10,000", label: "customer records analyzed" }
  - { value: "20.4%", label: "of customers churned (class imbalance)" }
  - { value: "81.3%", label: "logistic-regression test accuracy" }
  - { value: "27.7%", label: "churn recall with KNN (k = 5), vs 21.1% logistic" }
---

I led an academic team project on bank customer churn. We wanted to understand which customer groups showed different churn patterns, and whether customer and account information could help a bank identify people at risk of leaving early enough to act.

{% include figure.html src="/assets/img/projects/churn/snapshot.jpg" kind="data" caption="Project snapshot: 10,000 customers, 2,037 churned, 3 countries and 21.1% churn recall for the saved logistic model." %}

## The problem

Losing a customer means losing future business, but a bank can't contact everyone. The project asked four questions:

| Question | How we answered it |
|---|---|
| How common is churn? | Counted churned vs. retained customers |
| Do groups behave differently? | Compared within-group churn rates by country, age and gender |
| Can available fields predict churn? | Trained classifiers and reviewed confusion matrices and class-level metrics |
| How could a bank act on it? | Proposed a controlled retention pilot |

## My role

As project lead I framed the retention question and coordinated the work, from data exploration and group comparisons through model experiments and interpretation. I then translated the results into recommendations, being explicit about what the metrics did and didn't show.

## Data & workflow

A public Kaggle bank churn dataset with **10,000 customers and 12 fields**: credit score, country, gender, age, tenure, balance, number of products, credit card, active member, estimated salary and the churn label.

1. **Load and inspect** with pandas, and check class balance
2. **Explore segments**: churn by country, gender and age band, with matplotlib, seaborn and Plotly
3. **Prepare features**: encode categories, index by customer ID, and standardize tenure, balance and salary
4. **Train and compare** logistic regression and KNN on an 80/20 split (8,000 / 2,000)
5. **Explore further** with a statsmodels logit, a decision tree, PCA and scoring of mock customers

{% include figure.html src="/assets/img/projects/churn/workflow.jpg" kind="diagram" caption="Workflow reconstructed from the notebook: customer data → preparation → exploratory analysis and modeling → outputs." %}

## What the data showed

Overall, **2,037 of 10,000 customers (20.4%) churned**. Comparing rates within each group, rather than raw counts, surfaced clear differences:

| Segment | Churn rate |
|---|---|
| Germany | **32.4%** (814 of 2,509) |
| Spain | 16.7% (413 of 2,477) |
| France | 16.2% (810 of 5,014) |
| Age 40–59 | **37.1%** (1,293 of 3,487) |
| Recorded female / male | 25.1% / 16.5% |

These are descriptive associations, not causes. They show where to look next, not why customers left.

{% include figure.html src="/assets/img/projects/churn/class-balance.jpg" kind="data" caption="Overall class balance: 79.6% stayed and 20.4% churned. The imbalance is why accuracy alone misleads." %}

<div class="fig-grid">
{% include figure.html src="/assets/img/projects/churn/churn-by-country.jpg" kind="data" caption="Churn rate by country, using each country's own customer count." %}
{% include figure.html src="/assets/img/projects/churn/churn-by-age.jpg" kind="data" caption="Churn rate by age band. The under-20 group has only 49 customers." %}
</div>

<div class="fig-grid">
{% include figure.html src="/assets/img/projects/churn/churn-by-gender.jpg" kind="data" caption="Churn rate by recorded gender: a descriptive pattern, not a cause." %}
{% include figure.html src="/assets/img/projects/churn/churn-country-gender.jpg" kind="data" caption="Country and gender subgroups, each with its own denominator." %}
</div>

## Model results

| Measure (2,000-customer test set) | Logistic regression | KNN (k = 5) |
|---|---|---|
| Accuracy | **81.3%** | 80.1% |
| Churn recall | 21.1% | **27.7%** |
| Churn precision | **56.5%** | 48.7% |
| Churners identified | 83 of 393 | **109 of 393** |

**The key lesson:** predicting "stays" for everyone already scores 80.4% accuracy on this test set. So 81.3% accuracy sounds strong but hides 310 missed churners. For a retention use case, recall, precision and the cost of outreach matter more than headline accuracy.

<div class="fig-grid">
{% include figure.html src="/assets/img/projects/churn/confusion-matrix.jpg" kind="data" caption="Logistic-regression confusion matrix on 2,000 test customers: 83 churners caught, 310 missed." %}
{% include figure.html src="/assets/img/projects/churn/model-comparison.jpg" kind="data" caption="Accuracy, churn recall and churn precision: logistic regression vs KNN (k = 5) on the same split." %}
</div>

{% include figure.html src="/assets/img/projects/churn/knn-k-curve.jpg" kind="data" caption="KNN test accuracy for k = 1–19. Reusing the test set to pick k means k = 10 isn't an independent result." %}

## Recommendations

- **Investigate high-churn segments** (Germany, ages 40–59) alongside tenure, engagement and products before drawing conclusions
- **Prioritize a pilot**: rank customers by risk and choose a threshold that fits outreach capacity and cost
- **Measure incremental impact** with a holdout group, instead of treating predicted risk as savings
- **Monitor fairness and privacy** across demographic groups

{% include figure.html src="/assets/img/projects/churn/proposed-pilot.jpg" kind="proposed" caption="A possible next phase: prepare time-correct data, score, prioritize outreach and measure uplift." %}

## What I'd improve

Reviewing the notebook afterwards, I documented concrete fixes: fit scaling only on training data inside a pipeline, one-hot encode country instead of ordinal codes, scale every numeric feature for KNN, tune k with cross-validation rather than the test set, and keep the target out of PCA. The proposal also listed RFM analysis, but the dataset has no transaction history to support it.

## Stack

Python · pandas · NumPy · scikit-learn · statsmodels · matplotlib · seaborn · Plotly · Jupyter
