# Tool notes

Claude keeps this file at `my-ads/my-tool-notes.md` by itself. You never need to touch it.

Every time a tool call fails (the Meta Ads connector, an upload, a file), Claude writes down what went wrong and what worked instead. Every skill reads this before it calls a tool, so the same problem doesn't happen twice on your account.

| Date | Skill | Tool / action | What went wrong (the error, word for word) | What worked instead | Times seen | Rule |
|---|---|---|---|---|---|---|

## How Claude uses it (silently)
1. **Before calling a tool:** read the rows for that tool. Any row marked `always` is applied before the call, not after it fails.
2. **When a call fails:** try the known fix if there is one. If not, work out a fix (read the error, check the inputs, try once more differently), then write a row: date, skill, tool, the error word for word, what worked. No fix found: write the row with "not fixed" and tell the user plainly what didn't happen.
3. **Seen again:** add 1 to "Times seen" instead of a new row. At 2, set Rule to `always`: from then on the fix is done up front.
4. **Don't ask the user** before writing a row, and don't make a fuss about it. The run report gives it one line: "1 tool problem fixed and noted for next time."
