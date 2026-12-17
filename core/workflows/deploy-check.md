---
description: Pre-deployment checks for a PHP/MySQL site: syntax, private files, headers, errors, sitemap, database file.
---
# Deploy check

1. `php -l` on every `.php` file; zero errors.
2. `.env` is not tracked (`git ls-files .env` is empty); `git status` clean or understood; no secrets in the diff.
3. The SQL file imports into a scratch database (counts match expectations); the admin row has a temporary password; log tables are empty.
4. Over the web (local or staging): `/.env`, `/.git/config`, `/database/*.sql`, `/includes/`, `/storage/logs/` return 404 or denied; `/nope` shows the 404 page with status 404.
5. `curl -I`: security headers present; no `X-Powered-By`.
6. `APP_DEBUG=false` hides details on a forced error.
7. `sitemap.xml` is valid and lists every public page with the live address; each page has title, description, canonical.
8. WAF limits: longest form under 32 KB and 100 parameters; uploads only PDF/GIF/JPEG under 1 MB; `/admin/` refused from outside the internal network.
9. No horizontal scroll from 320 to 1920px; no console errors.
10. Report pass/fail per item. Fix or flag; never hide a failure.
