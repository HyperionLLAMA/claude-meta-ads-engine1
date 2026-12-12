---
name: why-not-working
description: Finds the first thing to fix when Meta ads aren't hitting target at all (tracking, set-up, ads, page, audience, offer, follow-up). Use when someone says "my ads aren't working", "nothing is working", "I'm getting no leads", "my cost per lead is too high", "Facebook ads don't work for my business", "I've spent money and got nothing", "why are my ads failing", or when every ad is weak at once.
---

# Nothing is hitting target. What do I fix first?

Step T of the engine (Part 5, Scale). Say "Step T.<letter>: <name>" as each step runs.

## When it runs
- An account with poor results across the board (the "results are poor" start in `get-started`).
- Q `where-its-breaking` finds every ad weak at the same step.
- Costs climbed while scaling and adding winners didn't help.
Next skill: whichever skill the first broken check points to.

## Inputs
Read `my-ads/my-ads-profile.md` and `my-ads/reports/ads-tracker.md` (if they exist) first.
- **No profile?** Ask these, save them to a new `my-ads/my-ads-profile.md` from `reference/profile-template.md`, mention once that saying "get started with my ads" fills in the rest, and carry on:
  1. What do you sell, and what does a sale bring in after costs?
  2. What result do you want, and what has it been costing?
  3. How many real leads and sales did you get in the same period (from your own records)?
- The account through the Meta Ads connector (campaigns, ad sets, ads, results, recent changes, account status); the business's own records (connected CRM or sales, or their answer).

## Steps
**A. The picture.** Last 30 days (or since launch): spend, Meta's results, real leads and sales from their records, cost per each, against the target.

**B. Work the order** in `reference/fix-order.md`, one check at a time, with the evidence for each. Stop at the first `fix`.

**C. Also check** the target, account health and season ("Also check").

**D. The verdict.** The first broken thing, the evidence, and the one fix, with the skill that does it. If more than one is broken, the order of fixing.

**E. Save** the diagnosis to `my-ads/reports/ads-tracker.md` notes and update "Current step" and "Next step" in the profile.

## Decision rules
- Fix in order; never skip to "new ads" while tracking is broken.
- Evidence for every verdict: a number, a setting, or what the page shows.
- Under 3–5 days or under the per-ad floor of spend: the answer is usually "too early or too thin", and that's a set-up fix, not an ad fix.
- If the target is unrealistic, say so plainly and send them to B `numbers-first`.

## Output
1. One line: "The first thing to fix is <check>: <evidence>. Fix: <one thing> (<skill>)."
2. The checklist: each check, `pass`/`fix`/`needs_data`, and the evidence.
3. Next: the skill for the fix.

Statuses: `pass` (nothing broken: give it more time or more ads) · `fix` · `needs_data`.

## Guardrails
- Files go in `my-ads/` in the folders listed in `reference/folders.md`.
- Reads the ad account and connected tools; changes nothing here (the fixing skills do that under their own rules).
- No blaming Meta or the market before checks 1–6 are done.
- Tool notes (silent): before any tool call, read `my-ads/my-tool-notes.md` and apply any `always` fix; when a call fails, fix it if possible and write the row yourself without asking (`reference/tool-notes-template.md`). One line in the output: "<n> tool problems fixed and noted."
