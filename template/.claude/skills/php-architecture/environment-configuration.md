# Environment configuration

- `.env` (never committed) read by a tiny loader in `config/db.php`; `.env.example` lists keys: `APP_ENV`, `APP_DEBUG`, `APP_BASE_URL`, `APP_SITE_URL`, `DB_HOST`, `DB_NAME`, `DB_USER`, `DB_PASS`.
- `BASE_URL` is **detected**: override (`APP_BASE_URL`) → live host → script path relative to the project → document root → `/`. So one code base runs at `http://localhost/Name/`, `/var/www/html` and a live subfolder.
- `LIVE_SITE_URL` constant holds the public address; SEO helper builds canonical and sitemap URLs from it (`APP_SITE_URL` can override).
- Local defaults only in code (`root`, empty password on XAMPP); real values only in `.env`.
- Always build links with `url('path')`; never write `/ProjectName/...`.
- Hosting steps and the verification list go in the README.
