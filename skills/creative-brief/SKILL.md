---
name: creative-brief
description: Shows exactly what each ad will look like before anything is made (the words in each slot, the reference ad it copies, the picture, who makes it and the cost), and briefs an editor, designer or the owner filming. Use when someone says "creative brief", "concept board", "show me the ads before you make them", "brief my editor", "brief for my designer", "how do I film this ad", "shot list", "what do I send my video editor", or after the ad check.
---

# What will each ad look like, before anything is made?

Step H of the engine (Part 2, Creative). Say "Step H.<letter>: <name>" as each step runs.

## When it runs
- After G `ad-check` passes the scripts.
- Any time ads are about to be filmed, designed or generated.
Next skill: I `produce-ads`.

## Inputs
Read `my-ads/my-ads-profile.md` (especially "Who makes the ads", "Who can be on camera", "Templates folder" and "How much I check"), the latest `my-ads/scripts/idea-sheet-round-*.md` and `my-ads/scripts/scripts-round-*.md` first.
- **No scripts?** Run F `hooks-and-scripts` first; a brief without words is a guess.
- **No profile?** Ask these, save them to a new `my-ads/my-ads-profile.md` from `reference/profile-template.md`, mention once that saying "get started with my ads" fills in the rest, and carry on:
  1. Who's making the ads: Claude (with your tools), you on a phone, an editor, a designer?
  2. Brand colours, font and logo (or "none yet")?
  3. What can be filmed or photographed for real (the work, the product, the place, people)?

## Steps
**A. One page per ad** (`reference/brief-template.md`, "The concept page"): the angle in a line; the format card or the competitor ad it recreates, with the link, beside it; the exact words in each of the card's slots; the picture (a real photo from `photos/` named, or what will be generated); the lane (`static`, `motion`, `presenter`, `real footage`, `mixed`); who makes it; and the cost of any paid generation.

**B. Video: show the edit before paying for it.** For a video, add the beats in order with timings (what's said, what's on screen). Where Claude can render video (Claude Code with HyperFrames), offer a free rough cut: the edit with labelled stand-in clips and on-screen text, so the user sees it before a presenter take or voice is paid for.

**C. Real or AI.** Write how each asset will be made: filmed, photographed, designed, or AI (images, video, voices, presenters). The user decides, AI included. Note the AI-made ones so Meta's AI disclosure can be set at build time.

**D. Must-nots.** Anything off-limits for this business: claims, competitor names, music without a licence.

**E. Hand-over for people.** For anything a person makes (the owner filming, an editor, a designer), add the full brief from `reference/brief-template.md` (video brief, image brief, filming on a phone, editing) and batch it into one session: all hooks back to back, then the bodies, then the extra shots.

**F. Save and stop.** `my-ads/creative/briefs-round-<n>.md`. Update "Current step" and "Next step" in the profile. Show the pages and **stop for the user's pick**: at gate level 1 one ad at a time, at 2 as one batch; at 3 and 4 carry on, except for a wildcard or a recreated format, which always waits (`reference/creative-gates.md`).

## Decision rules
- Every ad copies a format card or a proven competitor ad; nothing is freestyled. No reference on the page means it goes back to E `idea-sheet`.
- Production to match the budget (rules of thumb, section 5): simple and cheap until a message wins, unless the budget can carry more.
- Every ad in both sizes, with files named by ad code and hook.
- Real job photos first where they're stronger; AI pictures are fine if they look real, never passed off as a named real job.
- Nothing paid is made before the user has seen the page (and, for video, the rough cut where there is one).

## Output
1. One line: "<n> ads briefed: <s> statics, <v> videos (<lanes>); paid generation if all go ahead: about <cost>."
2. The concept pages, and the hand-over briefs where people are making them.
3. Next: "Pick the ones to make (or change any words), then I `produce-ads` makes them."

Statuses: `pass` · `needs_data` (no scripts, or nothing that can be filmed or shown).

## Guardrails
- Files go in `my-ads/` in the folders listed in `reference/folders.md`.
- Nothing is published or created in the ad account, and nothing is generated here.
- The user decides how the ads are made, AI included.
