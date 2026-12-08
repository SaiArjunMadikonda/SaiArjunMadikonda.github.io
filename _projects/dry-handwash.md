---
title: Touchless Fog-Based Handwash
date: 2021-04-15
category: academic
tags: [embedded, microcontroller, proximity sensing, touchless]
summary: "A touchless dispenser prototype: a proximity sensor and microcontroller activate an actuator that turns liquid into a fine mist, exploring lower-water handwashing."
role: "Project lead"
org: "GITAM University"
---

An embedded-systems prototype for **touchless handwashing**. A **proximity sensor** detects hands near the device, a **microcontroller** decides when to act, and an **actuator** produces a **fine mist** instead of a running stream. The goal was to explore lower-water, contact-free hand cleaning.

<div class="fig-grid">
{% include figure.html src="/assets/img/projects/fog-handwash/ai-generated-concept-overview.jpg" kind="ai" caption="Concept image of a touchless mist dispenser at a sink." %}
{% include figure.html src="/assets/img/projects/fog-handwash/ai-generated-prototype-workbench.jpg" kind="ai" caption="Concept image of a dispenser prototype with its electronics on a workbench." %}
</div>

{% include figure.html src="/assets/img/projects/fog-handwash/project-snapshot.jpg" kind="diagram" caption="Project at a glance: proximity input, embedded control, mist output, touchless use." %}

## The problem

Conventional taps run water continuously and need to be touched. A touchless device that delivers **fine droplets only while hands are present** could cut water use and avoid shared contact points. Whether it actually saves water, and whether it cleans as well, are separate questions that each need their own measurement.

## My role

I led the touchless fog-based handwash project, bringing together proximity sensing, embedded control and fine-mist delivery in a prototype concept.

## How it works

{% include figure.html src="/assets/img/projects/fog-handwash/reconstructed-architecture.jpg" kind="diagram" caption="Architecture: proximity sensing → controller → actuator → mist output, with power and liquid supply." %}

The documented design uses proximity sensing, microcontroller control and an actuator that converts liquid into fine droplets:

1. **Detect:** a proximity sensor signals when a hand is near
2. **Decide:** the microcontroller reads the signal and applies the control logic
3. **Actuate:** it switches the mist mechanism on
4. **Deliver:** fine droplets are directed toward the hands

The exact activation range, timing and shutoff behaviour aren't recorded in the project materials. Stopping output when the hands leave is the intended behaviour shown in the example design below, not a confirmed record of how the prototype behaved.

<div class="fig-grid">
{% include figure.html src="/assets/img/projects/fog-handwash/illustrative-device-layout.jpg" kind="illustrative" caption="A conceptual device layout: sensor, reservoir, mist unit and nozzle (not a schematic)." %}
{% include figure.html src="/assets/img/projects/fog-handwash/sensor-detection.jpg" kind="illustrative" caption="An illustrative sensing area around the dispenser." %}
</div>

<div class="fig-grid">
{% include figure.html src="/assets/img/projects/fog-handwash/control-and-liquid-paths.jpg" kind="diagram" caption="Two linked paths: the control signal switches the actuator, and the liquid path produces the mist." %}
{% include figure.html src="/assets/img/projects/fog-handwash/mist-journey.jpg" kind="diagram" caption="The liquid-to-mist journey: reservoir → mist unit → outlet → hands." %}
</div>

## Control logic (example design)

One clear way to structure the controller is as a simple state machine: idle, detect, dispense, stop. This is an **example design** for explaining the logic, not a confirmed record of the prototype's firmware. Any real design also needs defined behaviour for abnormal conditions such as a sensor failure, an empty reservoir or a loss of power.

<div class="fig-grid">
{% include figure.html src="/assets/img/projects/fog-handwash/example-control-flow.jpg" kind="illustrative" caption="Touchless activation as a state flow, including abnormal conditions." %}
{% include figure.html src="/assets/img/projects/fog-handwash/synthetic-timing-example.jpg" kind="illustrative" caption="Example timing of hand detection and mist output (synthetic timing)." %}
</div>

{% include figure.html src="/assets/img/projects/fog-handwash/user-journey.jpg" kind="illustrative" caption="An example use sequence: approach, detect, dispense, finish." %}

## Measuring it properly

Two claims are easy to blur together. **Water efficiency** needs a like-for-like comparison of dispensed volume against a baseline. **Hand hygiene** needs its own validation. A fine mist on its own doesn't establish cleaning effectiveness.

<div class="fig-grid">
{% include figure.html src="/assets/img/projects/fog-handwash/water-vs-hygiene-evidence.jpg" kind="diagram" caption="Water use and hand hygiene are separate questions that need different evidence." %}
{% include figure.html src="/assets/img/projects/fog-handwash/proposed-water-measurement.jpg" kind="proposed" caption="How to measure water use: baseline → prototype → compare → interpret." %}
</div>

{% include figure.html src="/assets/img/projects/fog-handwash/water-test-setup.jpg" kind="proposed" caption="A comparable water-use test: record the volume per use for the baseline and for the prototype." %}

## Testing and design challenges

<div class="fig-grid">
{% include figure.html src="/assets/img/projects/fog-handwash/proposed-test-scenarios.jpg" kind="proposed" caption="Test scenarios: hand enters, stays, leaves, false triggers, and a power or sensor fault." %}
{% include figure.html src="/assets/img/projects/fog-handwash/testing-conditions.jpg" kind="proposed" caption="Conditions to test: hand removal, empty supply, sensor problems, power interruption." %}
</div>

{% include figure.html src="/assets/img/projects/fog-handwash/challenges-and-improvements.jpg" kind="diagram" caption="Design challenges: sensing range, mist delivery, power and liquid separation, user interaction." %}

- **Sensing:** distance, angle and background all affect detection, so the detection region has to be tuned
- **Mist delivery:** droplet output and coverage vary and need consistent maintenance
- **Power and liquid:** keep electrical and fluid components separate, and handle low or empty supply
- **Fail safe:** a sensor fault or power loss should stop the output, not leave it running (a design requirement, not a tested result)

## Stack

Microcontroller · proximity sensor · actuator / mist mechanism · embedded control logic · touchless interaction
