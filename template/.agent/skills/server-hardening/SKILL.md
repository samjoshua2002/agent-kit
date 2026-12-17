---
name: server-hardening
description: Harden and deploy the server side of a PHP/MySQL site: Apache settings and .htaccess, php.ini, MySQL accounts, Linux file permissions, SSL/TLS, protecting private folders, and a safe deployment routine. Use when preparing a server, writing .htaccess, moving a site live, or answering a security audit about the server.
---
# Server hardening

| Task | Read |
|---|---|
| Apache modules, options, limits | `apache-hardening.md` |
| `php.ini` values | `php-configuration.md` |
| Database accounts and network | `mysql-security.md` |
| Owners, modes, writable folders | `linux-permissions.md` |
| Writing the `.htaccess` | `htaccess-rules.md` |
| HTTPS, certificates, HSTS | `ssl-tls.md` |
| Folders and files that must stay private | `directory-protection.md` |
| Going live, updating, rolling back | `deployment-security.md` |

Always finish with the `deploy-check` workflow. The kit's `template/` holds a working `.htaccess` example in the sample project (`.htaccess`, `admin/.htaccess`, `assets/uploads/.htaccess`).
