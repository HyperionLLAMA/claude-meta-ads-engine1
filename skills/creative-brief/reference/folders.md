# Where the engine keeps things

One folder for the business, `my-ads/`, made by `get-started`. Every skill saves into it, so nothing lives only in a chat. (In a plain chat with no files, Claude shows the file instead and the user keeps it.)
Every path in every skill lives inside `my-ads/` (e.g. `my-ads/my-ads-profile.md`, `my-ads/my-tool-notes.md`, `my-ads/reports/ads-tracker.md`).

```
my-ads/
  my-ads-profile.md     who you are, targets, offer, brand, lead path, permissions
  my-tool-notes.md      tool problems Claude has fixed (Claude keeps this)
  brand/                logo files, fonts
  photos/               real job photos and footage, one folder per job (before, during, after)
  research/             market-research-<yyyy-mm>.md
  scripts/              idea-sheet-round-<n>.md, scripts-round-<n>.md, ad checks
  templates/            one folder per format: card.md (what it is, slots, what it needs, the reference ad and who ran it), plus a locked template file if you have one
  creative/             briefs-round-<n>.md, round-<n>/ (finished ads named by ad code), made-round-<n>.md
  campaigns/            test-plan-<yyyy-mm>.md, build-sheet-<campaign>.md, retargeting-plan.md
  reports/              ads-tracker.md, ads-dashboard.html, readouts/<yyyy-mm-dd>.md
```

## Ad codes
- **Campaign tag:** 2–4 capital letters for the offer + 2-digit month (`FQ12` for "Free quote, December"; a second campaign for the same offer that month adds a letter: `FQ12B`).
- **Ad code:** `<tag>-<V|S|C><two digits>` (`V` video, `S` single image, `C` carousel), e.g. `FQ12-V01`, `FQ12-S02`, `FQ12-C03`.
- **Hooks, sizes and iterations:** hook variants add a capital letter (`FQ12-V01-A`, `FQ12-S01-A`; omit if only one hook); finished files append size (`FQ12-S01-A-4x5.png`, `FQ12-V01-A-9x16.mp4`); next-round iterations append a lowercase letter (`FQ12-V01b`, `FQ12-V01c`). Winners keep their code when moved to a scaling campaign.
