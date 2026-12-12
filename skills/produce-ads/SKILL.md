---
name: produce-ads
description: Makes the finished ads from the picked briefs, always from a format card (a template, or a proven competitor ad recreated as a new card first, never freestyled): statics, motion videos, presenter videos, or a shot list for real footage, each checked against its reference. Use when someone says "make the ads", "produce the ads", "make a static ad", "image prompt for my ad", "make the ad with AI", "make the video", "turn this competitor ad into a template", "recreate this ad format", or after the creative brief.
---

# Make the ads

Step I of the engine (Part 2, Creative: the last step before set-up). Say "Step I.<letter>: <name>" as each step runs.

## When it runs
- After H `creative-brief`, on the ads the user picked.
- Someone wants a competitor's format turned into a card for their templates folder.
Next skill: J `account-setup` (first launch), L `campaign-structure` (account and pixel done) or M `launch-build` (a new round in an existing test).

## Inputs
Read `my-ads/my-ads-profile.md` (brand, "Who can be on camera", "Templates folder", "How much I check", tool lines), `my-ads/creative/briefs-round-<n>.md` (only the ads the user picked), the scripts and `my-ads/my-tool-notes.md` first.
- **No picked briefs?** Run H `creative-brief` first: nothing is made before the user has seen what it will be.
- **No profile?** Ask these, save them to a new `my-ads/my-ads-profile.md` from `reference/profile-template.md`, mention once that saying "get started with my ads" fills in the rest, and carry on:
  1. Which ad are we making (paste the words, or describe it), and which ad are we copying the layout of (link or screenshot)?
  2. Brand colours, font and logo (or "none yet")?
  3. A real photo to use, or should the picture be generated?

## Steps
**A. Recreate any format with no card yet.** For each "recreate" ad: break the competitor ad down into a new card (`reference/format-card.md`): layout with numbers, type, beats and timing, the ending, what it needs. Layout only: never its words, pictures, logo or name. Save it to the templates folder and say so. A video needs the file or a link; a static needs only a screenshot.

**B. Sort the ads into lanes** (`reference/lanes.md`): static, motion, presenter, real footage, mixed. Say what each lane will use here (the tools the user has, or a hand-over).

**C. Price it.** Add up every paid generation (images, video clips, voices, presenter takes). Say the total once and wait for a yes before spending anything. Free work (templates rendered in code, prompts to paste, shot lists) goes ahead.

**D. Make, lane by lane,** from the card each time, so the same format comes out the same way:
- **Static:** a locked template from the folder if there is one (rendered in code, the real photo untouched); otherwise an image model with the card's layout and the prompt in `reference/static-prompts.md`, the real photo attached; in the Claude app, the prompt to paste. An image model is for the picture or a prop, not for inventing a layout.
- **Motion video:** the card's beats with the words, photos or footage, music and an optional voice: rendered in code where Claude can (Claude Code with HyperFrames), otherwise an edit sheet for the user or their editor (CapCut, Canva) with every line timed.
- **Presenter video:** the rough cut first (H). Then the take: the owner or a creator films it from the brief's filming steps, or an AI presenter if the user chose one (cost said first, marked AI-made). The take drops into the same edit.
- **Real footage:** the shot list and filming steps from the brief; the edit is made when the clips come back.

**E. Check each ad against its reference** with fresh eyes (`reference/finished-check.md`), the reference beside it. A fail is fixed and made again, at most twice, then flagged with the reason. Only passes are shown.

**F. File and hand over.** Finished files in `my-ads/creative/round-<n>/`, named by ad code, hook and size (`FQ12-S01-A-4x5.png`). Write `my-ads/creative/made-round-<n>.md`: what was made, from which card, the lane, the cost, anything skipped and why. Show the batch for the user's yes (every gate level sees the finished ads until level 4, where only launch is asked). Update "Current step" and "Next step" in the profile.

**G. Learn.** Each correction the user gives goes onto the card it belongs to ("Our versions" and its rules), so every later ad of that format gets it. When P `kill-or-keep` names winners, note them on their cards.

## Decision rules
- Every ad is made from a card. A strong ad with no card is recreated as a card first; nothing is freestyled.
- Copy the layout, never the content: no words, names, logos or photos from the reference ad.
- One version per idea by default; a second version only when the round is testing it.
- Facts only from the profile: no made-up reviews, prices, years or guarantees.
- Production to match the budget (rules of thumb, section 5).
- Real reviews and real people are never faked; an AI picture is never presented as a named real job.

## Output
1. One line: "<n> ads made (<s> statics, <v> videos), <f> flagged, cost <amount>. Files in my-ads/creative/round-<n>/."
2. The ads (or the hand-overs for anything a person makes), each with its card and check result.
3. Next: "Happy with them? Next is J `account-setup` (first launch) or M `launch-build` (account ready), which builds them as drafts only when you say \"build it\"."

Statuses: `pass` · `fix` (flagged after two tries) · `needs_data` (no brief, no reference ad, or a card needs something the business doesn't have).

## Guardrails
- Files go in `my-ads/` in the folders listed in `reference/folders.md`.
- Nothing is published or created in the ad account.
- Paid generation spends the user's balance: say the cost before each batch and generate only on a yes, at every gate level.
- The user decides how the ads are made, AI included; AI-made assets are noted for Meta's disclosure.
- Tool notes (silent): before any tool call, read `my-ads/my-tool-notes.md` and apply any `always` fix; when a call fails, fix it if possible and write the row yourself without asking (`reference/tool-notes-template.md`). End with a run report: made, skipped, failed and why, cost. One line: "<n> tool problems fixed and noted."
