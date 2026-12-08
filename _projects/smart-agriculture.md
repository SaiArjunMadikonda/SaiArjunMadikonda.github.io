---
title: IoT Smart Agriculture System (Standalone Arduino)
date: 2020-10-05
category: academic
tags: [arduino uno, soil moisture, irrigation, iot]
summary: "Contributed to an Arduino Uno irrigation prototype that reads soil moisture, temperature and humidity, drives watering logic, and shows live readings on a mobile view."
role: "Project contributor"
org: "GITAM University"
---

I contributed to a standalone smart-agriculture prototype built around an **Arduino Uno**. It connects soil and environmental sensing to irrigation control, with live readings in a mobile-connected view.

<div class="fig-grid">
{% include figure.html src="/assets/img/projects/arduino/concept-bench.jpg" kind="ai" caption="Concept image of an Arduino with soil and humidity sensors on a potted plant." %}
{% include figure.html src="/assets/img/projects/arduino/concept-garden.jpg" kind="ai" caption="Concept image of sensor-driven irrigation in a raised garden bed." %}
</div>

## My role

I was a **contributor** on this prototype. The project materials describe the system as a whole and don't separate my circuit, code or dashboard work from the rest of the team's, so I describe the system rather than claim specific components.

## The problem

Watering by routine or by eye wastes water when soil is already wet, and stresses plants when it's dry. The project explored how a small-scale system could observe growing conditions and reduce the need for constant manual monitoring.

## Objectives

- **Monitor conditions:** collect soil-moisture, temperature and humidity readings continuously
- **Automate irrigation:** use controller logic and an actuator to operate a watering mechanism
- **Improve visibility:** show readings on a mobile-connected dashboard
- **Check behaviour:** confirm inputs, displayed values and watering actions behave as intended

## How it works

1. **Sense:** a soil-moisture sensor reads conditions near its probe, while temperature and humidity add context about the air.
2. **Decide:** the Arduino Uno reads the inputs, checks they're usable and evaluates the watering rule.
3. **Act:** actuator logic switches the watering mechanism on or off.
4. **Show:** live readings appear on a mobile-connected view.

{% include figure.html src="/assets/img/projects/arduino/architecture.jpg" kind="diagram" caption="System architecture: sensors → Arduino Uno → control → irrigation, with a mobile view." %}

<div class="fig-grid">
{% include figure.html src="/assets/img/projects/arduino/sensor-roles.jpg" kind="diagram" caption="Roles of the soil sensor, temperature/humidity sensor, microcontroller and actuator." %}
{% include figure.html src="/assets/img/projects/arduino/hardware-blocks.jpg" kind="diagram" caption="Functional hardware blocks (not a wiring diagram)." %}
</div>

<div class="fig-grid">
{% include figure.html src="/assets/img/projects/arduino/control-cycle.jpg" kind="diagram" caption="Control cycle: read → validate → decide → report." %}
{% include figure.html src="/assets/img/projects/arduino/monitoring-mockup.jpg" kind="illustrative" caption="A mockup of the mobile monitoring view, with placeholder values." %}
</div>

**What's documented:** soil-moisture, temperature and humidity sensing; Arduino Uno actuator logic for watering; and live readings shown in a mobile-connected view. The specific sensor models, watering thresholds and the mobile app or connection method aren't recorded.

## Lessons and design recommendations

The points below are general design recommendations for this kind of system. They aren't confirmed features of the original prototype.

- **Calibration matters.** A raw soil reading only means something once it's related to known dry and wet conditions in the actual soil.
- **Avoid rapid switching.** Separate on and off thresholds (hysteresis) stop a pump from chattering around one boundary.
- **Fail safely.** A missing sensor reading needs a defined, safe output, not an accidental "water forever".

<div class="fig-grid">
{% include figure.html src="/assets/img/projects/arduino/calibration.jpg" kind="diagram" caption="Calibrating a soil sensor against known dry and wet conditions." %}
{% include figure.html src="/assets/img/projects/arduino/synthetic-moisture.jpg" kind="illustrative" caption="How on/off thresholds drive the watering output, using synthetic values." %}
</div>

<div class="fig-grid">
{% include figure.html src="/assets/img/projects/arduino/test-scenarios.jpg" kind="proposed" caption="Test scenarios: dry/wet input, sensor disconnect, water actuation and mobile link." %}
{% include figure.html src="/assets/img/projects/arduino/safeguards.jpg" kind="diagram" caption="Operating safeguards: thresholds, short cycling, power and loss of reading." %}
</div>

## How it differs from the ECIL project

This build focuses on standalone soil-driven irrigation and monitoring. The [ECIL project](/projects/iot-smart-agriculture-ecil) focused on environmental sensing and robotics for field navigation.

## Stack

Arduino Uno · soil-moisture sensor · temperature/humidity sensor · actuator control · mobile dashboard
