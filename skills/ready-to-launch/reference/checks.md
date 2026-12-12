# The checks before Publish

The campaign is built but not yet published (or published and paused). Each check says what to look at with the Meta Ads connector, and what to ask for without it.

| # | Check | Pass when | With the connector | Without it |
|---|---|---|---|---|
| 1 | Matches the sheet | Every campaign, ad set and ad setting equals the build sheet | Read the campaign, ad sets and ads; compare field by field | Screenshots of each level's settings, or they read them out |
| 2 | Objective and event | Objective and event as planned; on the website path, the event has fired in real tests | Ad set's optimisation event; dataset's recent events | Screenshot of the ad set's conversion section + Events Manager overview |
| 3 | Dataset on every ad (website path) | Website events ticked with the right dataset on each ad | Ad tracking settings | Screenshot of the ad's tracking section |
| 4 | Budgets | Each ad set (or the campaign) has the planned daily budget; total matches the plan | Budgets at each level | Screenshot |
| 5 | One ad per ad set (fair test) | Exactly one active ad in each ad set | Count ads per ad set | They count |
| 6 | Locations and age | Only where they sell; "living in" where offered | Ad set targeting | Screenshot |
| 7 | Special ad category | Set if (and only if) the plan says so | Campaign setting | Screenshot |
| 8 | Both sizes | Each ad shows correctly in feed and in Stories/Reels; no key words under the covered areas | Ad previews per placement | Preview screenshots: feed + Reels |
| 9 | Links work (website path) | Each link opens the right page, fast, on a phone; URL parameters attached | Ad links + parameters | They tap each link on their phone |
| 10 | The form (Meta's form path) | Higher-intent form, qualifying questions, privacy link, thank-you screen says what happens next, lead alerts switched on and tested | Read the ad's form | Screenshot of the form + a test lead received |
| 11 | Page matches the ad | Same offer, price, area and promise on the page as in the ad | Look at the ad copy and the page | Ad copy + page URL |
| 12 | Meta policy | No personal-attribute questions, no banned claims or products, no fake buttons (G `ad-check` Part 2) | Ad copy and images | Ad copy and images |
| 13 | Names | Every name follows the plan and each ad code matches the tracking sheet | Entity names | Screenshot of the campaign list |
| 14 | Columns | A saved column set shows result, cost per result, and the rules-of-thumb section 3 measures | Not visible to the connector | Screenshot of the columns |
| 15 | Money | Payment method active; any account spending limit above the planned spend for the test | Account status and spend limit | Billing screenshot |

## What blocks launch, and what doesn't
- **Blocks:** 1, 2 (objective & event; pixel test on website path only), 3 (website path only), 4–7, 9 (website path only), 10 (form path only), 12 (Meta policy), 15 (money). Any of these wrong spends money on the wrong thing or gets the account in trouble.
- **Fix today, but can launch:** 8 (if one placement looks off, it can be removed), 11 (if the mismatch is small), 13, 14.

## Defaults if there is no build sheet
When checking a campaign with no saved build sheet, compare against these engine defaults:
- **Campaign:** manual set-up; Sales or Leads objective matching the funnel; ABO (campaign budget off) with one ad per ad set for a fair test; highest volume bid with no cost/bid cap; A/B test off; special ad category only if required.
- **Ad set:** broad audience (Advantage+ audience on, locations + age only); Advantage+ placements; 7-day click, 1-day view attribution; dynamic/flexible creative off; each ad set funded at least to the daily floor (`reference/rules-of-thumb.md`, section 2).
- **Ad:** multi-advertiser ads off; square/4:5 for feed and 9:16 for Stories/Reels; URL parameters (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`) attached.

## After they publish
- Ads go into review first (usually minutes, can be a day). "In review" is normal; "Rejected" → read the reason, fix the ad, request review. Repeated rejections on the same ad: rewrite it rather than appealing again.
- Don't touch anything for the first 48 hours (rules of thumb, section 2): edits can restart Meta's learning.
