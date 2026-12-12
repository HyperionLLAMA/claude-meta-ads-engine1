---
name: hooks-and-scripts
description: Writes Meta ad words with HOME (Hook, Offer, Make it real, Easy yes): hooks, video scripts, static ad words, primary text, headlines and buttons. Use when someone says "write my ad", "write ad scripts", "write hooks", "ad copy", "what should I say in my ad", "primary text", "headline for my ad", "script for a video ad", or after the idea sheet.
---

# What do I say in the first 3 seconds, and after that?

Step F of the engine (Part 2, Creative). Say "Step F.<letter>: <name>" as each step runs.

## When it runs
- After E `idea-sheet`.
- Any time someone needs ad words written or rewritten.
Next skill: G `ad-check`.

## Inputs
Read `my-ads/my-ads-profile.md` (especially "My offer" and "How much I check") and the latest `my-ads/scripts/idea-sheet-round-*.md` first (it holds each ad's hook type, recipe, offer, and the format card each ad copies).
- **No offer locked?** Run D `offer-check` first; HOME needs one fixed offer.
- **No idea sheet?** Ask for the angle and format of each ad, or run E `idea-sheet` quickly.
- **No profile?** Ask these, save them to a new `my-ads/my-ads-profile.md` from `reference/profile-template.md`, mention once that saying "get started with my ads" fills in the rest, and carry on:
  1. What do you sell, where, and what's the first step you offer?
  2. What proof do you have (reviews, numbers, finished jobs, years, guarantee)?
  3. How do you talk: formal, friendly, blunt? Any words you'd never use?

## Steps
**A. Read the idea sheet**: each ad's hook type and recipe, the offer and the proof available. The idea sheet made HOME's decisions (H: hook type, O: offer); this skill writes the words.

**B. Check the recipe and the card** each ad was given (`reference/home.md`, "The 10 recipes"). No hook type or recipe on the sheet: pick one here and say so. Read the ad's format card (templates folder): its slots (headline, lines, on-screen text, voiceover, end card) and how long each can be. The words are written into those slots, so the ad can be made without rewriting. A "recreate" row has no card yet: write to the competitor ad's layout (how many lines, where they sit) and say so.

**C. Write the hook lines** (HOME H): 1–3 per ad by the rule in rules of thumb section 5, in the hook type the idea sheet chose (extra hooks may try a second type), each ticking who + problem (and often the offer).

**D. Write the body** (HOME M) as the recipe's chain, in the business's voice, with [what's on screen] notes. The offer (O) by about 5 seconds.

**E. Write the close** (HOME E): what to tap, what happens next, one risk-reversal line, the end card.

**F. Write the ad text:** primary text (hook in the first ~125 characters), headline, button. The first word of the primary text and of the headline is the strongest true word or an action ("The first word" in `reference/home.md`).

**G. Self-check** against the hook rules and the writing rules (no personal-attribute questions, numbers from the user). Point to one or two matching real ads in `reference/examples.md` for inspiration. At gate level 1, show each script and stop for the user's yes; at 2 and above, carry on to G `ad-check` (`reference/creative-gates.md`).

**H. Save** `my-ads/scripts/scripts-round-<n>.md` in the format in `reference/script-file.md`, each ad tagged with its code, hook code and recipe (if the idea sheet didn't assign ad codes yet, set the campaign tag and codes now from `reference/folders.md`). Update "Current step" and "Next step" in the profile.

## Decision rules
- The offer stays fixed across the round; the hooks are what's tested.
- Same body across an ad's hooks, so the test reads clean.
- Hooks per script and video length come from their budget and offer (rules of thumb, section 5).
- Note where each number or claim came from.
- Their voice over ours.

## Output
1. One line: "<n> scripts, <n> hooks, recipes <list>. Next: check them."
2. The script file.
3. Next: "Next is G `ad-check`. Shall I run it on all of them?"

Statuses: `pass` · `needs_data` (no offer, or no idea what they sell).

## Guardrails
- Files go in `my-ads/` in the folders listed in `reference/folders.md`.
- Claude doesn't make up numbers, prices or results it hasn't been given: it uses the user's, or leaves a [blank] to fill.
- Nothing is published or created.
