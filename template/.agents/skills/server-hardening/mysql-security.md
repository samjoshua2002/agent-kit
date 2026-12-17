# MySQL security

- Bind to localhost (`bind-address=127.0.0.1`) unless remote access is needed; firewall port 3306.
- Run `mysql_secure_installation`: root password, remove anonymous users, remove the test database, no remote root.
- One database user per site: `GRANT SELECT, INSERT, UPDATE, DELETE ON site_db.* TO 'site'@'localhost' IDENTIFIED BY '<long random>';` No `FILE`, `GRANT OPTION`, `DROP`, `ALTER`. Use a separate, temporary schema-change account for imports.
- Character set `utf8mb4`, collation `utf8mb4_unicode_ci`; `sql_mode` strict.
- Import the project SQL file once; remove it from the web folder or keep it blocked (`database/` answers 404 and `.sql` is denied).
- Back up nightly with `mysqldump --single-transaction`, store off the server, test a restore.
- Passwords in `.env` only (see `waf-security/secrets-management.md`).
