---
name: waf-security
description: Application-level security for PHP/MySQL code that must pass a web application firewall (WAF) and a VAPT. Use when writing or reviewing forms, SQL queries, output, uploads, sessions, login, permissions, headers, error handling or secrets. Covers input validation, output encoding, SQL injection, XSS, CSRF, file uploads, sessions, authentication, authorization, security headers, error handling, rate limiting and secrets.
---
# WAF security

Write code so that it is safe **and** never trips a firewall rule. Pick the file for the task, read it, apply it.

| Task | Read |
|---|---|
| Reading any request value | `input-validation.md` |
| Printing any value | `output-encoding.md` |
| Any database query | `sql-injection-prevention.md` |
| Firewall limits: sizes, counts, upload types, admin IP | `waf-policy-limits.md` |
| Rich text, links, scripts in pages | `xss-prevention.md` |
| Any form or state-changing request | `csrf-protection.md` |
| File or image upload | `file-upload-security.md` |
| Login state, cookies | `session-security.md` |
| Sign-in, passwords, resets | `authentication-security.md` |
| Who may do what | `authorization-security.md` |
| Response headers, CSP | `security-headers.md` |
| Exceptions, logs, messages | `error-handling.md` |
| Forms open to the public, sign-in | `rate-limiting.md` |
| Keys, passwords, `.env` | `secrets-management.md` |

**Checklist before finishing any change**
- [ ] every form inside the WAF limits (`waf-policy-limits.md`)
- [ ] every query prepared and bound
- [ ] every output escaped
- [ ] every POST has CSRF and a method check
- [ ] every input validated on the server (length, type, allow-list)
- [ ] nothing secret in the code or git
- [ ] errors logged, not shown

Reference implementation in the sample project: `includes/functions.php`, `includes/admin/helpers.php`, `config/db.php`, `includes/bootstrap.php`, `.htaccess`.
