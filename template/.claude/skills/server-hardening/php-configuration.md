# PHP configuration (production)

```
expose_php = Off
display_errors = Off
display_startup_errors = Off
log_errors = On
error_log = /var/www/html/storage/logs/php-error.log
allow_url_fopen = Off          ; if nothing needs it
allow_url_include = Off
file_uploads = On
upload_max_filesize = 5M
post_max_size = 8M
max_execution_time = 30
memory_limit = 128M
session.use_strict_mode = 1
session.use_only_cookies = 1
session.cookie_httponly = 1
session.cookie_samesite = Lax
session.cookie_secure = 1      ; when on HTTPS
disable_functions = exec,passthru,shell_exec,system,proc_open,popen,show_source
open_basedir = /var/www/html:/tmp
```

- Required extensions here: `pdo_mysql`, `mbstring`, `fileinfo`, `gd`, `zlib`. Minimum PHP **8.1**.
- On shared hosting where `php.ini` is not editable, use `.user.ini` or `ini_set` for what is allowed and tell the owner what could not be set.
- Check with `php -v`, `php -m`, and a temporary `phpinfo()` page that you delete immediately.
