---
name: optimise-for-the-goal
description: Decides when Meta should optimise for booked calls, qualified leads or sales instead of leads, and plans a safe switch. Use when someone says "should I optimise for purchases", "optimise for booked calls", "my leads are low quality", "change the conversion event", "Meta's sending me junk leads", "learning limited", "send sales back to Meta", or when deeper results build up.
---

# When should Meta chase sales or calls instead of leads?

Step V of the engine (Part 5, Scale). Say "Step V.<letter>: <name>" as each step runs.

## When it runs
- Leads are plentiful but low quality.
- The tracking sheet shows the deeper result building up.
- Inside W `weekly-readout`, as a quick check.
Next skill: M `launch-build` (the new ad set, as a draft), then P `kill-or-keep` to pick the winner after 7 days.

## Inputs
Read `my-ads/my-ads-profile.md` and `my-ads/reports/ads-tracker.md` first.
- **No profile?** Ask these, save them to a new `my-ads/my-ads-profile.md` from `reference/profile-template.md`, mention once that saying "get started with my ads" fills in the rest, and carry on:
  1. What does the campaign optimise for now, and what's the result that pays?
  2. How many of those (calls, sales) did you get in the last month?
  3. Do your sales or bookings get sent back to Meta, or only recorded in your CRM?
- The account through the connector: the optimisation event, the dataset's events and counts, learning status; the CRM through its connector if there is one.

## Steps
**A. Where they are on the ladder** (`reference/switching.md`): the current event and the deepest event that's tracked.

**B. Count the deeper event** over the last month and estimate the weekly rate at the current budget.

**C. Check the three conditions** ("When to move up a rung").

**D. Verdict.** Not yet → what's missing, and the date or volume to look again. Ready → plan the switch ("How to switch without breaking what works"): a new ad set with the winners, optimised for the deeper event, its budget, the 7-day comparison. Off-line sales with no send-back → recommend setting it up ("Sending results back from the CRM").

**E. Hand over.** The plan to M `launch-build` (builds the new ad set as a draft, after the user's yes). Add the comparison date to the tracking sheet.

**F.** Update "Current step" and "Next step" in the profile.

## Decision rules
- Deepest event that happens often enough; when in doubt, stay a rung down.
- Never change the event on a live, working ad set: build a new one beside it.
- Judge the switch on the result that pays, from the business's records, after 7 days.
- "Learning limited" for over a week on the deeper event → step back down.

## Output
1. One line: "<Stay on <event>: reason, look again <when> | Ready: test <event> beside <current> for 7 days>."
2. The counts and the three checks.
3. The switch plan, if ready.
4. Next: M `launch-build`, or the look-again date.

Statuses: `pass` · `fix` (tracking of the deeper event not reliable) · `needs_data`.

## Guardrails
- Files go in `my-ads/` in the folders listed in `reference/folders.md`.
- Plans only; M `launch-build` builds, as a draft, after the user's yes.
- Reads the account and connected tools; changes nothing here.
- Tool notes (silent): before any tool call, read `my-ads/my-tool-notes.md` and apply any `always` fix; when a call fails, fix it if possible and write the row yourself without asking (`reference/tool-notes-template.md`). One line in the output: "<n> tool problems fixed and noted."
