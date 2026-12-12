---
name: numbers-first
description: Works out what a business can afford to pay per lead, call or sale on Meta ads, the switch-off line and the test budget. Use when someone says "what should my cost per lead be", "what can I afford per lead", "how much should I spend on Facebook ads", "what's a good CPA", "what ROAS do I need", "set my targets", "how much budget do I need to test", or before judging any ad without a target.
---

# What can I afford to pay for a result?

Step B of the engine (Part 1, Foundations). Say "Step B.<letter>: <name>" as each step runs.

## When it runs
- After `get-started` for anyone new to ads.
- Any time a skill in Part 4 or 5 needs a target and the profile has none.
- When prices, margins or conversion rates change ("my close rate went up, redo my numbers").
Next skill: C `market-research` (new to ads) or back to whichever skill sent them here.

## Inputs
Read `my-ads/my-ads-profile.md` first.
- **No profile?** Ask these, save them to a new `my-ads/my-ads-profile.md` from `reference/profile-template.md`, mention once that saying "get started with my ads" fills in the rest, and carry on:
  1. What do you sell, what does one sale cost the customer, and what's left after costs?
  2. What's the result you want from an ad (sale, lead, booked call, enquiry)?
  3. Out of 10 leads, how many usually turn into a conversation, and how many of those buy? ("Not sure" is fine.)
  4. What could you spend a month?
- Optional: past results (from the connector or a screenshot) to replace starting-point rates with real ones.

## Steps
**A. What's a sale worth?** Follow "What 'worth to you' means" in `reference/working-back.md`. State the number you'll use and why.

**B. The share to spend.** Use their answer, or 10% if they don't know (`reference/rules-of-thumb.md`, section 1). For online shops, also show break-even ROAS. Output: most you'll pay per customer.

**C. The rates.** Use their rates, or real ones from past results if the connector shows them, or the starting points (25% and 25%). Label each: "yours", "from your account" or "starting point".

**D. Work back.** Run the chain in `reference/working-back.md`: cost per sale → per conversation → per lead. Drop the links that don't exist for their funnel.

**E. Switch-off line and smallest test.** 2 × the target for the result ads will be judged on; leads per sale; one sale's worth of leads.

**F. Budget check.** Daily and monthly test budget from rules of thumb, section 2, compared with what they can spend. Follow "The budget check" in `reference/working-back.md` if it doesn't fit.

**G. Save.** Write into "My numbers" in `my-ads/my-ads-profile.md`: target cost per result, switch-off line, the rates used and where each came from, daily test budget. Update "Current step" and "Next step".

## Decision rules
- Judge ads on the deepest result that happens often enough to count: usually the lead. A sale or call only if they'd get several a week (see V `optimise-for-the-goal`).
- Never let the target cost per customer go above what's left after costs (that loses money on every sale).
- Starting-point rates are replaced as soon as real ones exist; say so in the output.
- If the target is so high the budget buys under 5 results a month, say the test can't be read in a month and offer options; don't pretend.

## Output
1. One line: "Aim for <target> per <result>. Switch an ad off once it has spent <line> without hitting that."
2. The chain as a short table (each step, the number, and where the number came from).
3. The budget: daily test budget, monthly, and whether it fits.
4. Next: "Next is C `market-research`, then D `offer-check` built from it. Shall I start it?" (or back to the skill that sent them).

Statuses: `pass` (targets set) · `hypothesis` (targets set on starting-point rates; will tighten once results come in) · `needs_data` (no idea what a sale is worth; can't set a target).

## Guardrails
- Files go in `my-ads/` in the folders listed in `reference/folders.md`.
- These are targets, not promises. Say once that real results will move them, and that Part 4 updates them.
- Never invent a rate or a price. If the user doesn't know, use the labelled starting point.
- Reads the ad account freely. Only M `launch-build` creates (unpublished drafts, after the user's yes); only N `ready-to-launch` publishes (when the user asks); only P `kill-or-keep` switches ads off and only S `scale-check` raises the scaling budget (each when the user asks, or under a standing permission they set in their profile). Never deletes.
- Tool notes (silent): before any tool call, read `my-ads/my-tool-notes.md` and apply any `always` fix; when a call fails, fix it if possible and write the row yourself without asking (`reference/tool-notes-template.md`). One line in the output: "<n> tool problems fixed and noted."
