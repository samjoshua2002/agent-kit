---
name: admin-panel
description: Build or extend the admin dashboard for a PHP/MySQL site: login, sidebar, one page per function (list, edit, delete, reorder), WAF-safe chunked Base64 fields, drag-and-drop ordering, friendly rich-text editor, image fields, activity log, enquiry inbox. Use when adding a module, field, editor or admin page.
---
# Admin panel

| Task | Read |
|---|---|
| Add a list/table to manage | `module-pattern.md` |
| How text fields are sent | `waf-chunked-fields.md` |
| Long text with bold/italic/link | `rich-text-editor.md` |
| Messages, confirms, layout | `ux-rules.md` |

Files: `admin/<page>.php` thin pages; shared code in `includes/admin/` (`boot.php`, `helpers.php`, `layout.php`, `form.php`, `crud.php`, `modules.php`, `settings-page.php`). New modules are **configuration** in `modules.php`, not new code.
