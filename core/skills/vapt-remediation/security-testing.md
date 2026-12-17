# Security testing

Quick manual tests (run against local, then live):
- SQL: `'`, `" OR 1=1 --`, `1 UNION SELECT NULL` in every field and `?id=`.
- XSS: `<script>alert(1)</script>`, `"><img src=x onerror=alert(1)>`, `javascript:alert(1)` as a link.
- CSRF: replay a POST without the token; must be refused.
- Auth: wrong passwords until locked; session cookie flags; idle timeout; open an admin URL signed out (redirect to login).
- Access: `/.env`, `/.git/config`, `/database/x.sql`, `/includes/functions.php`, `/storage/logs/php-error.log`, `/assets/uploads/` listing: all must be 404/denied.
- Upload: a `.php` file renamed `.jpg`, an oversize image, a zero-byte file.
- Headers: `curl -I`; no `X-Powered-By`/version.
- Errors: break something locally with `APP_DEBUG=false` and confirm no detail leaks.
Tools: browser dev tools, `curl`, OWASP ZAP baseline scan, `nikto`, Mozilla Observatory, SSL Labs.
