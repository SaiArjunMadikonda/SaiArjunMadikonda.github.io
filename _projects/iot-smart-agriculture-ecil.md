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

Bluetooth control and autonomy are different operating ideas. Bluetooth carries commands from a nearby controller, while autonomy means the robot decides locally based on its program. The project explored both.

## Lessons

- **Air humidity isn't soil moisture.** Ambient readings give context, but watering decisions need a root-zone measurement.
- **Field ≠ bench.** Sensor placement, power, connectivity loss and terrain affect a field robot very differently from a bench demo.

## Stack

Arduino · DHT temperature/humidity sensor · Bluetooth module · motor control · embedded C
