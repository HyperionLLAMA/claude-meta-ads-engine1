# Laying out a campaign

## The three levels
| Level | What you decide there |
|---|---|
| Campaign | The objective (what Meta should chase), whether Meta spreads one budget across the ad sets, special ad category |
| Ad set | Where the result happens (website, instant form, calls, messages), the event Meta optimises for, budget (if each ad set has its own), locations and audience, placements |
| Ad | The page and Instagram account it runs under, the image or video, the words, the button, the link |

## Pick the objective from the funnel
| What happens after the click | Objective | Where the result happens | Optimise for |
|---|---|---|---|
| They buy on your site | Sales | Website | Purchase |
| They fill a form on your site (quote, enquiry, sign-up, registration) | Leads | Website | Lead (or CompleteRegistration) |
| They book on your site | Leads | Website | Lead at first; the booking event once enough bookings come in (V `optimise-for-the-goal`) |
| They fill a form inside Facebook/Instagram (no website) | Leads | Instant forms | Leads; switch on the "higher intent" form type to cut junk |
| They call you | Leads (or Engagement, depending on the menu) | Calls | Calls |
| They message you (WhatsApp, Messenger, Instagram DM) | Engagement or Leads | Messaging apps | Conversations or leads |

Not Awareness, Traffic or Engagement "to get cheap clicks": Meta finds people who click, not people who buy.

## Pick the shape from the budget
| Budget | Shape | Why |
|---|---|---|
| Enough for at least 2 ads × the daily floor per ad set (about 5–6 a day each, rules of thumb, section 2) | **Fair test:** one campaign, one ad per ad set, each ad set with its own daily budget | Every ad gets the same chance, so a win means the ad won, not that Meta favoured it early |
| Less than that | **Small-budget start:** one campaign, Meta spreads one budget across 3 ads in one ad set | You can't fund separate budgets; accept that Meta will pick favourites, and judge each ad on what it actually spent |
| Already have 4–6 proven winners | **Scaling campaign** | Not built here: that's S `scale-check` |

Small-budget start, the catch: one ad can take most of the money in a day. An ad that has spent a fraction of the target cost hasn't been tested yet; say so rather than calling it a loser.

## Settings for a test (unless there's a reason to change one)
- **Audience:** broad. Locations + age only; let Meta's automatic audience find people. Interests only when the product is so specific that broad wastes money (and test it against broad).
- **Locations:** where you can actually sell. National or online: the country (or countries). Local business: the towns, postcodes or a radius you serve, and nothing outside it. Choose "people living in" if the option is there, so tourists don't count (Meta removed this toggle on most accounts and defaults to "living in or recently in"; if the option isn't shown, move on).
- **Placements:** automatic (Meta picks Facebook, Instagram, Reels, Stories and so on). Remove one only if it's clearly wasting money once data comes in.
- **Bid:** highest volume, no cost cap, until you know your real costs.
- **Dynamic / mixed creative:** off while testing, so each ad is one known thing.
- **Schedule:** run all day; no end date.
- **Exclusions:** existing customers if you have a list; nothing else at first.

## Special ad categories
Required by Meta for: housing (property sale or rent, mortgages, letting, home insurance), employment (job ads), financial products and services (credit, loans, banking, insurance, investment), and social, electoral or political issues. These narrow the targeting options (no age or postcode targeting in some places). Building work, home improvement, healthcare and most services are **not** in a category. If unsure, check Meta's current list; picking one you don't need limits targeting for nothing, leaving one out that you need gets ads rejected.

**Health & Wellness data restrictions:** Meta restricts lower-funnel website pixel events (`Lead`, `Schedule`, `Purchase`) on domains categorised under health and wellness (such as clinics, physiotherapists, or therapists). If your domain is restricted, use Meta's Instant Forms or allowed upper-funnel events instead.

## Naming
Names are for you, not the customer. Every ad's code comes from the campaign it's in, so one glance at a code tells you which campaign, which type of ad and which version, and the same code is used in the tracking sheet.

**1. Give the campaign a short tag:** 2–4 capital letters for the offer, plus the month as two digits. "Free quote, December" → `FQ12`. "Spring sale, March" → `SS03`. Two campaigns for the same offer in the same month add a letter: `FQ12B`.

**2. Build every name from the tag:**
| Level | Pattern | Example |
|---|---|---|
| Campaign | `<tag> · <offer> · <test or scale>` | `FQ12 · Free quote · test` |
| Ad set | `<ad code> · <audience or area>` | `FQ12-V01 · Broad UK` / `FQ12-S02 · St Albans 10mi` |
| Ad | `<ad code> · <angle or first words>` | `FQ12-V01 · before-and-after` |

**3. Ad codes:** the campaign tag, then `V` video, `S` single image or `C` carousel, then a number: `FQ12-V01`, `FQ12-S02`, `FQ12-C03`. A new version of an ad adds a letter: `FQ12-V01b`, `FQ12-V01c`, so the family stays together. When a winner moves to a scaling campaign it keeps its code, so its history follows it.
