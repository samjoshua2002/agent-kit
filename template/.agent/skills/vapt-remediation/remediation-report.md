# Remediation report

Structure (one document, plain language, for the owner and the auditor):
1. **Summary**: scope, dates, totals by severity and status.
2. **Table**: ID | Title | Severity | Status | Where | Fix | Retest evidence.
3. **Details per finding**: description, how it was reproduced, the change made (file, helper), how it was retested, screenshot or `curl` output.
4. **False positives**: claim + evidence (see `false-positive-analysis.md`).
5. **Accepted risks**: reason, owner, review date.
6. **Follow-ups**: things outside the code (server patching, certificate renewals, password rotation).
7. **Sign-off**: who tested, date, commit/version tested.
Keep claims verifiable; link each "fixed" row to a retest result.
