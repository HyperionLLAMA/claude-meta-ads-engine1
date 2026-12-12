# Plan (v2, 30 Nov 2026)

> **Historical snapshot:** The 22-skill table and ARMS table below record the initial 30 Nov plan. For the live 23-skill map (A–W) and current account rules (standing permissions, `ready-to-launch` publishing, etc.), see `skills/get-started/reference/engine-map.md` and `CLAUDE.md`.

**What:** a free pack of Claude skills that walks anyone, in any industry, through running Meta ads end to end with Claude. Given away free (comment-to-get-it on LinkedIn, so it doubles as a lead magnet), public on launch day.
**Method source:** Chris's private notes (brain repo). Rebuilt here in Chris's own words, names and examples. No source names or text.
**Structure model:** one job per skill, grouped, each with the same six parts (`docs/skill-template.md`); numbers labelled as starting points; `needs_data` instead of guessing.

## The process, lettered (arms rule 0)
Since 0.14.0 (11 Dec): Start A Get started · **Foundations** (AI leads, user checks) B Numbers → C Market research → D Offer check → E Idea sheet · **Creative** (user leads as creative director, gate levels in `shared/creative-gates.md`) F Hooks and scripts → G Ad check → H Creative brief → I Produce ads · **Campaign set-up** J Account → K Pixel and events → L Campaign structure → M Launch build → N Ready to launch · **Analyse** O Tracking sheet → P Kill or keep → Q Where it's breaking → R Next iterations · **Scale** S Scale check → T Why it's not working → U Retargeting → V Optimise for the goal · W Weekly readout. The skills table below keeps the 30 Nov letters for history; `skills/get-started/reference/engine-map.md` is the live map.

## Who starts where (get-started decides)
| Situation | Start at |
|---|---|
| Never run ads | Part 1 |
| Running ads, not working | Part 4, then "why it's not working" |
| Running ads, working, wants more | Part 5 |
| Wants insights on their account | Weekly readout |
| Needs ads made | Part 2 |

## The skills (22)
| Step | Skill | Part | One job | Live data |
|---|---|---|---|---|
| A | `get-started` | — | Explain the pack; interview (what you sell, price, what a result is, who buys, past ads, budget, connector?); write `my-ads-profile.md`; route | Optional: list ad accounts |
| B | `numbers-first` | 1 Foundations | What you can afford per result, worked back from price, margin and conversion rates; target and switch-off line | No |
| C | `offer-check` | 1 Foundations | Build or sharpen the first step the ads ask for (what they get, why believe it, what happens next) | Optional |
| D | `account-setup` | 1 | Walk through business account → page → Instagram → ad account → payment → dataset, in order; check what exists | Yes |
| E | `pixel-and-events` | 1 | Pick events for the funnel, install, test, server-side events, event quality | Yes |
| F | `campaign-structure` | 2 Set-up | Test v scale campaigns, ad sets, budget per ad, naming | Optional |
| G | `launch-build` | 2 | Fill the build sheet, then build it as an unpublished draft through the connector (or click-by-click without it) | Yes (creates drafts) |
| H | `ready-to-launch` | 2 | Read the built campaign back, check it against the sheet before spend | Yes |
| I | `market-research` | 3 Creative | One batch: customer voice from calls, CRM/sales and reviews + competitor ads (longest-running first) | Yes (connected tools + Ad Library) |
| J | `idea-sheet` | 3 | Angles × formats grid; what to make next | No |
| K | `hooks-and-scripts` | 3 | Hooks per idea, then a script on one of our own structures | No |
| L | `ad-check` | 3 | Score an ad on our checklist + Meta policy; rewrite the weakest part | Optional |
| M | `creative-brief` | 3 | Brief for whoever films, edits or generates | No |
| N | `tracking-sheet` | 4 Analyse | Set up and update target v actual + changes log | Yes |
| O | `kill-or-keep` | 4 | Per ad: kill, keep or wait, with the rule that decided | Yes |
| P | `where-its-breaking` | 4 | Hook rate, hold rate, click rate, CPM: which part fails | Yes |
| Q | `next-iterations` | 4 | One-change versions of winners; replacements for losers | Yes |
| R | `scale-check` | 5 Scale | Enough winners? which phase? scaling campaign and budget steps | Yes |
| S | `why-not-working` | 5 | Fix order: tracking → creative → audience → offer, with evidence | Yes |
| T | `retargeting` | 5 | Audiences, one ad per objection, budget | Yes |
| U | `optimise-for-the-goal` | 5 | When to switch optimisation from leads to the real result | Yes |
| V | `weekly-readout` | — | Runs M, N, O, Q, T on the live account; one page; schedulable; acts only under standing permissions | Yes |

## Shared pieces
- `shared/profile-template.md` → each user's `my-ads-profile.md` (written by A, read by all)
- `shared/rules-of-thumb.md`: every number, each labelled "starting point, adjust to your account"
- Each skill's knowledge in its own `reference/` folder (the pack must travel without the brain)

## ARMS table
| | Answer |
|---|---|
| Process | A to V above; each skill says its letter as it runs |
| Skill | 21 database skills; knowledge in `reference/` and `shared/`, not in SKILL.md |
| Model | Data pulls and sheet updates: small model fine. Diagnosis, hooks, scripts: strong model |
| Routine | V `weekly-readout` is the only routine candidate (user's own choice to schedule); passive, only flags kills, scales, tracking breaks |
| Trigger | Every skill by phrase; V also on a schedule |
| Memory | `CLAUDE.md` → README → `docs/next-up.md`; per user: `my-ads-profile.md` |
| Apps | Meta Ads connector: read everywhere; create (draft only, after the user's yes) in L `launch-build` only; never publish, activate, pause, delete or change budgets. Fallback: screenshots, exports, the click-by-click sheet |

## Build order
1. `shared/` files + A `get-started`
2. Part 1 (B, C, D)
3. Part 4 + U (works on any running account; most value fast)
4. Part 2 (E, F, G)
5. Part 3 (H to L)
6. Part 5 (Q to T)
7. Package: plugin + claude.ai zip, launch post

## Open
- Not waiting on Dmitry Chistov's SEO pack (Chris, 30 Nov): build part by part with our own method.
