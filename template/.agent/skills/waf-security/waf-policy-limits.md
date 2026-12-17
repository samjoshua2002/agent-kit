# WAF policy limits (the institute's policy, "WAF Policy.pdf")

Supplied by the owner on 17-12-2026. **These are hard limits: a request that breaks one is blocked by the firewall before PHP runs**, so the user only sees a blocked page. If the institute changes the policy, edit this file and `INSTITUTE-RULES.md`.

| Limit | Value | What the code must do |
|---|---|---|
| Max request length / content length | **32768 bytes** | The whole POST (all fields, all chunks, token) must stay under 32 KB. Budget each form; refuse long text with a friendly message before submit |
| Max parameters | **100** per request | Chunked fields use one parameter per piece: count them. Keep forms small; split big forms into several pages |
| Max parameter value length | **1000** characters | Chunk size (200) is safe; never post one long value |
| Max parameter name length | 64 | Short field names, including `<name>_chunk_<n>` |
| Max request line / URL / query length | 4096 | No long GET data; search terms are base64url and capped |
| Max cookies / name / value | 100 / 64 / 4096 | Keep one small session cookie |
| Max headers / name / value | 50 / 80 / 3059 | Do not add large custom headers or cookies |
| Upload MIME types | **application/pdf, image/gif, image/jpeg** | PNG and WEBP are blocked. Accept only these three; convert images to JPEG in the browser before upload |
| Max upload file size | **1024** (read as KB, i.e. 1 MB; confirm the unit with the institute) | Compress in the browser to under 1 MB; show the limit in the form |
| Max upload files | **5** per request | One file field per form, or at most five |
| Admin area (e.g. WP-Admin) | **internal IP only** | Restrict `admin/` by IP in `.htaccess` (`Require ip ...`) with the institute's internal ranges; sign-in still required |
| phpMyAdmin | **restricted** | Not exposed publicly; reachable only from the internal network or not installed on the web server |

## Budget for chunked text (Base64)
Base64 makes text about 1.34 times bigger, and each 200-character piece is one parameter of about 220 bytes (`name_chunk_N=` plus data plus `&`).
- 100 parameters: about 90 pieces for text after the CSRF token and other fields, so about 18,000 Base64 characters, so about **13,000 characters of text for the whole form**.
- 32768 bytes: about 140 pieces, so the 100-parameter limit is the tighter one.
- Therefore: set a per-form text budget (about 10,000 characters in total), show a character counter in the admin, and make the server refuse more than about 90 pieces per field instead of 2000.
- Larger pieces (up to about 900 characters) cut the parameter count if a form needs more room; keep them under the 1000-character limit.
- Long documents are not typed into a field: attach a PDF (up to 1 MB) and link it.

## Checks before release
- Submit the longest realistic form; it must pass the firewall (or run the check in the browser: count the parameters and the body size).
- Upload a JPEG, a GIF and a PDF (pass), a PNG and a WEBP (must be refused by the page with a friendly message), and a 2 MB file (refused before submit).
- From outside the institute network, `/admin/` must be refused.
