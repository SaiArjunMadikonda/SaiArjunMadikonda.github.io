---
title: AI Doc Verifier
date: 2026-11-20
featured: true
category: personal
tags: [ai, llm, github actions, documentation, python, openapi]
summary: "A GitHub Action that checks documentation claims against code and OpenAPI specs, with evidence for every finding."
role: "Author (extends Red Hat's Code-to-Docs)"
links:
  - { label: "GitHub repository", url: "https://github.com/SaiArjunMadikonda/ai-doc-verifier", icon: "fab fa-github" }
  - { label: "Review dashboard", url: "https://saiarjunmadikonda.github.io/ai-doc-verifier/", icon: "fas fa-external-link-alt" }
---

A GitHub Action that keeps documentation honest. I extended Red Hat's MIT-licensed [Code-to-Docs](https://github.com/redhat-community-ai-tools/code-to-docs) project, which proposes doc edits from code changes. My version adds **verification**: it checks documentation claims against the repository and shows reviewers the evidence for every finding.


## What I added
- **`[verify-docs]` documentation audit.** Deterministic checks (no LLM needed) cover API contracts, code examples, environment variables, CLI flags, file and function references, and version claims. Results roll up into a 0–100 health score, and new contradictions fail the build.
- **`[verify-api]` API contract verification.** Docs are checked against an OpenAPI spec, or against the API code itself when there is no spec. Code is read statically for FastAPI, Flask, Django, Express, Go, Spring, Rails and ASP.NET. Each claim is marked ✅ verified, ❌ contradicted (with a JSON pointer or `file:line` as evidence) or ❓ uncertain, never guessed.
- **Example checking.** `curl`, `requests`, `fetch` and raw HTTP examples are checked for path, method and parameters, and JSON samples are compared with the response schema.
- **Meeting-decision checks.** Decisions from Microsoft Teams transcripts or OneDrive notes are traced to the code. The workflow opens draft PRs with the proposed edit, the repository evidence and a release-note draft.
- **Interactive review dashboard.** Open a finding to see the documentation claim next to the code that supports or contradicts it.

## Stack
Python · GitHub Actions · Docker · OpenAPI · LLM backends · Microsoft Graph API · Jira / Confluence APIs · SQLite
