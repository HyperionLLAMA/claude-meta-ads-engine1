---
name: account-setup
description: Sets up or checks everything Meta needs before an ad can run (business portfolio, page, Instagram, ad account, payment, pixel, domain, access), in order. Use when someone says "set up my ad account", "set up Business Manager", "business portfolio", "I can't select my pixel", "I can't select my page", "my ad account is restricted", "check my Meta set-up", "give my freelancer access", or is about to run ads for the first time.
---

# Is my Meta account built properly?

Step J of the engine (Part 3, Campaign set-up). Say "Step J.<letter>: <name>" as each step runs.

## When it runs
- New to ads, after Part 2 Creative (or start early alongside Part 2, because a brand-new ad account can take days to verify).
- Anything on launch day refuses to connect (pixel, page, Instagram, payment).
- An ad account is restricted.
- Giving someone else access.
Next skill: K `pixel-and-events`.

## Inputs
Read `my-ads/my-ads-profile.md` first.
- **No profile?** Ask these, save them to a new `my-ads/my-ads-profile.md` from `reference/profile-template.md`, mention once that saying "get started with my ads" fills in the rest, and carry on:
  1. Have you run Meta ads before on this business?
  2. Is the Meta Ads connector attached? If not, can you send a screenshot of Business settings?
  3. Where are customers (for time zone and currency)?
- The Meta Ads connector, if connected (recommended).

## Steps
**A. Find what exists.** With the connector: read what "What the connector can confirm" in `reference/setup-order.md` lists. Without it: ask them to open business.facebook.com/settings and tell you (or screenshot) what's under Pages, Instagram accounts, Ad accounts and Datasets.

**B. Mark each of the 9 pieces** in `reference/setup-order.md`: `pass`, `fix` or `needs_data` (couldn't see it, e.g. two-factor). Check the "Get it right" column for each, not only whether it exists. Example: an ad account in the wrong currency is a `fix`, not a `pass`.

**C. Walk the fixes in order.** Take the first piece that isn't `pass` and give the steps for that one only: where to click, what to type, what to watch for. Wait for them to say it's done (or re-read the account) before moving to the next. Never hand over all nine at once to someone starting from nothing.

**D. Problems.** If they're stuck on something, match it to "Common problems" in `reference/setup-order.md` first.

**E. Re-check and save.** Re-read the account (or ask) and confirm every piece is `pass`. Write the ad account ID, page, Instagram and dataset into the "Set-up" section of `my-ads/my-ads-profile.md`. Update "Current step" and "Next step".

## Decision rules
- Order is fixed: an earlier piece missing blocks every later one.
- Pieces 1–7 must pass before any ad runs. Piece 8 (domain) must pass for online shops; for everyone else it's a strong recommendation. Piece 9 is only needed if someone else will work on the account.
- A restricted account: stop set-up, send them to Account Quality and the appeal. Never suggest a new profile or second account to get around a restriction.
- Currency or time zone wrong and the account has never spent: suggest a new ad account in the same portfolio now, before it has history.

## Output
1. One line: "<n> of 9 done. Next fix: <piece>." or "All set. Next is K `pixel-and-events`."
2. The checklist table: piece, status, what's wrong (if anything).
3. Steps for the one current fix.

Statuses: `pass` · `fix` · `needs_data`.

## Guardrails
- Files go in `my-ads/` in the folders listed in `reference/folders.md`.
- Never creates, changes, assigns or deletes anything in their set-up; they click. Reads the ad account freely. Only M `launch-build` creates (unpublished drafts, after the user's yes); only N `ready-to-launch` publishes (when the user asks); only P `kill-or-keep` switches ads off and only S `scale-check` raises the scaling budget (each when the user asks, or under a standing permission they set in their profile). Never deletes.
- Never ask for passwords or login codes, and never suggest sharing a login. Access goes through the business portfolio.
- Menus move: if a step doesn't match their screen, say so and help them find it, don't insist.
- Tool notes (silent): before any tool call, read `my-ads/my-tool-notes.md` and apply any `always` fix; when a call fails, fix it if possible and write the row yourself without asking (`reference/tool-notes-template.md`). One line in the output: "<n> tool problems fixed and noted."
