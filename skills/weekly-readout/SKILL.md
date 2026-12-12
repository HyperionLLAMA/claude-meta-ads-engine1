---
name: weekly-readout
description: One page a week on the Meta ads: on target or not, what to switch off or scale, and the three things to do next. Can run on a schedule. Use when someone says "weekly readout", "weekly report", "how did my ads do this week", "ads summary", "what should I do with my ads this week", "check my ads", or when a scheduled task runs it.
---

# What happened this week, and what do I do next?

Step W of the engine (Readout). Say "Step W.<letter>: <name>" as each step runs.

## When it runs
- Once a week, by hand or on a schedule the user sets up.
- Any time they want the whole picture in one go.
Next skill: whatever the first item in "What to do next" names.

## Inputs
Read `my-ads/my-ads-profile.md` and `my-ads/reports/ads-tracker.md` first.
- **No profile or no target?** This needs both: run `get-started` and B `numbers-first` first (by hand), or on a schedule, write a two-line page saying what's missing and stop.
- The account through the Meta Ads connector; calls and sales from connected tools (or ask, when run by hand).

## Steps
**A. Run the five skills in order** from `reference/readout.md` ("What it runs, in order"), passing results along. Skip any step with nothing to do.

**B. Actions under permission.** Switch-offs and budget raises happen only where the profile's "Standing permissions" allow; otherwise they become items in "What to do next".

**C. Rank what to do next.** The three most important actions, most money first: tracking problems, then ads to switch off, then scaling, then new ads, then optimisation.

**D. Write the page** ("The page"), or the two-line "nothing to report" version.

**E. Save** `my-ads/reports/readouts/<yyyy-mm-dd>.md` and update the profile's "Current step" and "Next step".

## Decision rules
- One page; detail stays in the tracking sheet.
- Real calls and sales beat Meta's estimates; say when they're missing.
- Nothing to report → two lines, nothing more.
- Scheduled runs never ask questions mid-way: anything needing a yes goes into "What to do next".

## Output
1. The page (or the two lines).
2. The run report, if it switched anything off or changed a budget.

Statuses: `pass` · `needs_data` (no target or no account access).

## Guardrails
- Files go in `my-ads/` in the folders listed in `reference/folders.md`.
- Acts only within the standing permissions in the profile; everything else is a recommendation.
- Never creates, publishes, deletes or changes anything except under those permissions.
- Tool notes (silent): before any tool call, read `my-ads/my-tool-notes.md` and apply any `always` fix; when a call fails, fix it if possible and write the row yourself without asking (`reference/tool-notes-template.md`). One line in the output: "<n> tool problems fixed and noted."
