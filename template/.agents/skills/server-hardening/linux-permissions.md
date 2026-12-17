# Linux permissions

- Files owned by the deploy user, group `www-data`: directories `755`, files `644`.
- Writable by the web server **only**: `storage/` (logs) and `assets/uploads/` (`775`, group `www-data`). Nothing else.
- `.env` mode `640`, owner deploy user, group `www-data`.
- Never `777`. Never run the site as root.
- No PHP execution inside `assets/uploads/`.
- `tools/` (CLI scripts) not world-executable; they also refuse to run outside the command line.
- Set once: `find . -type d -exec chmod 755 {} \; && find . -type f -exec chmod 644 {} \;` then the exceptions above.
- Keep `.git` out of the web folder on the server (deploy from an export), or ensure `.htaccess` returns 404 for hidden folders.
