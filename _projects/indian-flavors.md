---
title: "Indian Food Analytics: Tableau Storytelling"
date: 2023-05-01
category: academic
tags: [tableau, data visualization, calculated fields, storytelling]
summary: "Led a Tableau project turning 252 Indian dishes into an interactive story across region, flavor, diet, meal course, prep time and ratings."
role: "Project lead (academic team)"
org: "University of Maryland"
highlights:
  - { value: "252", label: "dishes in the Tableau extract" }
  - { value: "24 → 6", label: "state labels grouped into project regions" }
  - { value: "3 + story", label: "analytical dashboards, plus summary and Tableau Story" }
  - { value: "93%", label: "of sweet dishes are desserts (85 of 91)" }
---

I led an academic team project that used **Tableau** to turn a dish-level Indian food dataset into a connected visual story. Viewers can explore regional origin, flavor, diet, meal course, preparation time, ingredients and ratings together, and the story frames them as questions for early food-business and menu research.

{% include figure.html src="/assets/img/projects/indian-food/snapshot.jpg" kind="data" caption="Project snapshot: 252 dishes, 24 state and territory labels, 6 project-defined regions, 224 vegetarian." %}

## The problem

Indian cuisine spans many regional traditions, flavors and meal types. A food business exploring a menu idea needs a structured way to compare dishes across those dimensions, without mistaking "how many dishes are listed for a region" for customer demand.

| Question | How we explored it |
|---|---|
| Which regions have more dishes represented? | Counted dishes by state and by project-defined region |
| Which flavors and courses appear together? | Grouped flavors, then drilled into course mix per flavor |
| How do diet categories vary? | Compared vegetarian and non-vegetarian dishes by region |
| How complex are the dishes? | Prep and cook time, plus an ingredient-count proxy |
| What do the ratings show? | Distribution of the recorded rating and its relationship to ingredients |

## My role

As project lead I framed the questions and led the data and metric design: organizing the regional and flavor groups, and defining the time and ingredient measures. I also led the dashboard and story design, and connected each chart to practical menu questions while being clear about what the dataset can and can't say.

## Data & architecture

A Kaggle Indian food dataset packaged as a Tableau extract: **252 dishes and 10 fields**. The fields are name, ingredients, diet, prep time, cook time, flavor, course, state, region and rating.

{% include figure.html src="/assets/img/projects/indian-food/architecture.jpg" kind="diagram" caption="From dish data to a visual story: preparation → dashboards and interaction → Tableau Story." %}

## The Tableau workbook

The workbook has three analytical dashboards, **Food preferences by Region**, **Drill down on top 3 flavours** and **Diet preferences and Rating**, plus a **Summary** dashboard and a four-point **Tableau Story** that sequences them.

{% include figure.html src="/assets/img/projects/indian-food/dashboard-previews.jpg" kind="screenshot" caption="Saved previews of the three original dashboards, embedded in the Tableau workbook (small cropped thumbnails)." %}

**Calculated fields I'd highlight:**

| Field | Tableau logic |
|---|---|
| Total time (hours) | `([Prep_Time] + [Cook_Time]) / 60` |
| Ingredient count | `LEN([Ingredients]) - LEN(REPLACE([Ingredients], ",", "")) + 1` |
| Ingredient range | 1–3, 4–6, 7–9, 10–12 |
| Rating group | 1–3, 4–7, 8–10 |

The views also use flavor grouping (merging "spicy" and "Spicy"), state-to-region mapping, flavor filters and select-to-highlight actions.

## What the data showed

**Geography.** The West has the most dishes in the dataset (75), followed by the South (62) and North (56). Gujarat, Punjab, Maharashtra, Tamil Nadu and West Bengal are the top five state labels, together covering 155 of 252 dishes.

<div class="fig-grid">
{% include figure.html src="/assets/img/projects/indian-food/dishes-by-region.jpg" kind="data" caption="Dish records by project-defined region." %}
{% include figure.html src="/assets/img/projects/indian-food/top-states.jpg" kind="data" caption="Most represented state and territory labels." %}
</div>

**Flavor and the denominator lesson.** Spicy is **140 of 252 dishes (55.6%)**. The Tableau donut filters to spicy, sweet and neutral (239 dishes), where spicy is **58.6%**. Both numbers are right; the denominator just has to be stated.

<div class="fig-grid">
{% include figure.html src="/assets/img/projects/indian-food/flavors-all.jpg" kind="data" caption="Flavor distribution across all 252 dishes, after merging capitalization variants." %}
{% include figure.html src="/assets/img/projects/indian-food/flavors-filtered.jpg" kind="data" caption="Why the story says 58.58% spicy: the donut's denominator is the 239 spicy, sweet and neutral dishes." %}
</div>

**Diet and course.** 224 dishes (88.9%) are vegetarian. The North East is evenly split, with 12 of each. Drilling into flavor turns a count into a menu question: **85 of 91 sweet dishes are desserts**, and 74% of spicy dishes are main courses.

<div class="fig-grid">
{% include figure.html src="/assets/img/projects/indian-food/diet-by-region.jpg" kind="data" caption="Vegetarian and non-vegetarian dishes by region." %}
{% include figure.html src="/assets/img/projects/indian-food/course-by-flavor.jpg" kind="data" caption="Course composition within the three main flavor groups." %}
</div>

**Complexity and ratings.** Most dishes (76%) list 4–6 ingredients. The median prep plus cook time is **50 minutes**, but a long tail pulls the mean up to about 77. Ratings span 1–10, and ingredient count shows only a weak link to rating (correlation ≈ 0.09).

<div class="fig-grid">
{% include figure.html src="/assets/img/projects/indian-food/ingredient-counts.jpg" kind="data" caption="Ingredient counts per dish, using the workbook's comma-based formula." %}
{% include figure.html src="/assets/img/projects/indian-food/rating-distribution.jpg" kind="data" caption="Distribution of recorded ratings and the workbook's 1–3 / 4–7 / 8–10 groups." %}
</div>

<div class="fig-grid">
{% include figure.html src="/assets/img/projects/indian-food/prep-cook-time.jpg" kind="data" caption="Preparation vs cooking time: all records, and a close-up of the main cluster." %}
{% include figure.html src="/assets/img/projects/indian-food/ingredients-vs-rating.jpg" kind="data" caption="Ingredient count against rating; bubble size shows how many dishes share a point." %}
</div>

## From dashboards to business questions

We framed the dashboards as a starting point for research, not as proof of demand:

- **Menu exploration:** shortlist regional dishes and flavor and course combinations to research further
- **Dietary mix:** balance vegetarian and non-vegetarian options, then validate with local customers
- **Operational feasibility:** use time and ingredient complexity as early signals, then check real prep, staffing and cost
- **Customer validation:** test concepts through interviews, surveys or a small menu pilot

{% include figure.html src="/assets/img/projects/indian-food/next-steps.jpg" kind="proposed" caption="Proposed next steps from dashboard exploration to market validation." %}

## Lessons

- **State the denominator.** The same 140 spicy dishes are 55.6% or 58.6% depending on the filter.
- **Dish counts aren't demand.** A region having more listed dishes says nothing about customers or sales.
- **Clean categories first.** Capitalization differences ("Spicy" and "spicy") split groups until they're merged.
- **Proxies have limits.** Counting commas approximates ingredient count, and rating provenance needs to be known before drawing quality conclusions.

## Stack

Tableau (packaged workbook, Hyper extracts) · calculated fields · grouping · filters and highlight actions · maps · dashboards · Tableau Story
