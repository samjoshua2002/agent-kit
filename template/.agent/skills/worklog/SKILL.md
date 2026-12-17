---
name: worklog
description: Keep the daily worklog for the project in the owner's format (S.no, Work, Details, Time, Date), using only work that really happened. Use at the end of a session, when asked for the worklog, the day's work, a status report, or when updating the worklog spreadsheet.
---
# Worklog

Format (the owner's own sheet): columns **S.no | Work | Details | Time | Date**.
- **Work**: the page or feature name, once per block (for example "Home page", "Contact us page").
- **Details**: one short line per thing actually built or changed, in plain words, one per row. Describe what is now on the page or in the system. Do not mention corrections, mistakes or rework.
- **Time**: hours spent, like `4 hrs`. **Leave blank unless the owner gives it.** Never estimate or fill a range to make a day look complete.
- **Date**: `DD-MM-YYYY`. Use the real date the work was done, taken from `git log --date=short` or the file history. If unsure, ask.

Honesty rules
1. Source of truth: `git log`, the diff and what was verified in this session. Not memory, not what "should" have been done.
2. Do not add work that was not done today, other people's work, or setup that did not happen, even if the owner's manager expects it. Offer to record the real dates instead.
3. Do not write "Day 1" style labels or invented progress notes.
4. Keep entries relevant to the page: read the page's actual content before describing it.

Where it is kept: `WORKLOG.md` in the project root (a Markdown table in that format). If the owner uses a Google Sheet, update that sheet with the same rows and keep their column format and borders; confirm the sheet before writing.

Use the `update-worklog` workflow to build the entries.
