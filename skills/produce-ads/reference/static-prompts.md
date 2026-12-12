# Static ads: a ready-to-paste image prompt

For a static ad with no locked template, the picture is made from a prompt: Claude runs it (Claude Code with Treg), or the user pastes it into an image tool (Gemini, ChatGPT, or similar), one per size. The layout comes from the ad's format card: describe it exactly, slot by slot. A designer or Canva works just as well from the same prompt.

## First: real photo, or generated?
Ask once per ad: **"Use a real photo of your work, or generate the picture?"**
- **Real photo (best):** pick it from `my-ads/photos/` (one folder per job). The prompt says "use the attached photo" and only adds the words and layout. Real jobs beat generated pictures every time.
- **Generated:** the prompt describes the scene in plain detail (the house, the job, the light, the season, the area's style of home). Fine for illustration; note it as AI-made so the disclosure can be set at build time.

## Brand
Read `my-ads/brand/` and the profile: logo (attach it if they want it on the image), colours as hex codes, font style (bold sans, condensed caps, calm serif). No brand yet: one strong colour on white or on the photo is enough.

## The five static recipes (HOME R6–R10)
Use these only to describe the words' job; the layout itself comes from the card.
| Recipe | Layout to describe in the prompt |
|---|---|
| R6 Problem stack | Clean background; a small "who" tag at the top ("Romford homeowners"); a big question or problem line; an answer line; an offer bar; a small proof line (review score, guarantee) |
| R7 Wanted poster | "WANTED" in big poster type; who and the problem; one offer line; a button shape; optional flat-lay of the trade's tools |
| R8 Offer headline | The offer as a big headline over a real finished job, darkened behind the text; a button shape |
| R9 Same house | One image split left/right (or top/bottom): before and after of the same house; a short headline; the free step as a pill |
| R10 Quiet question | A calm serif question on a plain or softly blurred photo background; a small offer line; the logo |

## The prompt (fill the brackets)
```
Create a [4:5, 1080×1350 | 9:16, 1080×1920] Facebook ad image.
[Use the attached photo of <the job> as the full background, slightly darkened behind the text. | Background: <scene described plainly: the house, the job, the light>.]
Layout: <the recipe's layout from the table, with the actual words>.
Headline, in large bold <font style> <colour hex>: "<headline>".
Second line, smaller: "<line>".
<Offer bar / pill / button>: "<offer or button words>" in <colour hex>.
<Small proof line, if any>: "<real review score or guarantee>".
Keep every word inside the middle 70% of the image <for 9:16: and away from the top 15% and bottom 35%>.
Photo-realistic, no extra text, no made-up logos, spell every word exactly as given.
```

**Worked example (a driveway company, R8, 4:5):**
```
Create a 4:5, 1080×1350 Facebook ad image.
Use the attached photo of a finished block-paved driveway as the full background, slightly darkened at the top.
Layout: offer headline at the top, button shape at the bottom right.
Headline, in large bold white sans-serif: "Free 3D design of your new driveway".
Second line, smaller: "Brentwood homeowners · see it before you spend a penny".
Button shape: "Get your free design" in orange #E8590C.
Keep every word inside the middle 70% of the image.
Photo-realistic, no extra text, no made-up logos, spell every word exactly as given.
```

## With Treg: Claude makes the image
Only in Claude Code, and only if Treg's tools are available (the treg plugin installed and signed in). In the Claude app, skip this section entirely and don't suggest installing Treg: hand over the prompts.
1. Find an image model in Treg's catalog that takes a reference photo and renders text well (search "generate an ad image from a photo"; Gemini Image and GPT Image are the usual picks). Read the price per image.
2. Before generating, say the cost once for the batch: "That's <n> images at about <price> each from your Treg balance. Go?" Generate only on a yes.
3. Send the same prompt as above, with the real job photo attached. Save each result to `my-ads/creative/round-<n>/` named by ad code, hook and size (`FQ12-S01-A-4x5.png`, `FQ12-S01-A-9x16.png`; omit `-A` when there is a single hook, per `reference/folders.md`).
4. Run the check below on each image; re-run with "fix only <the problem>" if needed (that's another small charge: say so).
Out of balance or no Treg: hand over the prompts instead.

## Check the result
Image tools still misspell and invent. Before using it: every word spelled right, no extra text, no fake logos or badges, the house looks like a house in their area, nothing promised that the business doesn't offer. Re-run with "fix only <the problem>" rather than starting again.

## Inspiration
Static layouts running for real local businesses: the free **Ad Format Library by Agency Club**, Statics sections ([formats.agencyclub.co](https://formats.agencyclub.co)). For video formats, the same library's Videos sections. Credit to Agency Club; write your own words.
