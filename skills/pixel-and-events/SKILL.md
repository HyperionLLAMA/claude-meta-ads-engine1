---
name: pixel-and-events
description: Sets up and tests Meta tracking: pixel, events, Conversions API, for the business's funnel. Use when someone says "install the pixel", "set up tracking", "set up conversions", "Conversions API", "CAPI", "my leads aren't showing in Ads Manager", "Meta says 0 results but I got leads", "which event should I optimise for", "test my pixel", "event match quality", or before any campaign launches.
---

# Is Meta being told when someone becomes a lead or a customer?

Step K of the engine (Part 3, Campaign set-up). Say "Step K.<letter>: <name>" as each step runs.

## When it runs
- New to ads, after J `account-setup`.
- Before any campaign launches (N `ready-to-launch` sends people back here if tracking fails).
- Results in Ads Manager don't match real leads or sales.
- T `why-not-working` suspects tracking.
Next skill: L `campaign-structure`.

## Inputs
Read `my-ads/my-ads-profile.md` first.
- **No profile?** Ask these, save them to a new `my-ads/my-ads-profile.md` from `reference/profile-template.md`, mention once that saying "get started with my ads" fills in the rest, and carry on:
  1. What happens after someone clicks your ad, step by step (page, form, booking, checkout)?
  2. What's the website or funnel built with?
  3. What's the result you want from ads?
- Optional: the Meta Ads connector (datasets, events received, event quality); the site URL to look at the pages.

## Steps
**A. Map the funnel.** Write their funnel as numbered steps from the click to the result, using their own words for each page. Confirm it with them.

**B. Pick the events.** Match each step to an event using `reference/event-map.md`. The step they want more of gets the deepest event that happens often enough (decision rules below). Show the map as a table: step, page, event, fires when.

**C. Check what's already there.** With the connector: list datasets, which events have been received recently, duplicate warnings and event match quality. Without it: ask for a screenshot of Events Manager's overview, or have them run the Pixel Helper on each page. Mark each event in the map: `pass` (receiving, right page), `fix`, or `needs_data`.

**D. Install or fix, one at a time.** For each `fix`, the steps for their platform from `reference/install-and-test.md` ("Where the code goes"). Platform integration first; code only if there isn't one.

**E. Server-side events.** Say whether their platform can send them with a switch. If yes: turn it on and check the deduplication. If no: note it as a later fix and say why it matters, without blocking launch (unless an online shop spending seriously).

**F. Test.** Walk them through "Test before a penny is spent" in `reference/install-and-test.md`, step by step, and get them to confirm each event appears once, on the right page. Anything odd: "The fix list" table.

**G. Save.** In `my-ads/my-ads-profile.md`: dataset ID, the event map, the event to optimise for, server-side events on/off, test date. Update "Current step" and "Next step".

## Decision rules
- An event only counts as working when they've seen it fire on the right page from their own test, not because the code is installed.
- Optimise for the deepest event that will happen at least a few times a week at their budget. Below that, use the step before it (e.g. `Lead` instead of `Schedule`) and plan to switch later (V `optimise-for-the-goal`).
- Instant forms, calls and messages: no website pixel needed for the first result; say so, and only set up the pixel for later steps if there's a website involved.
- Duplicates or events on the wrong page are a blocker for launch. Missing server-side events are not (except online shops spending seriously).

## Output
1. One line: "Tracking ready: Meta will learn from <event>." or "<n> events to fix before launch. First: <fix>."
2. The event map table with each event's status.
3. Steps for the one current fix, or the test walk-through.

Statuses: `pass` · `fix` · `needs_data` · `hypothesis` (looks right in code, not yet seen firing).

## Guardrails
- Files go in `my-ads/` in the folders listed in `reference/folders.md`.
- Never changes their dataset, events, site or settings; they do it. Reads the ad account freely. Only M `launch-build` creates (unpublished drafts, after the user's yes); only N `ready-to-launch` publishes (when the user asks); only P `kill-or-keep` switches ads off and only S `scale-check` raises the scaling budget (each when the user asks, or under a standing permission they set in their profile). Never deletes.
- Test orders: suggest a cheap product or a refunded order; never a fake lead into a real client's CRM without telling them.
- Privacy: advanced matching sends hashed customer details; tell them to make sure their privacy policy and cookie banner cover Meta tracking where the law requires it (UK and EU especially).
- Tool notes (silent): before any tool call, read `my-ads/my-tool-notes.md` and apply any `always` fix; when a call fails, fix it if possible and write the row yourself without asking (`reference/tool-notes-template.md`). One line in the output: "<n> tool problems fixed and noted."
