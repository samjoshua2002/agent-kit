# Security headers

Set in `.htaccess` (`mod_headers`) so they cover static files too:

```
Header always set X-Content-Type-Options "nosniff"
Header always set X-Frame-Options "SAMEORIGIN"
Header always set Referrer-Policy "strict-origin-when-cross-origin"
Header always set Permissions-Policy "camera=(), microphone=(), geolocation=(), payment=(), usb=()"
Header always set Cross-Origin-Opener-Policy "same-origin"
Header always set Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; frame-src 'self' https://www.google.com; form-action 'self'; frame-ancestors 'self'; base-uri 'self'; object-src 'none'"
Header always set Strict-Transport-Security "max-age=31536000; includeSubDomains" "expr=%{HTTPS} == 'on'"
Header always unset X-Powered-By
```

- Add only the external hosts the site really loads, then test in the browser console for CSP violations.
- Remove `'unsafe-inline'` from `script-src` when the project has no inline scripts (use nonces).
- Admin area adds `X-Robots-Tag: noindex, nofollow` and `Cache-Control: no-store`.
- `ServerSignature Off`, `Options -Indexes`, `expose_php=Off`.
- Verify with `curl -I https://site/` and an online header scanner.
