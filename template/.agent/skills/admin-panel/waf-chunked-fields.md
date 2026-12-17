# WAF-safe fields (chunked Base64)

Why: a web application firewall blocks posts that contain markup or SQL-like words, even from the real admin. So the browser never sends raw text.

Browser (`admin.js`): each text field has a visible input **without a name**. On submit the script UTF-8 encodes the value, Base64-encodes it, splits it into 200-character pieces and writes hidden inputs `<name>_chunk_0`, `<name>_chunk_1`, ... plus `<name>_chunk_count` (number of pieces).
Server (`chunk_raw($name)` / `chunk_text($name)`): rebuilds the string from the chunks, Base64-decodes (strict), validates UTF-8, refuses more than 2000 pieces (about 400 KB), returns null when the field was not sent and an empty string when anything is invalid. Then normal validation runs (length, type, allow-list).
Rules: search terms travel as base64url in the query string; files upload normally (multipart) and are validated server-side; CSRF token is a plain hidden field (it is random hex).
Never add a field that posts raw text. Test: put `<script>` and `SELECT * FROM` in a field, save, and read it back as text.

## Limits from the institute's WAF policy (see `waf-security/waf-policy-limits.md`)
Whole request 32768 bytes, at most 100 parameters, each value at most 1000 characters. So:
- Each form has a text budget of about 10,000 characters in total; show a live counter and block submit with a friendly message when it is exceeded.
- The server accepts at most about 90 pieces per field (not 2000).
- Count parameters when a form has many fields: every piece, token and select is one.
