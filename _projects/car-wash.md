---
title: PLC-Based Water Recycling Car Wash System (BHEL)
date: 2020-08-25
category: academic
tags: [plc, ladder logic, industrial automation, water reuse]
summary: "Contributed to an industrial-automation project sequencing wash, rinse and dry stages with PLC ladder logic, alongside a water filtration and reuse loop."
role: "Project contributor"
org: "Associated with BHEL"
---

I contributed to an industrial-automation project associated with **BHEL** that explored a PLC-controlled car wash with water recycling. It was validated through simulation and hardware testing.

## The problem

A car wash coordinates several physical stages and uses a lot of water. The project explored two linked ideas: a **PLC** that sequences the process reliably, and a **water-recovery path** that collects, filters and reuses wash water.

## Objectives

- **Sequence operations:** coordinate wash, rinse and dry stages from one controller
- **Detect the vehicle:** use proximity sensing to trigger and track the cycle
- **Reuse water:** collect and filter used wash water for a suitable reuse path
- **Validate:** test sequence and control behaviour in simulation and on hardware

## How it works

**Control path.** Proximity sensors provide input signals. Ladder logic in the PLC evaluates them each scan and drives the outputs for each stage:

1. **Detect:** a proximity input signals a vehicle is in position
2. **Wash:** the sequence enables the washing equipment
3. **Rinse:** it transitions to rinsing
4. **Dry:** it enables drying, then completes or resets the cycle

**Water path.** Used wash water is collected, filtered and stored so it can be reused in the wash.

## Lessons

- **Define every transition.** A sequence needs explicit start, completion and fault conditions for each stage, not just the happy path.
- **Control logic isn't safety logic.** Real equipment needs proper interlocks and a safety review beyond process sequencing.
- **"Recycled" needs a definition.** Reuse claims depend on what the water is used for and what quality it must meet.

## Stack

PLC · ladder logic · proximity sensors · filtration and recirculation · simulation and hardware testing
