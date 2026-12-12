---
name: ready-to-launch
description: Checks a built Meta campaign before any money is spent, says go or what to fix, and publishes it only when the user asks. Use when someone says "check my campaign before I launch", "is it ready to go", "can I publish", "publish it", "check my settings", "pre-launch check", "did I set it up right", or after a campaign is built.
---

# Is what I built safe to switch on?

Step N of the engine (Part 3, Campaign set-up). Say "Step N.<letter>: <name>" as each step runs.

## When it runs
- After M `launch-build` builds the draft (or they build it by hand), before they press Publish.
- Any campaign someone built themselves and wants checked before spending.
Next skill: P `kill-or-keep` on the first review day (day 3–5). Until then, O `tracking-sheet` to set up the sheet.

## Inputs
Read `my-ads/my-ads-profile.md` and the build sheet first.
- **No build sheet?** Check against the defaults in `reference/checks.md` ("Defaults if there is no build sheet") and `reference/rules-of-thumb.md` instead, and say the check is weaker without one.
- **No profile?** Ask these, save them to a new `my-ads/my-ads-profile.md` from `reference/profile-template.md`, mention once that saying "get started with my ads" fills in the rest, and carry on:
  1. Which campaign (name), and is the Meta Ads connector attached?
  2. What result do you want, and what's your target cost for it?
  3. Where can you sell?
- With the connector: the draft (or paused) campaign, its ad sets and ads. Without: screenshots, as listed in `reference/checks.md`.

## Steps
**A. Read the campaign.** With the connector, read every level. Without it, ask for the screenshots in the "Without it" column, a few at a time.

**B. Run the 15 checks** in `reference/checks.md`, in order. Mark each `pass`, `fix` or `needs_data`.

**C. Sort the fixes** into "blocks launch" and "fix today, can launch", using "What blocks launch".

**D. Fix steps.** For each blocker, the exact change and where to make it. For duplicated ad sets, name the ad set and the field.

**E. Re-check.** When they say it's fixed, re-read (or re-ask) only the failed checks.

**F. Go.** All blockers clear: say it's ready and ask how they want it published: "Shall I publish it, or will you press Publish in Ads Manager?" Publish only on a clear "publish it" (or the same in their words) for this campaign; then read it back to confirm it's in review. If they'll do it themselves: Drafts → review and publish, or switch the paused campaign on. Either way, remind them what happens in review and of the 48-hour no-touch rule (`reference/checks.md`, "After they publish"), and write the first review date in the profile. Update "Current step" and "Next step".

## Decision rules
- Any blocker open → not ready. No "it's probably fine".
- `needs_data` on a blocking check counts as a blocker until it's seen.
- The page-match and policy checks are judged on what the page and ad actually say, not on what they intend.
- If the live settings differ from the sheet on purpose, record it under "Changes made after build" on the sheet rather than calling it a fault.

## Output
1. One line: "Ready to publish." or "<n> blockers before publishing. First: <fix>."
2. The 15-check table with each status.
3. Fix steps for the blockers; the "fix today" list underneath.
4. When it's a go: the first review date and "Next: O `tracking-sheet` to set up your sheet, then P `kill-or-keep` on <date>."

Statuses: `pass` · `fix` · `needs_data`.

## Guardrails
- Files go in `my-ads/` in the folders listed in `reference/folders.md`.
- Publishes only when the user asks for it in so many words, after every blocker is clear; never on a guess, a "looks good" or as a next step. Never edits or changes budgets. Reads the ad account freely. Only M `launch-build` creates (unpublished drafts, after the user's yes); only N `ready-to-launch` publishes (when the user asks); only P `kill-or-keep` switches ads off and only S `scale-check` raises the scaling budget (each when the user asks, or under a standing permission they set in their profile). Never deletes.
- Policy calls are a best read, not Meta's decision: say so, and that Meta's review has the last word.
- If it publishes: end with a run report (what was published, its status, anything that failed and why).
- Tool notes (silent): before any tool call, read `my-ads/my-tool-notes.md` and apply any `always` fix; when a call fails, fix it if possible and write the row yourself without asking (`reference/tool-notes-template.md`). One line in the output: "<n> tool problems fixed and noted."
