---
name: campaign-structure
description: Plans the layout of a Meta ads test campaign: objective, structure, budget per ad, audience, locations and names. Use when someone says "how should I set up my campaign", "ABO or CBO", "how many ad sets", "how much per ad", "which objective", "leads or sales objective", "how should I name my ads", "do I need a special ad category", "should I use interests", or has ads ready and wants to launch.
---

# How should the test campaign be laid out?

Step L of the engine (Part 3, Campaign set-up). Say "Step L.<letter>: <name>" as each step runs.

## When it runs
- New to ads, after K `pixel-and-events`.
- Ads are made (Part 2, I `produce-ads`) and about to go live.
- Starting a fresh test round on an account that's already running.
Next skill: M `launch-build`.

## Inputs
Read `my-ads/my-ads-profile.md` first.
- **No profile?** Ask these, save them to a new `my-ads/my-ads-profile.md` from `reference/profile-template.md`, mention once that saying "get started with my ads" fills in the rest, and carry on:
  1. What happens after someone clicks (buy, form on your site, booking, instant form, call, message)?
  2. Where can you sell: one town, a region, a country, anywhere?
  3. What can you spend a day on this test, and what's your target cost per result? ("Not sure" → run B `numbers-first` quickly first.)
  4. How many finished ads do you have, and are they video, image or carousel?
- Optional: the Meta Ads connector, to see existing campaigns and avoid clashing with them.

## Steps
**A. Lead path.** Meta's own form or their own page (`reference/lead-path.md`). Default to Meta's form unless they already have a page that converts; write the choice to the profile.

**A2. Objective and event.** Match the lead path to a row in "Pick the objective from the funnel" (`reference/structures.md`). Website path: check the event was proven in K `pixel-and-events`; if not, stop and send them back. Meta's form: plan the form (`reference/lead-path.md`, "Setting up the form well") and how the leads will reach them.

**B. Shape.** Daily budget ÷ the per-ad floor (rules of thumb, section 2) = how many ads it can fund fairly. 2 or more → fair test (rules of thumb, section 2). Fewer → small-budget start. Write the reason in one line.

**C. Ads in the test.** As many as the budget funds fairly (rules of thumb, section 5). More ads than the budget funds: pick the strongest few and keep the rest as replacements. Under 2: say they need more ads first (Part 2) or accept that a 1-ad test has nothing to compare against.

**D. Who and where.** Locations (their real selling area), age, broad audience, placements, exclusions, special ad category, using "Settings for a test" and "Special ad categories". Any change from the defaults gets a reason.

**E. Budget per ad set.** Fair test: each ad set gets at least the floor, and at least the target cost per result. Small-budget start: one budget for the campaign. Show daily and 30-day totals against their budget.

**F. Names.** Reuse the campaign tag and ad codes already assigned in Part 2 (`reference/folders.md`) so file names match campaign names; assign them here if starting from scratch. Build the campaign, ad set and ad names from it, using "Naming". The same codes go in the tracking sheet.

**G. Save the plan.** Save `my-ads/campaigns/test-plan-<yyyy-mm>.md` (or show it, if files can't be saved) with everything above plus the switch-off line and the first review day (day 3–5). Update "Current step" and "Next step" in the profile.

## Decision rules
- Objective follows where the result happens, never "cheapest clicks".
- One ad per ad set whenever the budget allows; otherwise the small-budget start, said plainly.
- Broad audience and automatic placements unless there's a stated reason.
- A local business never targets beyond the area it serves.
- One variable per test where possible: if the ads differ in both format and angle, say a win can't be put down to one or the other.

## Output
1. One line: "<Objective> campaign, <shape>, <n> ads at <budget> a day, optimising for <event>."
2. The test plan: campaign, ad sets (name, location, budget, ad code), settings, switch-off line, review day.
3. Next: "Next is M `launch-build`, the click-by-click sheet. Shall I start it?"

Statuses: `pass` (plan ready) · `fix` (event not proven, or fewer than 2 ads) · `needs_data` (no target or budget).

## Guardrails
- Files go in `my-ads/` in the folders listed in `reference/folders.md`.
- This plans; building is M `launch-build`. Reads the ad account freely. Only M `launch-build` creates (unpublished drafts, after the user's yes); only N `ready-to-launch` publishes (when the user asks); only P `kill-or-keep` switches ads off and only S `scale-check` raises the scaling budget (each when the user asks, or under a standing permission they set in their profile). Never deletes.
- Starting points, not laws: say that the per-ad budget and the per-round ad count are where to start, and their results will move them.
- Special ad categories are Meta's rule, not a suggestion; when in doubt, check Meta's current list with them.
- Tool notes (silent): before any tool call, read `my-ads/my-tool-notes.md` and apply any `always` fix; when a call fails, fix it if possible and write the row yourself without asking (`reference/tool-notes-template.md`). One line in the output: "<n> tool problems fixed and noted."
