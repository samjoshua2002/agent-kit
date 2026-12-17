---
description: Build one public page from a Figma frame (or a description) with its database table, per-page CSS, SEO entry and verification.
---
# New page

Input: page name and the Figma link/frame (ask if missing).
1. Load `figma-to-php` and `php-architecture`.
2. Read the frame: design context, screenshot, exact values. Download and resize images.
3. Add table(s) and seed rows; apply to the local database; plan the admin module.
4. Create `pages/<name>.php` and `assets/css/pages/<name>.css`; content from the database; every value through `e()`.
5. Add the page to the menu data and the SEO page list (title, description, sitemap).
6. Verify at 1512px and 390px against the frame; fix gaps and wrapping; check no horizontal scroll and no log errors.
7. Regenerate the single SQL file.
8. Summarise matches and differences. Do not commit unless asked.
