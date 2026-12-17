# XSS prevention

- Escape on output (`output-encoding.md`). This is the main defence.
- **Links entered by editors** are checked by one function: allowed schemes `http`, `https`, `mailto`, `tel`, or a site-relative path; refuse `javascript:`, `data:`, `vbscript:`, and protocol-relative `//host`. Add `rel="noopener"` on `target="_blank"`.
- No inline event handlers (`onclick=`) and no user data inside `<script>`. Use `addEventListener` and `data-` attributes.
- Content-Security-Policy as the second layer (see `security-headers.md`): `default-src 'self'`, `object-src 'none'`, `base-uri 'self'`, `frame-ancestors 'self'`, list only the external hosts you really use (fonts, maps).
- Never build HTML in JavaScript from user text with `innerHTML`; use `textContent`, or the same escape-first formatter.
- When pasting from other sites into an editor, take plain text only.
- Test: put `<script>alert(1)</script>` and `"><img src=x onerror=alert(1)>` into every field and confirm they show as text.
