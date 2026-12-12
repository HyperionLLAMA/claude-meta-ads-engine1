---
name: offer-check
description: Builds or sharpens the first step a local business's ads ask for (free survey, design, quote, check, bonus, guarantee), with what they get, why it's worth it, why believe it, how easy it is and what happens next. Use when someone says "what should my offer be", "check my offer", "my offer is weak", "free quote isn't working", "what can I offer in my ads", "make my offer better", "risk reversal", or before writing ads.
---

# What's the first step my ads ask for, and is it strong enough?

Step D of the engine (Part 1, Foundations). Say "Step D.<letter>: <name>" as each step runs.

## When it runs
- New to ads, after C `market-research`: the offer is built from the research, never before it.
- Before any new round of ads (E `idea-sheet` holds this offer fixed).
- T `why-not-working` finds the offer is the problem.
Next skill: E `idea-sheet` (new to ads), or back to the skill that sent them here. A brand-new ad account can take days to verify: if there isn't one yet, start J `account-setup` now too.

## Inputs
Read `my-ads/my-ads-profile.md` and the latest `my-ads/research/market-research-*.md`, its brief and "For the offer" section first (the #1 fear, the objections, competitors' first steps, the wedge).
- **No research file?** Run C `market-research` first, then come back. If the user wants an offer now anyway, build it from the quick questions below and mark it `hypothesis` until the research is done.
- **No profile?** Ask these, save them to a new `my-ads/my-ads-profile.md` from `reference/profile-template.md`, mention once that saying "get started with my ads" fills in the rest, and carry on:
  1. What do you sell, and roughly what's a typical job worth?
  2. What do you offer people now before they buy (quote, visit, survey, nothing)?
  3. What do customers worry about most before choosing someone?
  4. What could you genuinely give, promise or include? (Guarantees, fixed prices, free extras, finance: only real ones.)

## Steps
**A. The current offer.** Write down what they offer now, in their words. Score it on the five parts in `reference/offers.md` (what they get, why it's worth it, why believe it, how easy, why now): `strong`, `weak` or `missing`.

**B. What the research says.** From the research file: the #1 fear and the top objections in the customers' words, the first steps competitors use (and which one most of them use), and the wedge. The aim is a step that answers the fear and stands out, not the same "free quote" as everyone.

**C. Three options.** Draft three first steps from different kinds in "Kinds of first step", each built from what the business can genuinely give, each answering the #1 fear or a top objection from the research, quoted next to it. At least one leans on the wedge.

**D. Check each pays.** Against B `numbers-first`: what each costs the business per lead and per job won. Drop any that doesn't fit.

**E. Make it believable and easy.** For the chosen one: one or two believability lines that are true, the "how easy" line, and the "what happens next" line. Urgency only if there's a real reason.

**F. Score it against the bar.** Score the chosen offer on the five parts in `reference/offers.md` (`strong`, `weak` or `missing`), each with the one line that earns the score. It clears the bar only when "what they get", "why it's worth it", "why believe it" and "how easy" are all `strong`; "why now" may be `none` when nothing true exists, never made up. Below the bar: say which part is short and the one change that would fix it, go back to C or E, and score again. Never ask for sign-off on an offer below the bar.

**G. Lock it.** Only once it clears the bar (or the user accepts a named gap in so many words). Save it to "My offer" in `my-ads/my-ads-profile.md`: the offer line, believability lines, what happens next, the value (if provable). Update "Current step" and "Next step".

## Decision rules
- No sign-off below the bar: the five-part score comes before the sign-off question, every time.
- Built from the research: each option names the fear or objection it answers, in the customers' words.
- One offer per test round; it changes only when the ads say the offer is the problem.
- Nothing promised that the business can't honour.
- Values and deadlines only if they're true; anything else gets a heads-up.
- The offer must fit the numbers; a generous step on a small job loses money.

## Output
1. One line: "Your offer: <offer line>. Believable because: <line>. What happens next: <line>."
2. The five-part score for the old offer and the new one, then one line: "Clears the bar: yes" or "Clears the bar: no, <part> is <score>; fix: <one change>".
3. The three options with what each costs, and why the chosen one won.
4. Next: "Next is E `idea-sheet`. No ad account yet? Start J `account-setup` alongside, as it can take days."

Statuses: `pass` (clears the bar, built on the research) · `hypothesis` (no research yet) · `fix` (below the bar, or current offer missing parts) · `needs_data` (don't know what they can give).

## Guardrails
- Files go in `my-ads/` in the folders listed in `reference/folders.md`.
- Reads the ad account freely; creates nothing.
- The business decides what it can honour; Claude never fills in a guarantee or finance option they didn't confirm.
- Tool notes (silent): before any tool call, read `my-ads/my-tool-notes.md` and apply any `always` fix; when a call fails, fix it if possible and write the row yourself without asking (`reference/tool-notes-template.md`). One line in the output: "<n> tool problems fixed and noted."
