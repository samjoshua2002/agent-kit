# Authorization security

- Every admin page loads one boot file that checks the signed-in user **before any output**; public pages that need no login set an explicit `$adminPublic = true` flag, so forgetting it fails closed.
- Check on the server for every request (list, edit, delete, reorder, export), not only by hiding buttons.
- Look up records by id **and** ownership/scope when roles exist; a valid id is not permission.
- Roles: start with one role; add `role` column and a `can($action)` helper only when needed.
- Direct-object access: `?id=` values are cast to int and the row must exist, else 404.
- Admin folder has its own `.htaccess`: `X-Robots-Tag: noindex`, no framing, no caching.
- Export and download scripts are admin-only and POST or token protected.
