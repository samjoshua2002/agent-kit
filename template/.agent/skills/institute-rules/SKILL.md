---
name: institute-rules
description: Apply the host institute's web rules (hosting address and folder, branding, logo use, content, accessibility, security, data and approval rules) to a website project. Use when starting a project, choosing a hosting path, using logos or names, publishing people's data, or before going live at an institute address such as home.iitm.ac.in.
---
# Institute rules

The authoritative text is the **institute's own policy**, kept in `INSTITUTE-RULES.md` at the project root. This skill says how to use it.

1. Open `INSTITUTE-RULES.md`. If it still contains `<fill in>` markers, stop and ask the user for the institute's policy document or the rules they were given. **Do not invent institute rules and do not fetch them from the web without the user's approval.**
2. Check every task against it: hosting address and folder, server capabilities (PHP version, database, `.htaccess`), logo and name usage, required footer or disclaimer text, content approval, personal data of staff and students, accessibility, security requirements, maintenance contacts.
3. Where a rule changes the build, record it in `PROJECT.md` (for example the live address) and in the code that depends on it (`LIVE_SITE_URL`, footer text).
4. Before going live run `deploy-check` and then tick each line of `INSTITUTE-RULES.md` as met, not met, or not applicable, with a note.
5. If a rule conflicts with a development standard, follow the institute rule and tell the user what changed and why.

Known from the reference project (facts, not policy): the site was to be published at `https://home.iitm.ac.in/sfali/`; that server served an old static page, and PHP/MySQL support there was not confirmed. Always confirm server capabilities with the institute before promising a PHP build.
