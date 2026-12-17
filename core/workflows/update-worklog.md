---
description: Add today's real work to the worklog (WORKLOG.md and, if used, the owner's spreadsheet) in the S.no, Work, Details, Time, Date format.
---
# Update worklog

1. Load the `worklog` skill.
2. Collect what really happened: `git log --since=<start> --date=short --stat`, `git status`, and the work done in this session. For each page or feature, open the real page or file so the Details match what is on it.
3. Draft rows: S.no, Work (once per block), Details (one line per row), Time (blank unless given), Date (real date).
4. Show the draft and ask for the Time values. Do not invent them.
5. Append to `WORKLOG.md`. If `PROJECT.md` names a Google Sheet, use the Google Sheets connector: confirm the sheet, keep its column format, write the same rows, and rename it only if the owner asks. If the connector is not connected, tell the owner to turn it on in the agent's connector settings and continue with `WORKLOG.md`.
6. Report what was added and anything you could not confirm.
