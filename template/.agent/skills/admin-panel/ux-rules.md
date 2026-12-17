# Admin UX rules

- Solid sidebar in the site's theme colour; groups mirror the public menu and open/close with the state remembered.
- Each list: search, columns, drag handle, edit, delete, "View on site" link, empty state with a button.
- **Delete confirm popup** every time, naming the item. Leaving an edited form: our own "Leave without saving?" popup (the browser's native dialog only on reload/close).
- Flash messages: green success, red error, plain words and the next step ("Saved. It now shows on the About page.").
- Login: username, password with show/hide, lock message with minutes, no "forgot password" text unless a reset flow exists. First sign-in with a temporary password forces a new one.
- Dashboard: counts, unread enquiries, recent activity.
- Enquiry inbox: unread badge, mark read/unread, CSV export (formula-safe), delete with confirm.
- Account page: change password with rules shown.
- Layout works on phone (sidebar becomes a drawer).
