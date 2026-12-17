---
description: Add an admin module (list, edit, delete, reorder) for a database table, following the WAF-safe pattern.
---
# New admin module

1. Load `admin-panel`; confirm the table, the fields and where it shows on the site.
2. Add the module entry to `includes/admin/modules.php`; mark long text fields `'format' => true`; images as `image` fields.
3. Create the four pages: list, `-edit`, `-delete`, `-reorder`. Order is not a form field.
4. Add the sidebar item in the right group.
5. Test: create, edit, search, drag to reorder and reload, delete with the confirm popup, unsaved-changes popup, invalid input messages, phone width.
6. Check the activity log recorded each action and the public page shows the change.
7. Regenerate the single SQL file if sample rows changed.
