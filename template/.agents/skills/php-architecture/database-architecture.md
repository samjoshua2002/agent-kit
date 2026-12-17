# Database architecture

- Engine InnoDB, charset `utf8mb4`.
- Every table: `id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY`; lists also `sort_order INT`, `is_active TINYINT(1)`, `created_at`, `updated_at`.
- A `settings` table (`key`, `value`) for site-wide text; helper `setting('key')` with a per-request cache.
- Lists = one table each (team, projects, publications...). Categories use a short allow-listed code column or a small lookup table.
- Admin tables: `admins` (hash, must_change_password, last_login), `admin_activity`, `login_attempts`; visitor data tables (`contact_enquiries`) with `ip_address`, `status`, `created_at`.
- **One file**: `database/<db>.sql` created by `mysqldump --databases --routines --single-transaction`; it contains `CREATE DATABASE`, all tables and all rows (inserts). After any change, apply to local DB then re-dump. Keep the shipped admin row with a temporary password and empty log tables.
- Foreign keys where a parent/child relation exists; `ON DELETE CASCADE` only when the child has no meaning alone.
- Dump command (Windows XAMPP): `/c/xampp/mysql/bin/mysqldump.exe -u root --databases <db> --skip-comments > database/<db>.sql`.
- Verify by importing into a scratch database and counting rows.
