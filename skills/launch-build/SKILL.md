---
name: launch-build
description: Turns a test plan into a build sheet, then builds the campaign in the Meta ad account as an unpublished draft when the user says "build it" (or gives click-by-click steps). Use when someone says "build the campaign", "set up the campaign", "build it for me", "create the ads in my account", "walk me through Ads Manager", "what do I click", "build sheet", "what settings do I use", "URL parameters", "UTMs", or has a test plan ready.
---

# Build the campaign (as a draft)

Step M of the engine (Part 3, Campaign set-up). Say "Step M.<letter>: <name>" as each step runs.

## When it runs
- After L `campaign-structure` (the test plan), S `scale-check` (scaling campaign), U `retargeting` (retargeting campaign and audiences) or V `optimise-for-the-goal` (a new ad set on a deeper event).
- Any time they're about to build a campaign.
Next skill: N `ready-to-launch`.

## Inputs
Read `my-ads/my-ads-profile.md` and the latest `my-ads/campaigns/test-plan-<yyyy-mm>.md` first.
- **No test plan?** Run L `campaign-structure` first (quickly, if they're in a hurry); the build comes from it.
- **No profile?** Ask these, save them to a new `my-ads/my-ads-profile.md` from `reference/profile-template.md`, mention once that saying "get started with my ads" fills in the rest, and carry on:
  1. The page and Instagram account the ads run under
  2. The dataset ID and the event
  3. The link each ad sends people to
- Also needed: the ad files in both sizes (from I `produce-ads`, in `my-ads/creative/round-<n>/`), the words for each ad (or "write them" → F `hooks-and-scripts`), the button for each ad.
- The Meta Ads connector. Not connected? Ask them to connect it (Settings → Connectors → Meta Ads). If they can't, the build is by hand from the sheet (step G).

## Steps
**A. Gather.** List what's in hand and what's missing: files in both sizes, words, links, page, Instagram, dataset. Ask only for what's missing.

**B. Fill the sheet.** Fill every field of the sheet in `reference/build-sheet.md` from the plan: campaign, ad sets (one row each), ads (one row each, with their codes from the campaign tag), the URL parameters line. Missing a file size → blocker.

**B2. The form (Meta's form path).** Write the instant form into the sheet from L `campaign-structure`'s plan: form type (higher intent), intro, 2–4 qualifying questions, privacy link, thank-you screen with what happens next. The user builds the form in Ads Manager (the connector attaches an existing form by its ID); give the click path.

**C. Blockers.** Run "Before Publish" in `reference/build-sheet.md` against what's known. Anything that stops the build (no event proven, a missing file size, no link) goes at the top and the build waits.

**D. Show and ask.** Show the sheet. Then one question: "Shall I build this in your ad account as a draft? Nothing will be live and nothing can spend until you press Publish yourself." Build nothing without a clear yes.

**E. Build.** Follow `reference/connector-build.md` in order: account facts, media, campaign, ad sets, creatives, ads, fixing any errors the connector reports as you go. Ask about AI-made media before the creatives. Never publish or activate.

**F. Read it back.** Read the draft and list what's there against the sheet. Say whether it went into the Ads Manager draft or was created paused. Save `my-ads/campaigns/build-sheet-<campaign>.md` with the IDs, status "built as draft <date>", and any automatic enhancements Meta switched on. Update "Current step" and "Next step" in the profile.

**G. Without the connector.** Give the "Click by click" path from `reference/build-sheet.md` with their names and values in it. They build it, save it unpublished, and tell you when it's done.

## Decision rules
- Manual set-up for every test, so each ad set's budget and each ad's results stay visible.
- Fair test: no campaign budget; each ad set has its own. (The connector defaults to a campaign budget, so leave it off on purpose.)
- Nothing left as "default" on the sheet.
- Every ad has both sizes before it's built.
- Automatic audience and automatic placements stay on unless the plan gives a reason.
- No yes, no build. A yes covers this sheet only; a changed sheet needs a new yes.

## Output
1. One line: "Built as a draft: <n> ad sets, <budget>/day. Nothing is live." or "<n> blockers before building: <first one>."
2. The filled build sheet (with IDs once built).
3. What was built, read back from the account.
4. The run report: what each tool call did, skipped or failed, and why.
5. Next: "N `ready-to-launch` checks it; then I publish when you tell me to, or you press Publish."

Statuses: `pass` (built as draft, or sheet ready to build by hand) · `fix` (blockers listed) · `needs_data` (no test plan, files or links).

## Guardrails
- Files go in `my-ads/` in the folders listed in `reference/folders.md`.
- Builds only as an unpublished draft (or paused), only after the user's yes. Never publishes or activates (that's N `ready-to-launch`, on the user's word), and never pauses, deletes or changes the budget of anything already in the account.
- The AI disclosure is the user's call: ask, never assume.
- Menus move. Without the connector, if their screen doesn't match, find the setting by what it does.
- Tool notes (silent): before any tool call, read `my-ads/my-tool-notes.md` and apply any `always` fix; when a call fails, fix it if possible and write the row yourself without asking (`reference/tool-notes-template.md`). One line in the output: "<n> tool problems fixed and noted."
