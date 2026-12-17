# .htaccess rules

Order used in the sample project:
1. Basics: `Options -Indexes -MultiViews`, `ServerSignature Off`, `DirectoryIndex`, `AddDefaultCharset UTF-8`.
2. `ErrorDocument 403/500` pointing to branded pages. These need full URL paths, so use `<If>` / `<ElseIf>` on `%{REQUEST_URI}` to choose the folder (localhost subfolder, live subfolder, web root).
3. `FilesMatch` denying `.sql .md .log .ini .env .bak .sh .lock .dist .example`, `composer.*`, `package*.json`, and dotfiles.
4. Rewrite rules: generated `sitemap.xml`/`robots.txt`; hidden files and private folders (`config|includes|database|storage|tools`) and `_partial.php` files → 404 page; folders without index → 404; anything missing → 404 page.
5. HTTPS redirect (commented until the certificate exists).
6. Security headers (see `waf-security/security-headers.md`).
7. Caching: CSS/JS with `?v=<filemtime>` can be `immutable` for a year; images 30 days; the service worker never cached.
8. `mod_deflate` for text types.
9. Correct MIME types, including `.webmanifest` and `.woff2`.

Wrap every block in `<IfModule>` so a missing module does not cause a 500. Test with `apachectl configtest` and by visiting `/.env`, `/database/x.sql`, `/includes/`, `/nope`.

## Admin only from the internal network
When the institute's WAF policy says the admin area is internal-IP only, add to `admin/.htaccess`:
```
<RequireAny>
    Require ip 10.0.0.0/8 172.16.0.0/12 192.168.0.0/16 127.0.0.1 ::1
</RequireAny>
```
Use the institute's real ranges (ask for them). Sign-in is still required. Behind a proxy, make sure Apache sees the real client address (`mod_remoteip`). Do the same for any database admin tool.
