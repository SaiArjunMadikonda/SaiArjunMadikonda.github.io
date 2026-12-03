---
title: Vodka Pricing & Demand Analytics (Total Wine & More Capstone)
date: 2023-12-01
category: academic
tags: [python, xgboost, pricing, forecasting, retail analytics]
summary: "Led a five-person UMD capstone on Total Wine & More data: product concentration, discounts, cross-product pricing and XGBoost demand experiments across 10.4M records."
role: "Project lead, five-person team"
org: "University of Maryland"
highlights:
  - { value: "10.4M", label: "retail records in the assessment dataset" }
  - { value: "83", label: "vodka products analyzed" }
  - { value: "82–83%", label: "of sales from the top 18 products (2021, 2022)" }
  - { value: "3.0 units", label: "XGBoost MAE on fiscal-2023 test records" }
---

I led a five-person University of Maryland capstone team analyzing vodka sales, pricing and promotions using data supplied by **Total Wine & More**. We wanted to understand which products drive the category, how discounts relate to demand, and whether comparable products influence each other's sales.

## The problem

Retail pricing is a category-wide decision. Discounting one bottle can change its own sales, shift demand from similar products, move purchases between weeks and stores, and lower the price collected per unit. The stated objective was to improve pricing strategy using price elasticity, to maximize revenue while meeting demand, and to explore a Q2 2023 sales forecast.

## My role

As project lead I was involved across the whole lifecycle:

- **Business framing:** defined the pricing and demand questions and tied them to promotion, product-mix and forecasting decisions
- **Team direction:** brought data preparation, analysis, modeling and recommendations together into one story
- **Analysis and modeling:** explored product, store and price-band subsets, took part in the regression and machine-learning experiments, and interpreted their limits
- **Recommendations:** turned findings into pricing, bundle, subscription, store and marketing ideas

## Data

The assessment dataset had **10,391,848 rows and 10 fields** covering item, store, state, price zone, fiscal year and week, sales dollars, sales quantity, total discount and LTS discount, for **83 products**. Each model used a narrower, question-specific subset.

{% include figure.html src="/assets/img/projects/vodka/architecture.jpg" kind="diagram" caption="Project workflow: retail data → preparation → exploratory, pricing and model work → business outputs." %}

## What we found

- **Sales were highly concentrated.** The top 18 products accounted for **82% of sales in 2021 and 83% in 2022**, and the top five for more than 60% each year. That told us where detailed analysis would matter most.
- **Discounts and sales moved over fiscal weeks.** We looked for weeks where they changed together or diverged, while being careful not to read correlation as causation.
- **Stores behaved differently.** Store-level trajectories varied widely (for example, one store recorded $7.1M in 2021 sales and another $2.1M), so a relationship in one store couldn't be assumed elsewhere.
- **Price bands.** We grouped products below the 25th, between the 25th and 75th, and above the 75th percentile of price, as a starting point for finding comparable products.

{% include figure.html src="/assets/img/projects/vodka/sales-concentration.jpg" kind="data" caption="The top 18 products accounted for 82% of sales in 2021 and 83% in 2022 (recreated from the project assessment)." %}

{% include figure.html src="/assets/img/projects/vodka/avg-price-by-item.jpg" kind="screenshot" caption="Average price by item key, color-coded into groups for the price-band comparison." %}

{% include figure.html src="/assets/img/projects/vodka/discount-vs-sales.jpg" kind="screenshot" caption="Total discount (top) and sales dollars (bottom) across fiscal weeks." %}

<div class="fig-grid">
{% include figure.html src="/assets/img/projects/vodka/store-101.jpg" kind="screenshot" caption="Store-level sales trajectories, highlighting store 101 ($7.13M in fiscal 2021)." %}
{% include figure.html src="/assets/img/projects/vodka/store-531.jpg" kind="screenshot" caption="The same view highlighting store 531 ($2.15M in fiscal 2021)." %}
</div>

## Modeling

**OLS regression:** an initial model explained one product's quantity from its own price and a comparable product's price. It produced unexpected own-price signs and left out seasonality and marketing, so the team rejected that specification.

**XGBoost demand experiment:** for two products in the middle price band, the model trained on fiscal years before 2023 and tested on fiscal 2023. Features were fiscal week, the product's own discount and the other product's weekly discount (a cross-item signal).

| Metric (fiscal-2023 test) | XGBoost | Gradient boosting |
|---|---|---|
| MAE | 3.006 units | 3.000 units |
| RMSE | 4.917 units | 4.748 units |

We also explored a parameter grid search, neural networks, seasonal decomposition and an auto-ARIMA search as exploratory directions.

{% include figure.html src="/assets/img/projects/vodka/cross-price-example.jpg" kind="illustrative" caption="How cross-price elasticity works, with hypothetical numbers that are not project findings." %}

{% include figure.html src="/assets/img/projects/vodka/xgboost-flow.jpg" kind="diagram" caption="The saved XGBoost experiment: two items, a fiscal-2023 holdout, cross-item discount features and test metrics." %}

## Recommendations

We proposed ideas for the business to test, not changes it had already made:

- **Cross-product pricing:** evaluate promotions at category level, so a winning item promotion isn't mistaken for category growth
- **Cocktail bundles:** pair vodka with mixers for recognizable occasions to raise basket value
- **Subscription or membership:** explore repeat engagement and steadier demand
- **Store planning, marketing and spend:** use regional and product trends to frame location, campaign and budget decisions

## What I'd improve

Map item IDs to verified brand, flavor and bottle size (price per litre), confirm the exact row grain, use only features known before the forecast date, validate with time-aware splits against simple baselines, and use an experimental or econometric design for causal pricing claims.

## Stack

Python · pandas · Excel · XGBoost · scikit-learn · statsmodels (OLS) · TensorFlow (exploratory) · matplotlib
