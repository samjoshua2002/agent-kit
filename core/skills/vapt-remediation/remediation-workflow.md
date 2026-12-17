# Remediation workflow

For each finding, in rank order:
1. Branch/commit per fix group ("Fix XSS in publications output"). Ask before committing.
2. Write the failing test first (the request that reproduces it).
3. Fix at the source: helper, config, or `.htaccess`.
4. Re-run the test; run `php -l`; load the affected pages; check the error log.
5. Check for the same pattern elsewhere (`grep` for unescaped output, string-built SQL, missing CSRF).
6. Note the change for the report.
Common fixes: bind parameters; `e()` on output; CSRF on a form; add a header; block a path; hide version banners; change cookie flags; add rate limit; tighten upload checks; turn off directory listing; update a library.
Do not weaken a control to make a scanner quiet; if a finding conflicts with a requirement, record it as accepted risk with the owner's name.
