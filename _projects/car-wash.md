---
title: PLC-Based Water Recycling Car Wash System (BHEL)
date: 2020-08-25
category: academic
tags: [plc, ladder logic, industrial automation, water reuse]
summary: "Contributed to an industrial-automation project sequencing wash, rinse and dry stages with PLC ladder logic, alongside a water filtration and reuse loop."
role: "Project contributor"
org: "Associated with BHEL"
---

I contributed to an industrial-automation project associated with **BHEL** that explored a PLC-controlled car wash with water recycling. The project description reports simulation and hardware testing. The exact simulation setup, the hardware that was physically tested, and the results aren't recorded in the materials I have.

<div class="fig-grid">
{% include figure.html src="/assets/img/projects/bhel/concept-bench.jpg" kind="ai" caption="Concept image of a PLC control panel and proximity sensor on a test rig." %}
{% include figure.html src="/assets/img/projects/bhel/concept-wash-bay.jpg" kind="ai" caption="Concept image of an automated wash bay with a water-recovery tank." %}
</div>

## My role

I was a **contributor** on this project. The materials don't separate my part (ladder logic, wiring, testing or documentation) from the rest of the team's, or describe BHEL's exact role beyond the project's association with it, so I don't claim more specific ownership here.

## The problem

A car wash coordinates several physical stages and uses a lot of water. The project explored two linked ideas: a **PLC** that sequences the process reliably, and a **water-recovery path** that collects, filters and reuses wash water.

## Objectives

- **Sequence operations:** coordinate wash, rinse and dry stages from one controller
- **Detect the vehicle:** use proximity sensing to trigger and track the cycle
- **Reuse water:** collect and filter used wash water for a suitable reuse path
- **Validate:** test sequence and control behaviour, reported as simulation and hardware testing

## How it works

**Control path.** Proximity sensors provide input signals. Ladder logic in the PLC evaluates them each scan and drives the outputs for each stage:

1. **Detect:** a proximity input signals a vehicle is in position
2. **Wash:** the sequence enables the washing equipment
3. **Rinse:** it transitions to rinsing
4. **Dry:** it enables drying, then completes or resets the cycle

**Water path.** Used wash water is collected, filtered and stored so it can be reused in the wash.

{% include figure.html src="/assets/img/projects/bhel/architecture.jpg" kind="diagram" caption="System architecture: proximity detection → PLC ladder logic → wash equipment, with water recovery." %}

<div class="fig-grid">
{% include figure.html src="/assets/img/projects/bhel/stage-sequence.jpg" kind="diagram" caption="Stage sequence: detect → wash → rinse → dry." %}
{% include figure.html src="/assets/img/projects/bhel/plc-cycle.jpg" kind="diagram" caption="How a PLC works: read inputs → evaluate logic → update outputs → repeat." %}
</div>

<div class="fig-grid">
{% include figure.html src="/assets/img/projects/bhel/ladder-example.jpg" kind="illustrative" caption="Example ladder rungs showing AND conditions. This is not the original program." %}
{% include figure.html src="/assets/img/projects/bhel/synthetic-timing.jpg" kind="illustrative" caption="Wash, rinse and dry stages on an arbitrary time axis (synthetic timing)." %}
</div>

<div class="fig-grid">
{% include figure.html src="/assets/img/projects/bhel/water-recovery.jpg" kind="diagram" caption="The water-recovery path: collect → filter → store → reuse." %}
{% include figure.html src="/assets/img/projects/bhel/synthetic-water-comparison.jpg" kind="illustrative" caption="How fresh and reused water could be compared, using fictional values rather than a measured saving." %}
</div>

## Lessons

- **Define every transition.** A sequence needs explicit start, completion and fault conditions for each stage, not just the happy path.
- **Control logic isn't safety logic.** Real equipment needs proper interlocks and a safety review beyond process sequencing.
- **"Recycled" needs a definition.** Reuse claims depend on what the water is used for and what quality it must meet.

<div class="fig-grid">
{% include figure.html src="/assets/img/projects/bhel/evaluation-plan.jpg" kind="proposed" caption="How to evaluate the system: sensor response, stage sequence, water path and evidence." %}
{% include figure.html src="/assets/img/projects/bhel/engineering-considerations.jpg" kind="diagram" caption="Engineering considerations: sequencing, sensors, water quality and safety." %}
</div>

## Stack

PLC · ladder logic · proximity sensors · filtration and recirculation · simulation and hardware testing
