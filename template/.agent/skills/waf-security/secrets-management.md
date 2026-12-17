# Secrets management

- Secrets (database password, API keys, mail passwords) live only in `.env`. `.env` is in `.gitignore` and blocked by `.htaccess`.
- `.env.example` documents every key with safe dummy values and is committed.
- `config/db.php` may hold **local development defaults only** (e.g. `root` with no password on XAMPP) and never a real password.
- Different `.env` per server; production sets `APP_ENV=production`, `APP_DEBUG=false`.
- Before every commit: `git status` and scan the diff for passwords, tokens, private keys. If a secret was committed, rotate it and clean history; deleting the file is not enough.
- The SQL dump may hold only a **temporary** admin password hash that must be changed at first sign-in.
- Generate keys with `random_bytes`; never hard-code salts.
