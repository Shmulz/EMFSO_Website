# EMFSO Website — Redesign Draft

A redesign draft/demo for emfso.org, the website for Electric Model Flyers of Southern Ontario (EMFSO), Shmulik's model airplane flying club in Vaughan, Ontario. Built 2026-08-20 as a **demo for the club board to review** — this does not touch the live site, and Shmulik is not the club's site administrator (that's a board member, "isaac"). Nothing gets pushed to GitHub or made public until Shmulik has reviewed and said go.

## Stack

Plain HTML/CSS/JS, no framework, no build step — same approach as [Warp9DronesWebsite](../Warp9DronesWebsite) and [HomeStateInspections](../HomeStateInspections). Runs on any static host (GitHub Pages included) with zero server-side requirements.

## Running locally

```
py -m http.server 4175
```
Then open http://localhost:4175/

## What's real vs. placeholder

All content (club history, field details, safety requirements, articles, membership pricing) is carried over from the current live site as of the 2026-08-20 audit — nothing invented. Photos are the club's own, pulled from the current site's media library.

Flagged inline with a dashed "todo" callout, needs the club's/Shmulik's input before this goes live:
- Safety document links (CARs, MAAC Safety Documents, EMFSO Safety Rules, site surveys, SOCs) point at placeholders — need the real file URLs.
- By-laws link on the About page — same issue.
- Events page has no real event data (the live site's own events plugin is also empty right now) — built as a clean, ready-to-populate template instead of a fake listing.
- Indoor session dates are the last real ones published (through Feb 2026) — the club needs to confirm the current season's schedule.
- Membership and Contact forms are wired for Formspree's free tier but need a real form ID (`YOUR_FORM_ID` placeholder in both `membership.html` and `contact.html`).

## Design

Sky blue + sunny gold palette, condensed aviation-placard type (Anton / Oswald / Nunito Sans), a recurring "flight path" motif. Full rationale and the audit that drove this direction: see the EMFSO Website Audit note in the vault, or ask Claude Code to regenerate the audit report.
