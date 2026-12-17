# Directory protection

Private (answer 404 over the web): `config/ includes/ database/ storage/ tools/ errors/_layout.php`, `.git/`, `.env`, `*.sql`, `*.log`, `*.md`, `composer.*`, `package*.json`, files starting with `_`.

Layers (use all three):
1. Root `.htaccess` rewrite rules and `FilesMatch` deny.
2. A small `.htaccess` inside each private folder: `Require all denied` (Apache 2.4).
3. Keep truly sensitive files **outside** the web root when the host allows it.

Also:
- Each folder without an index page returns 404, not a listing.
- `assets/uploads/` allows images only and never executes scripts.
- `admin/` has its own `.htaccess` (noindex, no framing, no cache) and a login.
- Verify after each deploy with the URLs listed in `htaccess-rules.md`.
