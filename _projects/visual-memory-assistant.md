---
title: Visual Memory Assistant
date: 2026-12-01
category: personal
tags: [python, computer vision, yolov8, fastapi, sqlite]
summary: "A local app that analyzes prerecorded videos with an on-device object detector, then lets you search, review and track detected objects with timestamped evidence frames."
role: "Author"
links:
  - { label: "GitHub repository", url: "https://github.com/SaiArjunMadikonda/Visual-Memory-Assistant-", icon: "fab fa-github" }
diagrams:
  pipeline:
    caption: "Analysis pipeline. Everything runs locally on the CPU; by default the original upload is discarded after analysis."
    rows:
      - [ { t: "Add video", d: "upload or sample clip" }, { t: "Sample frames", d: "one per second, real timestamps" }, { t: "Detect objects", d: "YOLOv8n ONNX on CPU" }, { t: "Store", d: "SQLite: frames, boxes, scores" }, { t: "Search & review", d: "local web workspace" } ]
  search:
    caption: "From a question to evidence. Questions are translated into the same database query as the object selectors."
    rows:
      - [ { t: "Pick object or ask", d: "e.g. last cup detection" }, { t: "Query SQLite", d: "category, time, min score" }, { t: "Evidence frame", d: "timestamp + boxes + score" }, { t: "Review", d: "relabel, dismiss, bookmark" } ]
  tracking:
    caption: "How object tracks are built from saved detections. Tracks are estimates and can switch when similar objects cross."
    rows:
      - [ { t: "Saved boxes", d: "per sampled frame" }, { t: "Pair boxes", d: "same category, one-to-one" }, { t: "Score match", d: "overlap, size, motion" }, { t: "Bridge gap", d: "one missed sample ≤ 2.5 s" }, { t: "Track timeline", d: "first, last, gaps" } ]
---

**Visual Memory Assistant** answers questions like *"when was the cup last seen in this video?"* by analyzing **prerecorded videos locally** with an object detector. You get back the actual evidence frames at their playback time. It's a Python app with a FastAPI back end, a SQLite store and a browser workspace, and it runs entirely on the user's own computer.

## The problem

Finding the moment an object appears in a long recording usually means scrubbing through the video by hand. The app samples the video once, records which object categories the detector saw in each sampled frame, and makes that searchable across one recording or a whole local library. Every answer links back to a frame you can check yourself.

## My role

I built the project: the analysis pipeline, the search, review, tracking and evaluation features, and the local web workspace. The detector's YOLOv8 pre- and post-processing is adapted from the MIT-licensed *dsh-vision* project, and the pretrained model is Ultralytics YOLOv8n. Both are credited in the repository's `NOTICE.md`.

## How it works

{% include diagram.html id="pipeline" %}

1. **Add a video:** upload a recording (MP4, M4V, MOV, WebM, MKV or AVI, up to 10 minutes and 200 MiB) or try the included sample clips
2. **Sample frames:** a background worker takes the first decoded frame at or after each whole second. PyAV reads each frame's real presentation timestamp, so variable-frame-rate clips keep correct playback times.
3. **Detect objects:** a CPU **ONNX Runtime** session runs **YOLOv8n**, with a 0.35 score threshold and per-class non-maximum suppression, so overlapping objects of different categories both survive
4. **Store evidence:** SQLite keeps each sample's timestamp, evidence JPEG, labels, confidence scores and normalized bounding boxes. Only completed analyses are searchable.

## Search and review

{% include diagram.html id="search" %}

- **Search** one recording or the whole library: filter by category, by a second category in the same frame, by playback time or by minimum model score, and ask for the first, last or all matches
- **Ask a question:** supported English questions ("Show frames with a cup and a dining table") are translated into the same database query. Unsupported wording or objects get an explanation instead of a guess.
- **Visual moments** group matching timestamps no more than 1.5 seconds apart, and each one expands into its real frames
- **Review detections:** change a predicted category, dismiss a false detection or restore the original. Searches reflect the review, while the original model score stays attached to the prediction.
- **Bookmarks** keep important evidence frames across restarts
- **Short replays** (opt-in) keep the original video locally so a result can play about two seconds either side of the frame

## Object tracking

{% include diagram.html id="tracking" %}

Tracking works from the saved boxes and playback times. At each sample it pairs boxes of the same category one-to-one, using overlap, relative size and estimated motion. It can bridge **one missed sample within 2.5 seconds**; longer gaps start a new track. The timeline marks missed samples explicitly. A disappearance time is bounded by the samples on either side, not known exactly.

## My Items (user-confirmed sightings)

The detector only knows **categories** such as "cup", so it can't tell *your* red mug from any other cup. In **My Items**, **you** click a detection or draw a box, name the item (for example "My red mug"), and confirm. You can optionally add a **place and the local time filming began** for each recording. Then "Where did I last see my red mug?" returns the latest *confirmed* sighting, ordered by recording start time plus playback offset. The item's identity and the place both come from you, not from the model.

## Evaluation

For a chosen recording and category, you label frames as **present** or **absent**. The app scores each labeled frame against the original detector output and reports correct detections, correct absences, false alarms and misses, with **precision** and **recall**. Object counts and box placement aren't part of this evaluation.

## Privacy and storage

- **Local processing:** analysis runs on the user's CPU, and the app serves a workspace at `127.0.0.1`
- **Uploads aren't kept by default:** the original video is discarded after analysis unless you opt in to replays
- **Delete video** removes the recording and everything linked to it: retained footage, evidence, bookmarks, corrections and evaluation labels

## Limitations

- It detects the **80 supported COCO categories** in **sampled frames** (about one per second), so it doesn't record what happened between samples.
- A **confidence score isn't a guarantee**: the detector can miss objects or mislabel them.
- Tracks are estimates, and similar objects that cross or move quickly can **switch track numbers**.
- It works on **prerecorded video only**. There's no live camera tracking and no GPS; any location comes from the place you type in.
- It doesn't recognize personal objects automatically. "My" items exist only because you confirmed them.

## Testing

The repository includes unit tests that use an isolated temporary database and the real model. They cover uploads, multiple categories, first/last/all queries, missing and unsupported categories, evidence JPEGs, deletion, unreadable files, irregular frame timestamps and tracking.

## Stack

Python 3.12 · FastAPI · Uvicorn · ONNX Runtime · YOLOv8n · OpenCV · PyAV · NumPy · SQLite · HTML / CSS / JavaScript · unittest
