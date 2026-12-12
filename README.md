# Meta Ads Engine for Claude

Free Claude skills that run Meta (Facebook and Instagram) ads with you, start to finish, for **local businesses**: built on home improvement (roofing, driveways, extensions, windows, kitchens, gardens) and just as happy with any local service.

Never run an ad? It starts with what you can afford to pay for a customer and the offer your ads lead with, then takes you through set-up, research, making the ads, launching a fair test, reading the results and scaling what works. Already running ads? It reads your account and tells you what's working, what to switch off, what to change and when to spend more.

## Install (2 minutes)

**Claude Code** (terminal, desktop app or IDE):
```
/plugin marketplace add HyperionLLAMA/claude-meta-ads-engine1
/plugin install meta-ads-engine@meta-ads-engine
```
*(Forked from [chrisavandy-automation/claude-meta-ads-engine](https://github.com/chrisavandy-automation/claude-meta-ads-engine).)*

**Claude app (claude.ai):** download `dist/meta-ads-engine-all-skills.zip` from this repo, unzip it, and upload each skill's zip under Settings → Capabilities → Skills. Start with `get-started`, `numbers-first`, `offer-check`, `hooks-and-scripts` and `kill-or-keep` if you don't want all 23.

## Connect your tools (strongly recommended)

1. **Your Meta ad account.** In Claude: Settings → Connectors → add **Meta Ads**, and sign in with the Facebook profile that manages your ad account. Claude can then read your numbers and build campaigns for you as drafts.
2. **Your customer data, whatever you have:** your sales call recorder, your CRM or shop, and wherever your reviews live. Your customers' own words write better ads than anyone, and your sales data shows which ads actually make money. No connector for something? Paste the best 10–20 when Claude asks.

3. **Optional (Claude Code only): Treg, so Claude can make your static ad images right in the chat.** [Treg](https://github.com/superdesigndev/treg) gives Claude pay-per-use image and video tools with no extra subscriptions. In Claude Code:
   ```
   /plugin marketplace add superdesigndev/treg
   /plugin install treg@treg
   ```
   Then run `/mcp`, pick treg and sign in. New accounts get $1 free; after that, $5–10 of credit covers plenty of ad images. (Treg's connector for the Claude app doesn't include image generation, so in the Claude app you get a prompt to paste into Gemini or ChatGPT instead.) Treg can also make video clips, voices and AI presenters for `produce-ads`; Claude always says the cost first and spends only on your yes.

Without either, everything still works: you paste screenshots, and Claude writes you a click-by-click sheet for Ads Manager.

## Then just ask

In your own words, for example:
- "Help me run Meta ads for my business"
- "My Facebook ads aren't working"
- "Look at my ad account and tell me what to do"
- "Write me five new ads"

The first time, Claude asks a few quick questions (what you sell, what a sale is worth to you, what counts as a result, your budget), saves the answers to `my-ads-profile.md`, and tells you where to start. There's nothing to type first: the questions start by themselves the first time you ask about ads. (In Claude Code you can also run it directly with `/meta-ads-engine:get-started`.)

## How it writes your ads: HOME
Every ad is written with **HOME** (Hook, Offer, Make it real, Easy yes), a method built from what roughly 190 real local ads actually do: 11 hook types, one locked offer with a reason to believe it, a body that proves the fix, and a close that says what happens next. Every ad copies a format that's already working: one from your templates folder, or a competitor's proven ad recreated as a new format card first (layout only, never their words or pictures). Nothing is freestyled. Static ads come out as finished images (Claude Code with Treg) or **ready-to-paste prompts for Gemini or ChatGPT**, using your real job photos.

Inspiration: the free **Ad Format Library by Agency Club** ([formats.agencyclub.co](https://formats.agencyclub.co)) shows each format running for real local businesses. Thanks to Agency Club for sharing it.

## Leads without a website
By default your ads use **Meta's own lead form**: nothing to build or host. Claude helps you set up the form, the qualifying questions and lead alerts. Already have a page that converts? Use that instead.

## What Claude can and can't do in your account

| Claude… | When |
|---|---|
| Reads your account, results and the Ad Library | Any time |
| Builds campaigns, ad sets, ads and audiences | **Only as unpublished drafts**, only after you say "build it" |
| Publishes a campaign | Only after its checks pass, and only when you say "publish it" |
| Switches losing ads off | When you say so, or automatically if you've given it standing permission in your profile |
| Raises the budget on a scaling campaign | When you say so, or by its schedule if you've given it standing permission |
| Deletes anything | Never |

Whenever Claude builds, publishes, switches off or changes a budget, it ends with a short report of exactly what it did.

## What's inside: 23 skills in five parts

| Part | Skills |
|---|---|
| Start | `get-started`: your profile, your data, where to begin |
| 1. Foundations: AI leads, you check | `numbers-first` · `market-research` · `offer-check` · `idea-sheet` |
| 2. Creative: you lead, AI drafts | `hooks-and-scripts` · `ad-check` · `creative-brief` · `produce-ads` |
| 3. Campaign set-up | `account-setup` · `pixel-and-events` · `campaign-structure` · `launch-build` · `ready-to-launch` |
| 4. Analyse | `tracking-sheet` · `kill-or-keep` · `where-its-breaking` · `next-iterations` |
| 5. Scale | `scale-check` · `why-not-working` · `retargeting` · `optimise-for-the-goal` |
| Every week | `weekly-readout`: one page on your week, and the three things to do next |

**Data is AI's job, taste is yours.** Foundations runs on data: your numbers, your market, your offer, and a plan for every ad (angle, hook, static or video, and the proven format it copies). Creative needs a creative director, and that's you. At first you approve every step; as you trust it, you loosen the gates until you only say go or no-go on launch (`creative-gates.md`, set in your profile).

Each skill does one job, says which step it is (A to W) and which skill comes next. Every number it uses is a starting point you can change; once your own results come in, yours win.

**Run it every week automatically:** set up a weekly scheduled task in your Claude app that says "run the weekly-readout skill". It only acts where your profile's standing permissions allow; everything else waits for your yes.

## It learns from its own mistakes

When a tool call fails on your account, Claude fixes it, writes the fix to `my-tool-notes.md` (next to your profile) and applies it automatically next time. You don't do anything. This works fully in Claude Code and the desktop app with a folder open; in a plain chat, the notes only last that chat.

Found a problem it can't fix? Open an issue on this repo.

## Files it keeps for you

| File | What's in it |
|---|---|
| Everything lives in `my-ads/` | `brand/`, `photos/`, `research/`, `scripts/`, `templates/`, `creative/`, `campaigns/`, `reports/` |
| `templates/` | One folder per ad format you copy: a format card (layout, slots, what it needs, the ad it came from), growing every round |
| `my-ads/my-ads-profile.md` | Your business, targets, offer, data sources, standing permissions and where you are |
| `my-ads/reports/ads-tracker.md` + dashboard | Target v actual, a daily log of changes, every ad you've run with its HOME hook, and a one-page dashboard |
| `my-ads/research/market-research-<month>.md` | The 6C research: your customers' words, what competitors run, forums and creators, 10 angles and the wedge |
| `my-ads/my-tool-notes.md` | Tool problems Claude has fixed on your account |
| Plans, scripts, briefs, build sheets, readouts | One file per job, so nothing lives only in a chat |

## For contributors
- `skills/<name>/SKILL.md`: the steps; `skills/<name>/reference/`: what the skill knows
- `shared/`: the rules of thumb, the profile template, the folder layout and the tool-notes template. Edit here, then run `scripts/sync-shared.sh`
- `scripts/package.sh`: rebuilds the claude.ai zips in `dist/`
- `node scripts/check.mjs`: checks shared sync, zip freshness, reference links, table columns, stale step letters, version parity and trigger test coverage
- `tests/run-triggers.sh <label>`: with the plugin installed, sends 24 everyday requests to Claude and records which skill starts for each (all should match)
- `docs/plan.md`: the plan · `docs/skill-template.md`: the shape every skill follows · `docs/next-up.md`: handover · `docs/tool-notes.md`: tool problems found while building

MIT licence. Version 0.14.1.
