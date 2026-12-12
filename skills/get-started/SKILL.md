---
name: get-started
description: Sets up the Meta ads engine: a few questions about the business, connecting Meta and customer data, a saved profile, and where to start. Use the first time someone asks for help with Meta, Facebook or Instagram ads ("help me run my Meta ads", "help me with Facebook ads", "I've never run ads", "where do I start", "can you look at my ad account"), when they say "get started with my ads", or "update my ads profile".
---

# Get started

Step A of the engine. Say "Step A.<letter>: <name>" as each step below runs, so the user always knows where they are.

## When it runs
- The user's first request about Meta ads, whatever words they use. If they asked a specific question ("why is my cost per lead so high?"), say in one line that you'll ask a few quick questions first so the answer fits their business, then come back to their question in step F.
- They run it directly (`/meta-ads-engine:get-started` in Claude Code) or say "get started with my ads".
- They say "update my ads profile" (go to step C for the parts that changed, then D).

Other skills don't send users here when the profile is missing: each one asks the few questions it needs itself (each skill's Inputs section lists its 3–4 quick questions). This skill is the full version.

## Inputs
- Nothing required. If `my-ads/my-ads-profile.md` already exists, read it and only ask about what's missing or changed.
- The Meta Ads connector, if connected (step C asks them to connect it).

## Steps
**A. Situation.** One line on what's about to happen ("Eight quick questions so every step fits your business. Nothing changes in your ad account unless you tell me to."), then one question with these options:
1. I've never run ads
2. I run ads, but the results are poor
3. My ads work and I want more from them
4. I just want to understand what's going on in my account
5. I need new ads made
6. I've got ads ready and want to launch them

**B. Interview.** Ask in small batches (2–3 questions at a time, never a wall), and accept "not sure" for anything:
1. What do you sell, and roughly what does one sale cost the customer? What's left for you after costs?
2. What do you want from an ad: a sale, a lead, a booked call, an enquiry, a sign-up? What happens after someone clicks?
3. Who's your best customer, in a sentence? What usually stops people buying?
4. Where are your customers (a town, a country, anywhere online)?
5. What have you tried with ads so far, and what happened? (Skip for situation 1.)
6. What could you comfortably spend a month? Who'll make the ads, and who could be on camera (you, staff, a creator, an AI presenter, nobody)?
7. When a new enquiry comes in, how fast does someone reply: minutes, hours, or the next day?
8. Do you know your ad account ID and whether a pixel is installed? ("Not sure" is fine; step A.C below and J `account-setup` / K `pixel-and-events` check.)

If they don't know their conversion rates, say the engine will use starting points (`reference/rules-of-thumb.md`, section 1) until real numbers come in. Don't let a "not sure" stop the interview.

**C. Connect the account.** If the Meta Ads connector isn't connected, ask them to connect it now: "In Claude, open Settings → Connectors, add Meta Ads, and sign in with the Facebook profile that manages your ad account." Say in two lines why: Claude can then read your numbers directly and build campaigns for you as drafts; it only publishes when you tell it to, after checking, switches ads off or raises a budget only when you ask, so nothing spends until you say so. If they can't or won't, carry on: every skill also works from screenshots, exports and a click-by-click sheet.
Once connected: list the ad accounts they can see and let them pick one; note whether it has spent before and whether a pixel or dataset exists. Don't analyse anything yet.

