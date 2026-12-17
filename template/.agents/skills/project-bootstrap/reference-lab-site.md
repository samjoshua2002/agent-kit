# Reference: the lab website (what was built and decided)

Stack: plain PHP 8.1+, MySQL, Apache; built from a Figma file (1512px frames), one frame at a time. Local XAMPP at `/Faruque/`, designed to run in `/var/www/html` and at a live subfolder.

Order of work: home, research team, about, research (groups), projects, publications, teaching, contact (form that stores enquiries), then database file, security hardening (`.htaccess`, error pages, offline page), admin panel, rich-text editor, team details modal, new header and mobile drawer, SEO (sitemap, robots, canonical, descriptions), live-address setup.

Owner's rules, in their own words (condensed):
- Check margins, fonts and everything against the design; check mobile and make it compact; "so ugly" means too much space or the wrong colours, so measure.
- Black text must really be dark; names not red; no extra gap above the footer.
- Ask before pulling data from outside sites (publications came from the professor's public Scholar profile with approval).
- All tables and rows in **one SQL file** with the database name so it can be uploaded as is; include insert statements.
- Add `.env`, `.htaccess`, secure basics, 404/403/500 pages, offline page, caching.
- Minimalistic look, solid colours, no gradients on the mobile menu.
- Admin: follow the WAF policy (chunked Base64), each function on its own page, dropdown sidebar like the website, order only by drag and drop, deletes confirm, friendly editor (no markup syntax), "Leave without saving?" popup.
- Do not show "forgot password" text without a reset flow.
- Commit and push only when asked.

Data decisions: team members have category, research area, research problem, "Learn more" pop-up; alumni by degree; publications ordered by year with an "include" flag; settings table for site-wide text.
Known gaps at the time of writing: Facilities page not built (menu link 404), live server PHP/MySQL support unconfirmed.
