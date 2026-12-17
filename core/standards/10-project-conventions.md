---
title: Project conventions (PHP + MySQL)
trigger: model_decision
description: Folder layout, page pattern, database file rule and hosting rules for plain PHP/MySQL sites. Read when adding or changing pages, the database, or deployment.
---
# Project conventions (PHP + MySQL)

Load the `php-architecture` skill for the details. The rules that always apply:

- **Layout**: `index.php` (home), `pages/*.php` (inner pages), `includes/` (bootstrap, header, footer, helpers), `config/` (database + environment), `admin/` (panel), `assets/{css,js,images,uploads}`, `database/` (the one SQL file), `errors/`, `storage/logs/`, `tools/` (CLI only).
- **One page = one file** in `pages/`, which sets `$pageTitle`, `$pageCss`, then includes header, banner and footer. Page CSS lives in `assets/css/pages/<page>.css`, loaded only on that page.
- **Content comes from the database**, never hard-coded in the page, so the admin panel can edit it.
- **One database file**: `database/<db>.sql`, a full dump that creates the database and inserts every row. Regenerate it after every schema or data change. No per-page seed files.
- **Runs anywhere unchanged**: the base URL is detected (localhost subfolder, web root, or a live subfolder). Never hard-code `/ProjectName/` in a link; always go through the `url()` helper.
- **Environment** values (database, debug flag, live address) come from `.env`; code holds only safe local defaults.
- **Private folders** (`config`, `includes`, `database`, `storage`, `tools`) answer 404 over the web.
- Every public page has its own title, description and canonical address (see the SEO helper) and appears in the sitemap.
