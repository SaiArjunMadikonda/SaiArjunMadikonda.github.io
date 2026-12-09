---
title: "Huddle Up: Community Events & Smart Group Matching"
date: 2026-11-25
featured: true
category: personal
tags: [next.js, typescript, prisma, supabase, vercel]
summary: "A community events platform that forms small interest-based groups under hard constraints, live on Vercel."
role: "Author"
links:
  - { label: "Live site", url: "https://huddle-up-pi.vercel.app", icon: "fas fa-external-link-alt" }
  - { label: "GitHub repository", url: "https://github.com/SaiArjunMadikonda/Event--Org", icon: "fab fa-github" }
---

A platform that helps people turn a shared interest into a real-world meetup with a small group. An organizer creates an event, people register and pick interests, the system proposes small groups, the organizer reviews and publishes them, and each attendee sees their group.


## Group-matching engine
A pure TypeScript module with Vitest tests. It forms interest-based groups under **hard rules**, and reports anyone it can't place. **Before publishing, the app rechecks group assignments against current registrations, group-size rules and block relationships.** The engine's rules:
- Only registered attendees are placed, and nobody is placed twice (also enforced by a database unique constraint)
- Every group stays within the event's min–max size, using the fewest, most even groups (14 people at 4–6 → 5, 5, 4)
- People who blocked each other aren't placed in the same group when a preview is generated. The matching process checks block relationships and registrations again before groups are published
- Anyone left unassigned is shown with the reason

## Platform
- Sign-in through Supabase Auth (email magic link or Google). Participants apply to become organizers, and existing organizers approve them.
- Organizer dashboard: create events, preview and publish groups, triage **Suggest an Activity** requests
- Time-zone-aware scheduling and privacy-conscious group views (first names only)
- Deployed on Vercel next to a Supabase Postgres database, with CI on GitHub Actions

## Stack
Next.js · TypeScript · React · Prisma · Supabase (Postgres + Auth) · Vitest · Vercel · GitHub Actions
