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

## Lessons

- **Calibration matters.** A raw soil reading only means something once it's related to known dry and wet conditions in the actual soil.
- **Avoid rapid switching.** Separate on and off thresholds (hysteresis) stop a pump from chattering around one boundary.
- **Fail safely.** A missing sensor reading needs a defined, safe output, not an accidental "water forever".

## How it differs from the ECIL project

This build focuses on standalone soil-driven irrigation and monitoring. The [ECIL project](/projects/iot-smart-agriculture-ecil) focused on environmental sensing and robotics for field navigation.

## Stack

Arduino Uno · soil-moisture sensor · temperature/humidity sensor · actuator control · mobile dashboard
