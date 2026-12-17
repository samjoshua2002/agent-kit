---
description: Review the current changes or the whole project against the security skills and report findings.
---
# Security review

1. Load `waf-security`, `server-hardening` and `vapt-remediation`.
2. Search the code for: string-built SQL; output without `e()`; forms without CSRF; direct use of `$_GET/$_POST` without validation; uploads without the checks; `display_errors`; secrets in files; `javascript:` handling; admin pages without the boot file.
3. Run the quick tests from `vapt-remediation/security-testing.md` locally.
4. List findings: ID, severity, file:line, proof, fix. Fix only what the user approves, at the shared helper where possible.
5. Re-test and write the short remediation report.
