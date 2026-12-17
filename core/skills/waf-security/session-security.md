# Session security

```php
ini_set('session.use_strict_mode', '1');
ini_set('session.use_only_cookies', '1');
session_name('APPSESS');
session_set_cookie_params(['lifetime'=>0, 'path'=>BASE_URL, 'secure'=>$https, 'httponly'=>true, 'samesite'=>'Lax']);
session_start();
```

- Start sessions only where needed (forms, admin).
- `session_regenerate_id(true)` right after sign-in and after a password change.
- Admin: idle timeout (e.g. 30 min), bind to a hash of the user agent, drop the session on mismatch, send `Cache-Control: no-store`.
- Sign-out destroys the session data and the cookie.
- Never put the session id in a URL. Never store secrets or whole user rows in the session; store the user id.
- `$https` must also honour `X-Forwarded-Proto` behind a proxy.
