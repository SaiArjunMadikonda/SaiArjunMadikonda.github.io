---
title: Hand-Gesture Mouse Control (OpenCV)
date: 2021-04-28
category: academic
tags: [python, opencv, computer vision, hci]
summary: "A camera-based, hands-free pointer: Python and OpenCV color segmentation and contour tracking turn a hand's position in the video into cursor movement."
role: "Project lead"
org: "GITAM University"
---

A computer-vision project that lets a person **move the mouse pointer by moving their hand** in front of a camera. Built with **Python and OpenCV**, it segments the hand by color, tracks its contour, and maps the tracked point to screen coordinates. The motivation was hands-free, more accessible interaction with a computer.

<div class="fig-grid">
{% include figure.html src="/assets/img/projects/gesture-mouse/ai-generated-concept-overview.jpg" kind="ai" caption="Concept image of a person controlling a laptop pointer with a hand gesture." %}
{% include figure.html src="/assets/img/projects/gesture-mouse/ai-generated-tracking-closeup.jpg" kind="ai" caption="Concept image of a tracked hand mapped to an on-screen cursor." %}
</div>

{% include figure.html src="/assets/img/projects/gesture-mouse/project-snapshot.jpg" kind="diagram" caption="Project at a glance: camera input, OpenCV processing, coordinate mapping, cursor output." %}

## The problem

A mouse or trackpad assumes the user can grip and move a device precisely. A camera that follows the hand offers a **touch-free alternative**. To make it work, the system has to find the hand reliably in every frame, turn that into a stable point, and move the cursor without jitter or accidental actions.

## My role

I led the development of the hand-gesture mouse-control project, bringing together the camera input, the OpenCV color-segmentation and contour-tracking workflow, and the mapping from hand movement to cursor movement.

## How it works

{% include figure.html src="/assets/img/projects/gesture-mouse/reconstructed-architecture.jpg" kind="diagram" caption="Architecture: camera → segment → track → control." %}

1. **Capture:** read frames from the camera
2. **Segment:** apply color rules to create a mask of the target and reduce visual noise
3. **Track:** find contours in the mask and choose a tracked point
4. **Map:** scale that point from the camera's control region to screen coordinates
5. **Control:** update the cursor position in real time

<div class="fig-grid">
{% include figure.html src="/assets/img/projects/gesture-mouse/segmentation-and-contours.jpg" kind="illustrative" caption="From a camera frame to a color mask to a tracked contour point (conceptual, not a screenshot)." %}
{% include figure.html src="/assets/img/projects/gesture-mouse/example-coordinate-mapping.jpg" kind="illustrative" caption="Mapping a point in the camera's tracking region to the matching screen position (example dimensions)." %}
</div>

<div class="fig-grid">
{% include figure.html src="/assets/img/projects/gesture-mouse/mapping-grid.jpg" kind="illustrative" caption="Camera space to screen space: each region of the control area maps to the same relative screen position." %}
{% include figure.html src="/assets/img/projects/gesture-mouse/illustrative-interface.jpg" kind="illustrative" caption="Camera view with the detected point, and the resulting cursor on screen (mockup)." %}
</div>

**Per-frame control logic.** Each frame is read, segmented, tracked and mapped. A sensible rule when no valid hand is detected is to hold the cursor still rather than let it jump to noise.

{% include figure.html src="/assets/img/projects/gesture-mouse/example-control-flow.jpg" kind="illustrative" caption="Control flow for a single frame, with a branch that pauses cursor updates when tracking is lost." %}

## Engineering challenges

Color-and-contour tracking is sensitive to its environment. The project was tested under **varied lighting conditions**, which is where most of the difficulty lies:

- **Lighting:** shadows and changing light alter colors and break the mask
- **Background:** similar-colored objects create false contours
- **Occlusion and frame edges:** a partly hidden hand, or one leaving the frame, needs a safe response
- **Jitter:** small tracking noise becomes a shaky cursor

<div class="fig-grid">
{% include figure.html src="/assets/img/projects/gesture-mouse/tracking-conditions.jpg" kind="diagram" caption="What makes camera-based tracking harder: lighting, background, occlusion and frame edges." %}
{% include figure.html src="/assets/img/projects/gesture-mouse/challenges-and-improvements.jpg" kind="diagram" caption="Design trade-offs for a color-and-contour pipeline." %}
</div>

<div class="fig-grid">
{% include figure.html src="/assets/img/projects/gesture-mouse/synthetic-smoothing-example.jpg" kind="illustrative" caption="Smoothing a noisy position signal to reduce cursor jitter, using synthetic values." %}
{% include figure.html src="/assets/img/projects/gesture-mouse/tracking-recovery.jpg" kind="proposed" caption="A recovery design for when tracking is interrupted: hold, wait for the target, resume." %}
</div>

## Interaction design

Beyond moving the pointer, a usable system needs distinct, deliberate actions, and a way to stop safely.

<div class="fig-grid">
{% include figure.html src="/assets/img/projects/gesture-mouse/possible-gesture-actions.jpg" kind="proposed" caption="Possible gesture controls: move, select, and pause." %}
{% include figure.html src="/assets/img/projects/gesture-mouse/interaction-journey.jpg" kind="illustrative" caption="An example interaction journey: start, find the hand, move, pause." %}
</div>

## How to evaluate it

<div class="fig-grid">
{% include figure.html src="/assets/img/projects/gesture-mouse/proposed-test-scenarios.jpg" kind="proposed" caption="Test scenarios: lighting changes, background colors, tracking area, tracking loss and repeatability." %}
{% include figure.html src="/assets/img/projects/gesture-mouse/evaluation-dimensions.jpg" kind="proposed" caption="What to measure: detection, responsiveness, position error and user experience." %}
</div>

## What I'd improve

Add smoothing to steady the cursor, use separate enter and exit conditions to avoid accidental clicks, calibrate for the room's lighting, and measure detection rate, latency and pointing accuracy with real users rather than relying on demos.

## Stack

Python · OpenCV · color segmentation · contour detection · coordinate mapping · cursor control
