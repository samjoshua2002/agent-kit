# File upload security

First apply the firewall limits in `waf-policy-limits.md`: types **application/pdf, image/gif, image/jpeg** only, **1 MB** per file (confirm the unit), **5 files** per request. Allowed types come from one constant (`UPLOAD_MIME`), so they follow the policy.

Checklist implemented by one function (`upload_image()` in the sample project):
1. Size cap that matches the policy, and PHP `upload_max_filesize` / `post_max_size` set to match.
2. **Browser side first**: the admin script converts any image to JPEG, scales it down and compresses it under the size limit, so editors can pick a PNG and it still passes the firewall. The firewall sees the converted file.
3. Server: `is_uploaded_file()` then the real MIME from `finfo` against the allow-list. Ignore the client's file name and type.
4. `getimagesize()` must succeed; reject tiny or huge pixel counts.
5. **Re-encode** with GD (drops hidden payloads and metadata) and scale to a maximum width.
6. New random file name `<folder>-<date>-<random hex>.<ext>`; the extension comes from the detected type.
7. Store only under `assets/uploads/<allow-listed folder>/`, mode 0644. That folder never executes PHP (`php_flag engine off` / `RemoveHandler`, deny `.php`).
8. Delete files only when the path starts with `assets/uploads/` and has no `..`.
9. PDFs: store as they are (no re-encode), check the `%PDF-` header, serve with a fixed `Content-Type`.
