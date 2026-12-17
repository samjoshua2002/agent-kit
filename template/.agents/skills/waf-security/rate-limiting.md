# Rate limiting

- **Public forms** (contact): honeypot field hidden with CSS; minimum fill time optional; max N submissions per IP per hour counted in the table that stores them (sample: 5/hour).
- **Sign-in**: failed attempts table, lock per IP and per username for 15 minutes; clear on success.
- Use `client_ip()` that trusts `X-Forwarded-For` only when a known proxy is in front.
- Return the same friendly message whether blocked or not found; say how long to wait.
- Purge old rows (30 days) during normal traffic.
- Heavy endpoints (export, search) need login and a sensible page size.
- Server-level: Apache `mod_evasive` / `mod_security` or a CDN rule is a bonus, not a replacement.