**C2. Connect your customer data.** In one message, ask them to connect (Settings → Connectors) or point to whatever they have of these, and say why in one line: "Your customers' own words write better ads than anyone, and your sales data tells us which ads actually make money."
- **Sales calls:** a call recorder or meeting tool with transcripts, or a folder of transcripts or notes
- **Leads and sales:** their CRM, booking tool, shop or payments (whichever records who bought)
- **Your best past marketing:** ads, posts or flyers that did well, and the website page most leads come from
- **Reviews:** where their reviews live (Google, Trustpilot, their site, Facebook), connected or pasted
- **Anything else in customers' words:** emails, DMs, survey answers, common questions
- **Brand and photos:** "Got a logo, brand colours and photos of your work? Drop them in `my-ads/brand/` and `my-ads/photos/` (one folder per job), or tell me where they are. Nothing yet is fine."
- **Optional, and only when running in Claude Code** (never offer it in the Claude app, where Treg can't make images): **Treg** for making ad images (and video clips, voices, AI presenters) in the chat: "Want me to make your ad images for you? Install Treg (two lines, `/plugin marketplace add superdesigndev/treg` then `/plugin install treg@treg`, then `/mcp` to sign in). $1 free to start; a few dollars covers plenty of images. Skip it and I'll give you prompts to paste into Gemini or ChatGPT."
Whatever Claude has no connector for, a paste or export of the best 10–20 is plenty. Note in the profile's "My data sources" what's connected, what's pasted, what's missing. None at all is fine: C `market-research` works from competitors and their answers alone.

**D. Make the folder and write the profile.** Create `my-ads/` with the folders in `reference/folders.md`. Fill `reference/profile-template.md` with their answers (lead path defaults to Meta's own form; brand colours and font go in the profile). Write "not sure" rather than guess, and leave "My numbers" empty (`numbers-first` fills it). Set the gate level to 1 (tight) and say in one line what that means: "For now you approve every creative step; once you trust it, you can loosen that in your profile" (`reference/creative-gates.md`). Make an empty `my-ads/templates/` unless they point to a templates folder of their own.
- In Claude Code or any app that can save files: save it as `my-ads/my-ads-profile.md`.
- In a chat with no files: show the whole profile in one block and tell them to keep it (a Claude Project's knowledge, or a note) and paste it at the start of future chats.

**E. Route.** Use the "Where to start" table in `reference/engine-map.md`. Tell them, in two or three lines: where they're starting, why, and the next two steps after it. If they haven't worked out their numbers and they're heading for Part 4 or 5, send them to B `numbers-first` first and say why: without a target you can't tell a winner from a loser.

**F. Hand over.** Write "Current step" and "Next step" into the profile. If they came in with a specific question, answer it now by running the skill that owns it. Otherwise ask: "Shall I start <skill> now?" On yes, run it.

## Decision rules
- Situation → starting skill: the "Where to start" table in `reference/engine-map.md`.
- No target cost per result yet and heading to Part 4 or 5 → B `numbers-first` first.
- Connector says the account has never spent and they picked situation 2 or 3 → check with them (wrong account, or they ran ads somewhere else); don't route on a guess.

## Output
1. The saved (or shown) `my-ads/my-ads-profile.md`.
2. Three lines: "You're starting at <letter> <skill> because <reason>. After that: <next>, then <next>."
3. One question: "Shall I start <skill> now?" (or the answer to the question they came in with).

Statuses: `pass` (profile written) · `needs_data` (something needed to route is missing, e.g. no idea what a result is).

## Guardrails
- Files go in `my-ads/` in the folders listed in `reference/folders.md`.
- Reads the ad account freely. Only M `launch-build` creates (unpublished drafts, after the user's yes); only N `ready-to-launch` publishes (when the user asks); only P `kill-or-keep` switches ads off and only S `scale-check` raises the scaling budget (each when the user asks, or under a standing permission they set in their profile). Never deletes. Say this once, plainly, in step C.
- Don't judge their ads or account here; that's Part 4. Just find the starting point.
- Never invent a number for them. "Not sure" stays "not sure" until a skill works it out.
- Plain words. If a Meta term has to come up (pixel, ad set), explain it in one line the first time.
- Tool notes (silent): before any tool call, read `my-ads/my-tool-notes.md` and apply any `always` fix; when a call fails, fix it if possible and write the row yourself without asking (`reference/tool-notes-template.md`). One line in the output: "<n> tool problems fixed and noted."
