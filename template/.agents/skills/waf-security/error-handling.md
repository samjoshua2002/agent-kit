# Error handling

- `error_reporting(E_ALL)`; `display_errors` **off** unless `APP_DEBUG` is true (local only); `log_errors` on, to `storage/logs/php-error.log`.
- Set an exception handler and a shutdown handler for fatal errors: clean the output buffer, send status 500, show the branded 500 page (details only in debug).
- Branded pages for 403, 404, 500 and offline, sharing one layout. Real status codes (the 404 page must return 404).
- Missing files and private folders answer 404, not 403, so structure is not revealed.
- User-facing messages are plain ("Something went wrong. Please try again."); details go to the log.
- Never catch and ignore: log it, then continue deliberately.
- Log folder is outside public reach (blocked by rewrite + `Require all denied`).
