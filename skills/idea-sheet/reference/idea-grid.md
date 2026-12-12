# The idea sheet

An ad is three choices: **what it says** (the angle and hook), **how it looks** (the format), and **what it asks for** (the offer). For local ads the offer is locked (D `offer-check`) and the same in every ad, so a round tests hooks and formats.

The idea sheet makes HOME's two decisions: **H**, which kind of hook each ad opens with, and **O**, the offer it asks for. F `hooks-and-scripts` then writes the words: the hook lines, **M** (make it real, the body) and **E** (easy yes, the close).

## Proven formats first
Before filling the sheet, list the **proven formats** from the research's competitor table (rules of thumb, section 5): ads running 30+ days, ads the advertiser made new versions of, and layouts 2+ advertisers run. For each: the advertiser, days running, the link, and its layout in one line ("question headline + real photo of the problem + circle").

Then fill the rows **proven first**: put each angle on a proven format it fits. Mirror the layout, never the words, pictures or logo. A long run is a sign, not proof: two advertisers landing on the same layout is a stronger one.

## Template, recreate or wildcard
Every row starts from something real. Nothing is freestyled.
| Source | When | What happens next |
|---|---|---|
| **Template** | A proven competitor ad matches a format card in the templates folder (same layout and beats, different words or colours) | Scripts are written into that card's slots; I `produce-ads` makes it from the card |
| **Recreate** | A strong proven ad with no card yet | I `produce-ads` first breaks the competitor ad down into a new card (layout, type, beats, timing; never its words, pictures or logo), saves it to the templates folder, then makes ours from it. The folder grows every round |
| **Wildcard** | At most one per round: a card in the folder that nobody in this market runs yet | Made like a template; it's the round's experiment, so it's always shown to the user first (gate level 1) |

The free **Ad Format Library by Agency Club** ([formats.agencyclub.co](https://formats.agencyclub.co)) is a good place to find proven local formats to recreate; link to it and credit it, never copy its ads.

## Statics and video
Decide the split before the rows (rules of thumb, section 5, "Statics v video"). Video comes in four kinds, set by who or what's on screen, and the card says which:
| Kind | On screen | Needs |
|---|---|---|
| Motion | Text, photos, cards, a voiceover; nobody on camera | Photos or footage of the work, or nothing for text-only |
| Presenter | A person talking to camera (owner, staff, a paid creator, or an AI presenter) | Someone to film, or the user's yes to an AI presenter |
| Real footage | The job itself, filmed (walkthroughs, before and after reveals) | Footage the business films |
| Mixed | A presenter plus footage (picture in picture, side by side) | Both |

## Where angles come from (best first)
1. **Customers' own words:** reviews (yours and competitors'), sales calls, emails, comments, the questions people ask before buying.
2. **What's working:** your own winning ads (Part 4), and the long runners from C `market-research`.
3. **The business:** what's different about it, the proof it has, the guarantee it can really give.

## Five kinds of angle to cover across a round
| Kind | It answers | Example (a window and door company) |
|---|---|---|
| Want | What they're hoping for | "A warm front room without the draught" |
| Fear | What they're worried about | "Fitters who leave a mess and never come back to fix things" |
| Objection | Why they haven't bought yet | "Thought new windows meant 15k? Most homes are under 6k." |
| Myth | A belief that's stopping them | "You need planning permission to change your windows" (usually you don't) |
| Proof | Why believe you | "1,400 homes fitted in Essex, 4.9 stars" |

A first round: as many kinds as the budget can test (rules of thumb, section 5), so you learn which kind of message your market answers.

## HOME H: pick the hook type for each ad
| Code | Hook | Like |
|---|---|---|
| H1 | Call them out | "If you live in Chelmsford and you're getting roof quotes…" |
| H2 | Point at it | "See this crack in the drive? Every frost makes it bigger." |
| H3 | Show the result | "Look at this kitchen extension." |
| H4 | Lift the lid | "Here's what nobody tells you about window quotes." |
| H5 | Lead with the offer | "Free 3D driveway designs for Brentwood homeowners." |
| H6 | Ask them | "When did next door's house start looking newer than yours?" |
| H7 | Warn them | "The £5,000 mistake people make before they extend." |
| H8 | Catch the shopper | "Getting loft quotes? Get ours before you book." |
| H9 | Wanted | "WANTED: 10 Romford homeowners who want a new driveway." |
| H10 | Meet us | "We're a two-man team who've fitted kitchens in Watford for 15 years…" |
| H11 | Teach them | "Three things to check before you pick a roofer." |
Most used: on video H1, then H2 and H4; on statics H3 and H5, with H4 working across the most businesses. Never a hook that implies you know something personal about the viewer. Full detail: HOME in F `hooks-and-scripts`.

**Recipe** (the shape the script will take): video R1 local call-out · R2 point and teach · R3 result first · R4 lift the lid · R5 text over footage; static R6 problem stack · R7 wanted poster · R8 offer headline · R9 same house (before and after) · R10 quiet question.

## HOME O: the offer
One offer for the whole round: the locked first step from D `offer-check`, word for word, so the hooks are compared fairly. Note the one or two believability lines each ad will carry (fixed price, guarantee, no salesmen) and only ones that are true.

## Format families
A card in the templates folder is one exact layout inside one of these families. Each family links to a HOME recipe (F `hooks-and-scripts`, `reference/home.md`); real examples of each are in the free Ad Format Library by Agency Club.
| Format | Good for | Needs |
|---|---|---|
| Talking to camera | Trust, explaining, services | A person, a phone, a quiet room |
| Voiceover over footage or photos | Showing work, products, places | Real footage or photos |
| Text on screen (video or image) | Fast, cheap, testing a message | Nothing but words and a background |
| Single image: result / before-and-after | Visible results | Real photos (and allowed by policy, see G `ad-check`) |
| Single image: offer or headline card | Clear offers | A strong line and brand colours |
| Single image: review card | Proof | A review |
| Carousel | Steps, options, several products | 3–5 images that tell a story in order |
| Screenshot style (a note, a text message, a list) | Looking native in the feed | A short, real-sounding message |

## The sheet (copy and fill)
```
# Idea sheet · <business> · round <n> (<date>)
Offer in this round (HOME O): <the locked offer, word for word> · believability lines: <true ones only>
What we're testing: <angles | formats | one angle in several formats> · split: <s> statics, <v> videos
Proven formats in this market: <advertiser · days · link · layout, one line each>

| # / Ad code | Static or video | Format card (or ad to recreate, link) | Template, recreate or wildcard | Angle (kind + one line) | Hook type (H1–H11) + hook idea | Recipe (R1–R10) | Proof it uses | Source of the idea |
|---|---|---|---|---|---|---|---|---|
| 1 / `FQ12-S01` | | | | | | | | |
...
Spares (next round): <ideas that didn't make this round>
```

## One thing at a time
- **Testing angles:** same format and offer for every ad, different angles. Best first round.
- **Testing formats:** take a winning angle and try it in several formats.
- Changing angle and format at once means a win can't be put down to either; say so on the sheet if it happens.
