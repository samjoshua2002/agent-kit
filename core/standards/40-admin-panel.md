---
title: Admin panel
trigger: model_decision
description: Rules for the admin dashboard: separate pages per function, drag-and-drop order, friendly editors, confirm deletes. Read when touching anything under admin/.
---
# Admin panel

Load the `admin-panel` skill. The rules:

- **Each function on its own page**: list, edit, delete, reorder. Never one file doing everything.
- **Sidebar** is solid, in the site's theme colour, with dropdown groups that mirror the public menu.
- **Display order is never a form field.** It is set only by drag and drop on the list page.
- **Deletes always ask for confirmation** in a popup. Leaving a changed form asks "Leave without saving?".
- **Long text** uses the what-you-see editor (bold, italic, link). Editors never type markup; links are auto-fixed.
- Every change is written to an activity log. Passwords can be changed by the user; accounts are created and reset from the command line.
- Messages are short, friendly and say what to do next.
