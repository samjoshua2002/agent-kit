# Secure project structure

```
index.php                 home page
pages/<name>.php          inner pages
includes/                 bootstrap.php, functions.php, header.php, footer.php, page-banner.php, seo.php, seo-tags.php
includes/admin/           boot, helpers, layout, form, crud, modules, settings-page
admin/                    one file per function (list, -edit, -delete, -reorder)
config/db.php             env loader, base URL detection, db()
assets/{css,js,images,uploads,css/pages}
database/<name>.sql       the single database file
errors/                   403 404 500 _layout offline
storage/logs/             php-error.log (not public)
tools/                    command-line scripts (refuse web access)
sitemap.php robots.php sw.js .htaccess .env.example README.md
```

- `bootstrap.php` runs first on every page: env, error handling, gzip, hardened session helper.
- Private folders are blocked in `.htaccess`; files starting with `_` are partials and answer 404.
- Inner-page template:

```php
<?php
require_once __DIR__ . '/../includes/bootstrap.php';
$pageTitle = 'Teaching';
$pageCss   = ['assets/css/pages/teaching.css'];
$bannerTitle = 'Teaching';
require __DIR__ . '/../includes/header.php';
require __DIR__ . '/../includes/page-banner.php';
// content from the database, every value through e()
require __DIR__ . '/../includes/footer.php';
```
