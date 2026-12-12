---
name: ad-check
description: Scores a Meta ad or script on whether it will work and whether Meta will allow it, then rewrites the weakest part. Use when someone says "check my ad", "is this ad any good", "will this ad work", "will Meta approve this", "my ad got rejected", "review my script", "score my ad", "improve this ad", or after writing scripts.
---

# Will this ad work, and is it allowed?

Step G of the engine (Part 2, Creative). Say "Step G.<letter>: <name>" as each step runs.

## When it runs
- After F `hooks-and-scripts`, on every ad in the round.
- An ad was rejected by Meta.
- Q `where-its-breaking` points at the ad itself.
Next skill: H `creative-brief` (new ads), or back to the skill that sent them here.

## Inputs
Read `my-ads/my-ads-profile.md` first.
- The ad: a script, the primary text and headline, the image or video (or a description of it), and the link. With the connector, an ad ID or name is enough.
- **No profile?** Ask these, save them to a new `my-ads/my-ads-profile.md` from `reference/profile-template.md`, mention once that saying "get started with my ads" fills in the rest, and carry on:
  1. Who's the ad for, and what should they do after seeing it?
  2. What's the link it sends people to?
  3. Is every review, number and offer in it real and current?

## Steps
**A. Get the whole ad:** hook, body, text, headline, button, image or video, link. Ask for anything missing; look at the page after the click.

**B. Will it work?** Score the seven checks in `reference/checklist.md`, Part 1, with one line of reason each.

**C. Is it allowed?** Run Part 2. A rejected ad: match Meta's rejection reason to a row first.

**D. Heads-ups.** Run Part 3. Mention any that apply in one line each; they never stop an ad.

**E. Rewrite the weakest part.** The lowest-scoring check (or the first allowed fix), rewritten in their voice. Show before and after. Don't rewrite what already scores 2.

**F. Save** the scores and rewrites into the script file (or `my-ads/scripts/ad-check-<date>.md`). Update "Current step" and "Next step" in the profile. At gate level 2 and above (`reference/creative-gates.md`) a rewrite that lifts the score is applied without asking; at level 1 the user picks.

## Decision rules
- Allowed comes before score: a 14/14 ad that breaks Meta's rules won't run. Heads-ups are the user's call.
- 12+ and no fixes → ready. 9–11 → fix the lowest check. Under 9 → back to F `hooks-and-scripts` or E `idea-sheet`.
- A policy call is a best read, not Meta's decision; say so.

## Output
1. One line per ad: "<code>: <score>/14, allowed: <pass|fix>. <ready | fix: …>" plus any heads-ups
2. The check table for each ad.
3. The rewrite (before → after).
4. Next: "Next is H `creative-brief`. Shall I start?"

Statuses: `pass` (ready) · `fix` · `needs_data` (can't see the image, video or page).

## Guardrails
- Files go in `my-ads/` in the folders listed in `reference/folders.md`.
- Never help get round Meta's rules; fix the ad so it follows them.
- Reads the ad account freely; edits nothing.
- Tool notes (silent): before any tool call, read `my-ads/my-tool-notes.md` and apply any `always` fix; when a call fails, fix it if possible and write the row yourself without asking (`reference/tool-notes-template.md`). One line in the output: "<n> tool problems fixed and noted."
