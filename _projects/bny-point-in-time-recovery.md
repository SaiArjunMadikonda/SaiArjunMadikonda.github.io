---
title: Point-in-Time Recovery for an ETF Basket Application
date: 2026-08-01
featured: true
category: professional
tags: [resilience, aws s3, rest api, disaster recovery]
summary: "S3-based transaction capture and replay to recover a 15-module ETF basket app to a point in time."
role: "Co-developer with one other engineer"
org: "BNY"
---

Capturing transactions outside the normal database path so an application can recover to a point in time after a bad change.

## The problem
A replica faithfully copies bad changes as well as good ones. The team needed a way to preserve transaction information independently, so data could be located and replayed after a disruption or an erroneous change.

## My role
I built the capability together with another developer for an ETF basket application with **15 modules**.

## How it works
1. Business transactions in basket workflows are captured with timestamps
2. Captured transactions are stored in **Amazon S3**, organized by module and date
3. A **REST API** lists stored transactions for a given period
4. A recovery/replay process uses the captured data to restore state

## Outcome
Reduced potential data-loss exposure (recovery point) from **up to 24 hours to near real time**.

## Stack
AWS S3 · REST API · SQL Server · React (dashboard)
