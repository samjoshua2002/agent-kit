# Deployment security

1. **Before**: `php -l` on every PHP file, run `deploy-check`, back up the live site and database.
2. **Upload** the project without `.git`, `.env`, local logs or test files. Create `.env` on the server.
3. **Database**: import the SQL file into an empty database (or the host-provided one; adjust the `CREATE DATABASE`/`USE` lines).
4. **Permissions**: see `linux-permissions.md`; make `storage/` and `assets/uploads/` writable.
5. **Admin**: create the account with `php tools/admin-user.php <name>`; sign in; change the temporary password.
6. **Verify** over HTTPS: private URLs return 404, headers present, errors hidden (`APP_DEBUG=false`), sitemap opens, contact form works, uploads work.
7. **Search engines**: submit the sitemap; note that `robots.txt` only works at a domain root.
8. **Rollback**: keep the previous files and a database dump; to revert, restore both together.
9. Record what was deployed (date, commit, who) in the README or a CHANGELOG.
10. **Firewall policy**: confirm the institute's WAF limits (`waf-security/waf-policy-limits.md`) still apply; test the longest form and the three upload types; confirm `/admin/` is refused from outside the internal network and that no database admin tool is public.
