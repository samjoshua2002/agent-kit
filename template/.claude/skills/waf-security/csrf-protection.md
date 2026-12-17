# CSRF protection

```php
function csrf_token(): string { return $_SESSION['csrf'] ??= bin2hex(random_bytes(32)); }
function csrf_ok(): bool { return isset($_POST['csrf'], $_SESSION['csrf']) && is_string($_POST['csrf']) && hash_equals($_SESSION['csrf'], $_POST['csrf']); }
```

- Put `<input type="hidden" name="csrf" value="<?= e(csrf_token()) ?>">` in **every** form that changes something.
- Check method first (`$_SERVER['REQUEST_METHOD'] === 'POST'`), then `csrf_ok()`; on failure show a friendly "Your session expired, please try again" and re-show the form.
- Deletes, reorders and status changes are POST only, never links (GET).
- Rotate the token after a successful public form submit.
- Cookies use `SameSite=Lax` (see `session-security.md`) as a second layer.
- JSON/fetch requests send the token in the body or a header and are checked the same way.
