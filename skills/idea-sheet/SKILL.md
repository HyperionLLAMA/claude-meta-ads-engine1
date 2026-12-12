---
name: idea-sheet
description: Plans the next round of Meta ads (angle, hook, static or video, and the format each copies) from customer words, research and past winners. Use when someone says "what ads should I make", "ad ideas", "I need new ads", "creative ideas", "plan the next ads", "what angles should I test", "my ads are getting tired", or after market research.
---

# What should my next ads be about?

Step E of the engine (Part 1, Foundations: the last one, and the hand-over to Creative). Say "Step E.<letter>: <name>" as each step runs.

## When it runs
- After D `offer-check` (which follows C `market-research`), or straight away if the offer is already locked.
- Every new test round, including when R `next-iterations` asks for replacements.
Next skill: F `hooks-and-scripts`.

## Inputs
Read `my-ads/my-ads-profile.md` first, then the latest `my-ads/research/market-research-*.md` (customer voice + competitor ads), any past results, and the templates folder (profile, "Templates folder"; default `my-ads/templates/`).
- **No profile?** Ask these, save them to a new `my-ads/my-ads-profile.md` from `reference/profile-template.md`, mention once that saying "get started with my ads" fills in the rest, and carry on:
  1. What do you sell, to whom, and what's the next step you want people to take?
  2. What do customers say they love, and what nearly stopped them buying?
  3. What can you film or photograph, and who can be on camera (you, staff, a creator, an AI presenter, nobody)?
- No research file? Run C `market-research` first; customer words are what this sheet is built from.
- No templates folder yet: fine. Every row is a "recreate" until the folder fills up (`reference/idea-grid.md`, "Template, recreate or wildcard").

## Steps
**A. Gather angles and proven formats.** Angles from the sources in order (`reference/idea-grid.md`, "Where angles come from"), each as a kind + one line, quoting customer words where you have them. Proven formats from the research's competitor table (`idea-grid.md`, "Proven formats first"): advertiser, days, link, layout, and whether it's a static or a video.

**B. Pick the test.** Decide what this round tests ("One thing at a time"). First round, or no winners yet: test angles cleanly (keep format steady across the round, statics first) unless the budget funds 4+ ads and you want to test formats alongside angles (note on the sheet that angle and format are mixed). A winning angle exists: test formats or new hooks on it.

**C. How many ads, and how many of each kind.** Work out the number from their budget (rules of thumb, section 5, "New ads per round"), then apply the statics v video rule ("Statics v video": keep one format when isolating angles cleanly on a small test, or use the two-thirds statics / one-third video split when mixing). Say both sums in one line.

**D. Match each proven format to the templates folder.** For each proven competitor ad: does a format card in the templates folder have the same layout and beats? Yes → **template**. No, but it's a strong proven ad → **recreate** (I `produce-ads` builds its card from the competitor's layout first). Weak or one-off → leave it out. Never a format with nothing behind it: no freestyling.

**E. Fill one row per ad, proven formats first:** assign each row an ad code from a campaign tag (`reference/folders.md`, "Ad codes"), static or video, the format card (or the competitor ad to recreate, with its link), template / recreate / wildcard, angle, hook type and hook idea (HOME H, `idea-grid.md`), recipe, the proof it uses, where the idea came from. At most one wildcard per round (a format from the folder nobody in this market runs yet, to try). Cover different kinds of angle in an angle test.

**F. Fit the formats to what they can make.** Only formats whose "needs" they have this week (the card says; no one on camera strikes talking head and presenter formats unless they choose an AI presenter).

**G. One offer (HOME O).** The locked offer from the profile (D `offer-check`) for every ad in the round, word for word, plus the true believability lines, so the hooks and formats are compared fairly. No offer yet → run D `offer-check` first.

**H. Save and hand over.** `my-ads/scripts/idea-sheet-round-<n>.md`, with spares for next round. Update "Current step" and "Next step" in the profile. This is the hand-over from Foundations to Creative: at gate levels 1 and 2, show it and stop for the user's yes; at levels 3 and 4, carry on inside approved angles and formats, still stopping for any new format, new angle kind, or wildcard (`reference/creative-gates.md`).

## Decision rules
- Proven formats first; every row starts from a template or a recreated competitor format. At most one wildcard. Mirror the layout, never the words, pictures or logo.
- Customer words beat clever words.
- One thing tested per round; if the round mixes, say what can't be concluded.
- Proof makes ads work: note the proof each ad uses.

## Output
1. One line: "Round <n>: <n> ads (<s> statics, <v> videos; what <budget>/day can test fairly), testing <angles|formats|hooks> with <offer>; <t> from templates, <r> to recreate."
2. The idea sheet (one row per ad + spares).
3. Next: "Foundations done. Next is Creative, starting with F `hooks-and-scripts`. Shall I start?"

Statuses: `pass` · `needs_data` (no idea what customers want or object to; ask for reviews or a call note).

## Guardrails
- Files go in `my-ads/` in the folders listed in `reference/folders.md`.
- Ideas only: nothing is published or created.
