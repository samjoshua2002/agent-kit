# False-positive analysis

A finding is a false positive only with evidence:
- The scanner inferred from a banner or generic response; the real response shows the control working (e.g. the 404 page returned for a "found" backup file).
- The reflected value is escaped in the actual HTML source (show the encoded output).
- The "missing" header is present on the final response (check after redirects).
- The path is blocked (403/404) from outside; the scanner followed a redirect to a login page.
- The software version string is faked or the vulnerability needs a feature that is disabled.
Write for each: the claim, what you tested, the observed response, why it is safe. Keep screenshots or `curl -i` output. When unsure, treat as real and fix.
