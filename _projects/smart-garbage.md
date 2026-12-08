---
title: Smart Garbage Monitoring System (IoT)
date: 2021-05-20
category: academic
tags: [arduino, iot, ultrasonic sensing, embedded]
summary: "Led a team building an Arduino and ultrasonic-sensor bin monitor that turns a distance reading into a fill status on a remote dashboard."
role: "Project lead (academic team)"
org: "GITAM University"
---

I led an academic IoT project that used an Arduino and an ultrasonic sensor to monitor how full a waste bin is, and to report that status to a remote dashboard instead of relying on manual inspection.

{% include figure.html src="/assets/img/projects/garbage/snapshot.jpg" kind="diagram" caption="Project at a glance: ultrasonic sensing, Arduino control, a monitoring dashboard and alerts." %}

## The problem

Collection teams often don't know which bins are close to full until someone visits them. Fixed schedules cause unnecessary trips to near-empty bins while fast-filling bins overflow. We explored how a sensor-enabled bin could report its own condition and support better collection decisions.

## My role

As team lead I framed the monitoring problem and coordinated the sensor → controller → dashboard workflow, connecting how the device behaved physically to how the information would be used. The team worked across sensing, embedded logic, calibration and connected reporting.

## How it works

1. **Sense:** the ultrasonic sensor sends a pulse and times its echo off the waste surface. Distance ≈ echo time × speed of sound ÷ 2.
2. **Estimate fill:** the distance reading is converted into a fill estimate. One illustrative way to do it is with two reference distances per bin (empty and full): `fill % = (empty − measured) ÷ (empty − full) × 100`. The exact calibration method used in the original prototype isn't recorded in the project materials.
3. **Classify:** threshold logic on the Arduino converts the estimate into a status, such as normal, warning or full.
4. **Report:** an IoT module sends the update to a remote dashboard, where bins needing attention stand out.

{% include figure.html src="/assets/img/projects/garbage/architecture.jpg" kind="diagram" caption="System architecture: sensor → controller → communication → monitoring." %}

<div class="fig-grid">
{% include figure.html src="/assets/img/projects/garbage/sensor-geometry.jpg" kind="illustrative" caption="How one distance reading becomes a fill estimate. The values are example calibration numbers." %}
{% include figure.html src="/assets/img/projects/garbage/calibration-curve.jpg" kind="illustrative" caption="Converting distance to fill percentage with an empty reference of 40 cm and a full reference of 8 cm (example)." %}
</div>

<div class="fig-grid">
{% include figure.html src="/assets/img/projects/garbage/thresholds.jpg" kind="illustrative" caption="Turning a fill estimate into normal, warning and full statuses (example thresholds)." %}
{% include figure.html src="/assets/img/projects/garbage/device-logic.jpg" kind="diagram" caption="Device logic: measure → validate → calculate → report, with an error path for failed readings." %}
</div>

<div class="fig-grid">
{% include figure.html src="/assets/img/projects/garbage/message-fields.jpg" kind="illustrative" caption="What one monitoring update can contain. The field values are fictional." %}
{% include figure.html src="/assets/img/projects/garbage/dashboard-mockup.jpg" kind="illustrative" caption="A dashboard mockup with fictional bins, not a screenshot of the original." %}
</div>

## Engineering challenges

- **Noisy readings.** Waste surfaces are uneven, soft or angled, so one reading is a local height estimate. Validating readings, and treating a missing echo as an error rather than a "full" bin, matters more than the formula.
- **Calibration per bin.** Bins differ in shape and sensor placement, so each needs its own empty and full references.
- **Stale data.** A dashboard has to distinguish a full bin from a device that has stopped reporting.

<div class="fig-grid">
{% include figure.html src="/assets/img/projects/garbage/fill-over-time.jpg" kind="illustrative" caption="A synthetic fill history showing a threshold crossing and an emptying event." %}
{% include figure.html src="/assets/img/projects/garbage/reliability.jpg" kind="diagram" caption="Reliability questions: sensor readings, connectivity, alert noise and installation." %}
</div>

{% include figure.html src="/assets/img/projects/garbage/validation-plan.jpg" kind="proposed" caption="How to validate the prototype: test cases and expected behaviour." %}

## Extension: collection routing

We discussed using bin status to plan collection routes, picking the bins that need service and then planning an efficient path between them. This is an **extension** explored as a next step on top of reliable monitoring, not an implemented or measured result.

<div class="fig-grid">
{% include figure.html src="/assets/img/projects/garbage/alert-to-collection.jpg" kind="diagram" caption="From a full-bin alert to a collection visit and a follow-up reading." %}
{% include figure.html src="/assets/img/projects/garbage/route-extension.jpg" kind="proposed" caption="Route planning as a possible extension, shown on an illustrative road network." %}
</div>

## What I'd improve

Smooth readings over several samples, use separate enter and clear thresholds to avoid repeated alerts, show the last-update time for each bin, and run a measured pilot that tracks overflows and unnecessary visits against a baseline.

## Stack

Arduino · ultrasonic distance sensor · IoT communication module · threshold logic · dashboard
