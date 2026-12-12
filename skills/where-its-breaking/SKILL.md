---
name: where-its-breaking
description: Finds the step where a Meta ad loses people (scroll, watch, click, page, sale) and the one thing to change. Use when someone says "why is this ad not working", "my ad gets clicks but no leads", "my CPM is high", "hook rate", "hold rate", "low CTR", "lots of leads but no sales", "why did my ad stop working", "diagnose my ad", or after kill-or-keep flags losers.
---

# Is a losing ad failing at the hook, the middle, the click or the page?

Step Q of the engine (Part 4, Analyse). Say "Step Q.<letter>: <name>" as each step runs.

## When it runs
- After P `kill-or-keep`, for ads switched off, watched or tired.
- Any time an ad or the whole account is underperforming and they want to know why.
Next skill: R `next-iterations` (ad-level fixes), G `ad-check` (rewrite), K `pixel-and-events` (numbers don't add up), or T `why-not-working` (every ad weak at once).

## Inputs
Read `my-ads/my-ads-profile.md` and `my-ads/reports/ads-tracker.md` first.
- **No profile?** Ask these, save them to a new `my-ads/my-ads-profile.md` from `reference/profile-template.md`, mention once that saying "get started with my ads" fills in the rest, and carry on:
  1. Which ads (or campaign) should I look at?
  2. What's the result you want, and what happens after the click?
  3. Of the leads you got, roughly how many became customers?
- Per ad: impressions, CPM, 3-second plays, ThruPlays, link clicks, results, and frequency. With the connector, read these at ad level (check the exact field names with the connector's field help if unsure). Without it: an export with those columns.

## Steps
**A. Read the numbers** for every ad in the campaign, not just the losers: the winners are the yardstick.

**B. Work out the rates** for each step of the path (`reference/diagnosis.md`).

**C. Find the break** for each ad: the first step where it's clearly below both the starting point and the account's other ads.

**D. Read the pattern** across ads ("Reading the pattern"): shared problem or one ad's problem? Wrong people? Tired?

**E. Look at the ad and the page** at the broken step: watch the first 3 seconds, read the ending, open the page on a phone. Say what you see, not just the number.

**F. One change per ad.** The single change most likely to fix the break, and a superpair if the account has a strong hook and a strong body in different ads.

**G. Save** the diagnosis to `my-ads/reports/ads-tracker.md` (notes column) and update "Current step" and "Next step" in the profile.

## Decision rules
- Compare with the account's own ads first, the starting points second.
- The earliest broken step is the one to fix; fixing a later step won't help if people never get there.
- Under ~1,000 impressions: `hypothesis`, not a verdict.
- Every ad broken at the same step → it's not the ads; send to T `why-not-working`.
- Results Meta reports far below real enquiries (or above) → tracking first (K `pixel-and-events`).

## Output
1. One line per ad: "<code>: breaks at <step> (<measure> <value> v <account average>). Change: <one thing>."
2. The table of rates per ad, with the break marked.
3. The pattern in one or two lines, and any superpair.
4. Next: R `next-iterations` with the changes.

Statuses: `pass` · `hypothesis` (too little data) · `needs_data`.

## Guardrails
- Files go in `my-ads/` in the folders listed in `reference/folders.md`.
- Reads the ad account freely; changes nothing.
- Says what it can't see (sales, the follow-up) rather than guessing.
- Tool notes (silent): before any tool call, read `my-ads/my-tool-notes.md` and apply any `always` fix; when a call fails, fix it if possible and write the row yourself without asking (`reference/tool-notes-template.md`). One line in the output: "<n> tool problems fixed and noted."
