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

## Model results

| Measure (2,000-customer test set) | Logistic regression | KNN (k = 5) |
|---|---|---|
| Accuracy | **81.3%** | 80.1% |
| Churn recall | 21.1% | **27.7%** |
| Churn precision | **56.5%** | 48.7% |
| Churners identified | 83 of 393 | **109 of 393** |

**The key lesson:** predicting "stays" for everyone already scores 80.4% accuracy on this test set. So 81.3% accuracy sounds strong but hides 310 missed churners. For a retention use case, recall, precision and the cost of outreach matter more than headline accuracy.

## Recommendations

- **Investigate high-churn segments** (Germany, ages 40–59) alongside tenure, engagement and products before drawing conclusions
- **Prioritize a pilot**: rank customers by risk and choose a threshold that fits outreach capacity and cost
- **Measure incremental impact** with a holdout group, instead of treating predicted risk as savings
- **Monitor fairness and privacy** across demographic groups

## What I'd improve

Reviewing the notebook afterwards, I documented concrete fixes: fit scaling only on training data inside a pipeline, one-hot encode country instead of ordinal codes, scale every numeric feature for KNN, tune k with cross-validation rather than the test set, and keep the target out of PCA. The proposal also listed RFM analysis, but the dataset has no transaction history to support it.

## Stack

Python · pandas · NumPy · scikit-learn · statsmodels · matplotlib · seaborn · Plotly · Jupyter
