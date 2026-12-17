---
name: php-architecture
description: Standard structure for plain PHP + MySQL websites with an admin panel: folder layout, page pattern, database design, reusable components and environment configuration that runs unchanged on localhost, /var/www/html and a live subfolder. Use when starting a project, adding a page or table, or deciding where code belongs.
---
# PHP architecture

| Task | Read |
|---|---|
| Where does this file go | `secure-project-structure.md` |
| New table or data change | `database-architecture.md` |
| Header, footer, banner, helpers, cards | `reusable-components.md` |
| `.env`, base URL, live address | `environment-configuration.md` |

Principles: plain PHP (8.1+), PDO, no framework needed; small helpers; content from the database; each page one file; the same code runs everywhere; security from `waf-security` built in from the first file.
