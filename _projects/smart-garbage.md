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

## The problem

Collection teams often don't know which bins are close to full until someone visits them. Fixed schedules cause unnecessary trips to near-empty bins while fast-filling bins overflow. We explored how a sensor-enabled bin could report its own condition and support better collection decisions.

## My role

As team lead I framed the monitoring problem and coordinated the sensor → controller → dashboard workflow, connecting how the device behaved physically to how the information would be used. The team worked across sensing, embedded logic, calibration and connected reporting.

## How it works

1. **Sense:** the ultrasonic sensor sends a pulse and times its echo off the waste surface. Distance ≈ echo time × speed of sound ÷ 2.
2. **Calibrate:** two reference distances per bin (empty and full) turn a distance into a fill estimate: `fill % = (empty − measured) ÷ (empty − full) × 100`.
3. **Classify:** threshold logic on the Arduino converts the estimate into a status, such as normal, warning or full.
4. **Report:** an IoT module sends the update to a remote dashboard, where bins needing attention stand out.

## Engineering challenges

- **Noisy readings.** Waste surfaces are uneven, soft or angled, so one reading is a local height estimate. Validating readings, and treating a missing echo as an error rather than a "full" bin, matters more than the formula.
- **Calibration per bin.** Bins differ in shape and sensor placement, so each needs its own empty and full references.
- **Stale data.** A dashboard has to distinguish a full bin from a device that has stopped reporting.

## Extension: collection routing

We discussed using bin status to plan collection routes, picking the bins that need service and then planning an efficient path between them. This was explored as a next step on top of reliable monitoring.

## What I'd improve

Smooth readings over several samples, use separate enter and clear thresholds to avoid repeated alerts, show the last-update time for each bin, and run a measured pilot that tracks overflows and unnecessary visits against a baseline.

## Stack

Arduino · ultrasonic distance sensor · IoT communication module · threshold logic · dashboard
