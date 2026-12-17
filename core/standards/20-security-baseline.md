---
title: Security baseline
trigger: always_on
description: Non-negotiable security rules for every line of PHP, SQL, JavaScript and server config.
---
# Security baseline (always on)

The full rules are in the `waf-security`, `server-hardening` and `vapt-remediation` skills. Never break these:

1. **SQL**: only prepared statements with bound parameters (PDO, real prepares). Never concatenate input into SQL. Column or table names that vary come from a fixed allow-list.
2. **Output**: escape every dynamic value at the point of output with the `e()` helper (`htmlspecialchars`, ENT_QUOTES, UTF-8). Rich text goes through the one formatter that escapes first and then allows only a few safe marks.
3. **Forms**: every POST has a CSRF token checked with `hash_equals`; state-changing actions are POST only; public forms also have a honeypot field and a per-IP rate limit.
4. **Admin text fields** are sent as chunked Base64 so a web application firewall never sees raw markup (see the `admin-panel` skill).
5. **Uploads**: check size, real MIME type (`finfo`), image dimensions; re-encode with GD; random file name; store under the uploads folder only; never execute that folder.
6. **Sessions**: secure, HttpOnly, SameSite cookies; strict mode; regenerate the id at sign-in; idle timeout; user-agent binding for the admin.
7. **Passwords**: `password_hash` / `password_verify` only; temporary passwords force a change at first sign-in; sign-in is rate limited and locked after repeated failures.
8. **Errors**: never show a stack trace or database message to a visitor; log to `storage/logs`; show the branded error page.
9. **Headers**: CSP, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy, HSTS over HTTPS.
10. **Secrets** live in `.env` (blocked from the web, ignored by git).
11. **Links from editors** are validated: only `http`, `https`, `mailto`, `tel` or a site-relative path; never `javascript:` or a protocol-relative `//`.
12. **Firewall limits** (the institute's WAF policy, `waf-security/waf-policy-limits.md`): one request at most 32768 bytes and 100 parameters; each value at most 1000 characters; uploads only PDF, GIF or JPEG, at most 1 MB and 5 files; the admin area and phpMyAdmin only from the internal network. Design every form and upload to fit, and tell the user when a feature cannot fit.
