---
title: Institute rules and worklog
trigger: always_on
description: Rules set by the institute that hosts the site, and the worklog that must be kept for every working session.
---
# Institute rules and worklog

- **Institute rules come first.** `INSTITUTE-RULES.md` (project root) lists the hosting, branding, content and security rules of the institute. Read it with `PROJECT.md`. If a rule there conflicts with a standard here, the institute rule wins; tell the user about the conflict. Load the `institute-rules` skill. Never guess a rule: if it is not written in that file, ask the user.
- **Keep the worklog.** After every working session, add entries to `WORKLOG.md` with the `update-worklog` workflow (`worklog` skill). Only record work that really happened, taken from the code changes and git history. Never invent work, dates or hours. The time column is filled by the owner unless they give it.
