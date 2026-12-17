# Reusable components

- `header.php`: doctype, SEO tags, fonts, base CSS, per-page CSS (`$pageCss`, `?v=<filemtime>`), site header and navigation (menu from the `navigation` table, `aria-current`).
- `page-banner.php`: inner-page title banner (`$bannerTitle`).
- `footer.php`: call-to-action bar (hidden with `$showCta = false`), footer columns, shared scripts, service worker registration.
- Helpers in `functions.php`: `e()`, `url()`, `setting()`, `nav_links()`, `paragraphs()`, `format_text()`, `format_paragraphs()`, `link_is_safe()`, `asset_if_exists()`.
- Components that repeat (cards, tags, tables) get one PHP partial or one CSS class family, not copy-paste.
- Mobile: header collapses to a side drawer (`nav.js`), cards stack, tables become cards.
- Accessibility: alt text, one `h1` per page, focus states, `aria-expanded` on toggles, dialogs close on Escape.
- Skeleton loading for images, branded error pages, offline page via a small service worker.
