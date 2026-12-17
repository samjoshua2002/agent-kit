---
description: Study a finished project and update this kit's core with new patterns, decisions and fixes, so the next project benefits.
---
# Learn from a project

Run inside a finished project (or point at its folder).
1. Read its structure, README, `.htaccess`, `config`, `includes`, `admin/includes`, the SQL file and recent `git log`.
2. List what is **new or better** compared with the kit's core (a helper, a rule the owner stated, a bug and its cause, a layout pattern).
3. For each item decide the right home: a standard, a skill file, a workflow, or `reference-lab-site.md`. Keep project-specific content (names, text, images) out.
4. Propose the edits as a short list and wait for approval. Edit only the `core/` folder of the kit (ask the user for the kit folder path; it is not inside the project).
5. In the kit folder run `php tools/sync.php` then `php tests/validate.php` so every platform gets the same update.
