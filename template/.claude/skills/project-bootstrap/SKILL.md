---
name: project-bootstrap
description: Start a new website project from this development kit, and learn the owner's way of working. Use when the user drops the kit into an empty or new project, says "new project", "set up like the lab site", "bootstrap", or asks you to follow the same standards on a different site.
---
# Project bootstrap

Goal: reproduce, for a new site, the way the reference lab site was built, without copying its content.

1. Read `PROJECT.md`, `INSTITUTE-RULES.md`, `WORKLOG.md`. If any is still the template, run the question list in the `bootstrap-project` workflow (design source Figma or PNG, pages, hosting, institute rules, database, admin, theme) and write the answers in. Ask only what you cannot find.
2. Read `reference-lab-site.md`: what was built, in which order, and the decisions the owner made.
3. Create the structure from `php-architecture/secure-project-structure.md`: folders, `.htaccess`, `.env.example`, `config/db.php`, `includes/`, error pages, SQL file.
4. Build the public pages one by one with `figma-to-php`; keep each page database-driven.
5. Build the admin with `admin-panel`, module by module.
6. Apply `waf-security` and `server-hardening`; run the `deploy-check` workflow.
7. Write the README, then summarise what is done and what is open.

To update the kit itself from a finished project, use the `learn-from-project` workflow.
