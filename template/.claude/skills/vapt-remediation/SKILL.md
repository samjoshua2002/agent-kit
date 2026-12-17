---
name: vapt-remediation
description: Handle a VAPT (vulnerability assessment and penetration test) report for a PHP/MySQL site: triage each finding, decide real versus false positive, fix it with the project's standards, retest, and write the remediation report. Use when given a scan or pentest report, a list of vulnerabilities, or asked to prepare a site for audit.
---
# VAPT remediation

Flow: `vulnerability-assessment.md` → `false-positive-analysis.md` → `remediation-workflow.md` → `security-testing.md` → `remediation-report.md`.

Rules
- One finding at a time, each with a **proof** (request, URL, parameter) before and after.
- Fix the cause in the shared helper, not each page, so the whole class of bug disappears.
- Never mark something "fixed" without re-running the test that found it.
- Keep a table: ID, title, severity, status (open / fixed / false positive / accepted risk), evidence, fix, retest date.
- Use `waf-security` and `server-hardening` for the actual fixes.
