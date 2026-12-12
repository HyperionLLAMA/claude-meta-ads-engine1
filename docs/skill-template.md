# Skill template (every skill uses this)

```
---
name: <kebab-name>
description: <one job, plain words>. Use when the user says "<phrase>", "<phrase>", or <situation>.
---

# <Name as a plain question, e.g. "Kill, keep or wait?">
Step <letter> of the engine (Part <n>). Say "Step <letter>.<sub-step>: <name>" as each step runs.

## When it runs
Phrases, situations, and which skill usually comes before and after.

## Inputs
Read `my-ads/my-ads-profile.md` first.
- **No profile?** Don't send the user away. Ask only the questions this skill needs (list them here, 3–4 at most), save the answers to a new `my-ads/my-ads-profile.md` from `reference/profile-template.md`, mention once that saying "get started with my ads" fills in the rest, and carry on.
- Required: … Optional: …
- Missing and can't be asked (e.g. no data yet) → status `needs_data`.

## Steps
A. …
B. …

## Decision rules
Each rule names its number from `reference/rules-of-thumb.md` (copied from `shared/`) ("starting point, adjust to your account").

## Output
Fixed format: one-line verdict, the table, the next skill to run.
Statuses: `pass` · `fix` · `needs_data` · `hypothesis`.

## Guardrails
- Files go in `my-ads/` in the folders listed in `reference/folders.md` (copied from `shared/`).
- The account rule (CLAUDE.md): read freely. Only M `launch-build` creates (drafts, after the user's yes); only N `ready-to-launch` publishes (after its checks, when the user asks in so many words). Only P `kill-or-keep` switches ads off and only S `scale-check` raises the scaling budget (on the user's word or standing permission). Never delete.
- Tool notes (silent): read `my-ads/my-tool-notes.md` before any tool call and apply `always` fixes; on a failure, fix it if possible and write the row without asking (`reference/tool-notes-template.md`).
- If the skill changes anything in the account: end with a run report (what each tool call did, skipped or failed, and why).
- No invented results, reviews or urgency; Meta policy.
- Say when a number is a starting point, not a fact about their account.
```
