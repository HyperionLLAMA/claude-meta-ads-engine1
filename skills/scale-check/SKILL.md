---
name: scale-check
description: Decides whether Meta ads are ready to spend more and plans the scaling campaign and budget raises. Use when someone says "can I scale", "should I spend more", "increase my budget", "how do I scale my ads", "scaling campaign", "my ads are working, what now", or when there are enough winners.
---

# Am I ready to spend more, and how fast?

Step S of the engine (Part 5, Scale). Say "Step S.<letter>: <name>" as each step runs.

## When it runs
- P `kill-or-keep` counts enough winners.
- The user wants to spend more.
- Every review while scaling (step E onwards), and inside W `weekly-readout`.
Next skill: M `launch-build` (to build the scaling campaign), then back here each review.

## Inputs
Read `my-ads/my-ads-profile.md` and `my-ads/reports/ads-tracker.md` first.
- **No profile?** Ask these, save them to a new `my-ads/my-ads-profile.md` from `reference/profile-template.md`, mention once that saying "get started with my ads" fills in the rest, and carry on:
  1. What's your target cost per result?
  2. Which ads are winning, and for how long?
  3. How many more leads or orders a week could the business handle?
- The last 7 days per ad, and the business's own calls and sales for the same days (O `tracking-sheet`).

## Steps
**A. Ready?** Check the four tests in `reference/scaling.md`. Any missing: say which, what to do, and stop.

**B. Which stage?** Find the stage ("The four stages") from the account: no scaling campaign yet → stage 2; one exists → stage 3 or 4.

**C. Stage 2: plan the scaling campaign.** The winners, keeping their codes; one campaign budget; the starting budget ("Starting budget"); same objective and event; test campaign stays on. Hand to M `launch-build` to build it as a draft (it asks before building), then N `ready-to-launch`.

**D. Stage 3: the raise.** Last 3 days at or under target → the next budget (+~20%). Above target → hold. Show the number.

**E. Make the change, or hand it over.**
- Profile "Standing permissions" allows scaling raises → apply the raise through the connector (only the scaling campaign's budget, only by the schedule), read it back, report.
- Otherwise ask: "Shall I raise the scaling budget from <x> to <y>?" On a clear yes, do it and read it back. On no, say where to change it in Ads Manager.

**F. Feed and capacity.** Which new test winners go in, which tired ads come out (with P `kill-or-keep`), and whether leads are outrunning what the business can handle.

**G. Save** the stage, the budget schedule and any change to `my-ads/reports/ads-tracker.md` ("What changed today") and the profile.

## Decision rules
- No scaling on one good day, on Meta's numbers alone, or with nothing new in the pipeline.
- Raises of about 20%, every 2–3 days, only while cost per result holds; costs up → hold, don't slash.
- Budget changes only to the scaling campaign, only by the schedule, only on the user's word or standing permission.
- Capacity counts: more leads than the business can answer is a loss, not a win.

## Output
1. One line: "<Ready|Not yet: reason>. Stage <n>. <Next budget: x → y | hold | build the scaling campaign>."
2. The readiness check, the stage, and the budget schedule.
3. What was changed (read back), or what to change and where.
4. Run report if anything was changed.
5. Next: M `launch-build` (stage 2) or the next review date.

Statuses: `pass` · `fix` (not ready yet) · `needs_data` (no target, or no real results to check against).

## Guardrails
- Files go in `my-ads/` in the folders listed in `reference/folders.md`.
- Creates only through M `launch-build` (drafts, after the user's yes). Changes a budget only here, only on the scaling campaign, only on the user's word or standing permission. Never deletes.
- Tool notes (silent): before any tool call, read `my-ads/my-tool-notes.md` and apply any `always` fix; when a call fails, fix it if possible and write the row yourself without asking (`reference/tool-notes-template.md`). One line in the output: "<n> tool problems fixed and noted."
