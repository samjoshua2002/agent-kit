# Apache hardening

- `ServerTokens Prod`, `ServerSignature Off`, `TraceEnable Off`.
- `Options -Indexes -MultiViews` (no directory listings).
- Enable only needed modules: `rewrite`, `headers`, `expires`, `deflate`, `mime`, `alias`. Disable `autoindex`, `status`, `info`, `userdir` if unused.
- `AllowOverride All` only for the site folder so `.htaccess` works; `AllowOverride None` elsewhere.
- Limit request size: `LimitRequestBody` to the upload limit plus margin; `Timeout 60`; `KeepAlive On`.
- Run Apache as its own unprivileged user (`www-data`).
- Optional: `mod_security` with the OWASP Core Rule Set in blocking mode; the app's Base64 admin fields exist so legitimate admin posts do not trigger it.
- Access/error logs rotated; error log not public.
- Redirect HTTP to HTTPS once the certificate works.
