# Input validation

- Treat `$_GET`, `$_POST`, `$_COOKIE`, `$_FILES`, `$_SERVER[...]` (host, user agent, forwarded headers) as hostile.
- Validate on the **server** even when the browser also checks. Check type, length, format, then range.
- Prefer **allow-lists** (`in_array($v, ['a','b'], true)`, fixed regexes such as `/^[A-Za-z0-9._-]{3,60}$/`) over block-lists.
- Cast numbers: `(int)$_GET['id']`, then confirm the row exists.
- Emails: `filter_var($v, FILTER_VALIDATE_EMAIL)`; phones: digits, spaces, `+ - ( )` only, length-capped.
- Trim, then reject over-long values rather than silently cutting them (except display text you control).
- Reject unexpected extra fields; read only the fields you declared.
- Never use input to build a file path, an include, a redirect target, a class name or a column name. Map it through an allow-list.
- Redirects: only to paths you build yourself.
- Keep the original value for re-filling the form, escaped on output.
