# Kill, keep or wait: the decision for each ad

Judge each ad on **the result that pays** (cost per lead, per call, per sale), against the target in `my-ads/my-ads-profile.md`. The softer measures (click rate, hook rate and so on) only explain *why*; they never decide on their own. An ad with a beautiful click rate and no leads is a loser; an ad with an ugly click rate and cheap leads is a winner.

## The decision table
| The ad… | Verdict | Why |
|---|---|---|
| Has run under 3 days, or under 48 hours since its last edit | **Wait** | Too early to judge (rules of thumb, section 2) |
| Has spent less than its target cost per result, with no result | **Wait** | It hasn't had a fair chance yet |
| Cost per result at or under target, after 3–5 days | **Keep: winner** | It's doing the job |
| Cost per result above target, but under the switch-off line, with results | **Keep: watch** | Might settle; look again in 2–3 days |
| Has spent the switch-off line (2× target) with no result at or under target | **Switch off** | Rules of thumb, section 2 |
| Was a winner, and its last 3–5 days are above target while earlier days were under | **Tired** | Ads wear out; replace it with a new version (R `next-iterations`) |

## Small-budget campaigns (Meta spreads one budget)
Meta often gives most of the money to one ad. Judge each ad on **what it actually spent**: an ad that's spent a fraction of its target cost hasn't been tested, so it's **Wait**, not a loser. If one ad takes nearly everything for a week and the others sit untested, say so: either accept Meta's pick, or test the others in their own ad sets when budget allows.

## A brand-new account
Costs often start high and fall over the first week as Meta learns. In the first 5 days, compare ads with each other more than with the target, and don't switch off everything at once.

## How many winners
Count the winners. 4–5 steady winners (2 on a small budget, rules of thumb, section 4) → S `scale-check`. Fewer → keep testing new ads in the slots the switched-off ads leave.

## Switching off
Only ads with a `switch off` verdict. The engine switches them off through the connector when the user says so, or under a standing permission in their profile (for routines). Otherwise the user does it: Ads Manager → the campaign → the ad set (fair test) or ad (small-budget) → the toggle. Every switch-off is logged in the tracking sheet's "What changed today".
