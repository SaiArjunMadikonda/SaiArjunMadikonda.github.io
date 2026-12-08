---
title: IoT-Based Smart Agriculture System (ECIL)
date: 2020-11-10
category: academic
tags: [arduino, robotics, dht sensor, bluetooth]
summary: "Contributed to a smart-farming prototype combining DHT environmental sensing, Arduino control, and Bluetooth-controlled and autonomous robot concepts for field tasks."
role: "Project contributor"
org: "Associated with ECIL"
---

I contributed to a smart-agriculture prototype associated with **ECIL** that brought together environmental sensing, Arduino-based control and robotics for field activities like irrigation and navigation.

<div class="fig-grid">
{% include figure.html src="/assets/img/projects/ecil/concept-bench-robot.jpg" kind="ai" caption="Concept image of a sensor-equipped Arduino robot on a workbench." %}
{% include figure.html src="/assets/img/projects/ecil/concept-field-robot.jpg" kind="ai" caption="Concept image of a field robot and weather station in a crop field." %}
</div>

## My role

I was a **contributor** on this team project. The project materials describe the system as a whole and don't break down which components, code, circuit work or testing each team member handled. I can describe my specific part in conversation; it isn't listed here so that nothing is overstated.

## The problem

Small farms depend on manual observation and manual effort. The project explored how low-cost embedded systems and robots could help: sensing conditions around the crop and carrying out field tasks with less hands-on work.

## Objectives

- **Environmental awareness:** read air temperature and humidity around the prototype
- **Embedded control:** use an Arduino to interpret inputs and coordinate physical behaviour
- **Robotic operation:** explore both remote (Bluetooth) control and autonomous behaviour for navigation and irrigation
- **Demonstration:** bring hardware and software together so the behaviour could be shown and evaluated

## How it works

The system works in three layers:

1. **Sense:** a DHT sensor provides air temperature and relative humidity, which the controller reads and validates.
2. **Decide:** Arduino logic interprets sensor readings or incoming Bluetooth commands.
3. **Act:** the controller drives the robot's movement or an irrigation-related action.

Bluetooth control and autonomy are different operating ideas. Bluetooth carries commands from a nearby controller, while autonomy means the robot decides locally based on its program.

### What's documented vs. what was explored

| Area | Status in the project materials |
|---|---|
| DHT temperature and humidity sensing with Arduino logic | Part of the documented prototype |
| Bluetooth-controlled robot behaviour | Described in the project |
| Autonomous navigation and irrigation | Described as robot concepts explored in the project. The navigation method and how far it worked in the field aren't recorded |
| Whether all features ran on one device | Not recorded |

{% include figure.html src="/assets/img/projects/ecil/architecture.jpg" kind="diagram" caption="System architecture: DHT sensing → Arduino control → robot actuation → field actions, with Bluetooth remote input." %}

<div class="fig-grid">
{% include figure.html src="/assets/img/projects/ecil/control-paths.jpg" kind="diagram" caption="Two control paths: Bluetooth commands from a remote device, or local autonomous decision logic." %}
{% include figure.html src="/assets/img/projects/ecil/dht-pipeline.jpg" kind="diagram" caption="From a DHT reading to usable information: capture → check → interpret → use." %}
</div>

<div class="fig-grid">
{% include figure.html src="/assets/img/projects/ecil/field-workflow.jpg" kind="diagram" caption="Field workflow: observe → decide → act → review." %}
{% include figure.html src="/assets/img/projects/ecil/inputs-outputs.jpg" kind="diagram" caption="System inputs and outputs: environment, operator input, controller and field action." %}
</div>

{% include figure.html src="/assets/img/projects/ecil/synthetic-readings.jpg" kind="illustrative" caption="What temperature and humidity monitoring looks like, using synthetic data rather than readings from the project." %}

## Lessons

- **Air humidity isn't soil moisture.** Ambient readings give context, but watering decisions need a root-zone measurement.
- **Field ≠ bench.** Sensor placement, power, connectivity loss and terrain affect a field robot very differently from a bench demo.

<div class="fig-grid">
{% include figure.html src="/assets/img/projects/ecil/design-challenges.jpg" kind="diagram" caption="Design trade-offs: sensor placement, power, connectivity and autonomy." %}
{% include figure.html src="/assets/img/projects/ecil/test-plan.jpg" kind="proposed" caption="A practical test plan: sensor check, Bluetooth, movement and irrigation." %}
</div>

{% include figure.html src="/assets/img/projects/ecil/next-steps.jpg" kind="proposed" caption="Possible next steps: more field data, control boundaries, robust testing and operations." %}

## Stack

Arduino · DHT temperature/humidity sensor · Bluetooth module · motor control · embedded C
