---
description: Start a new project from this kit. Asks the necessary questions first (design source Figma or PNG, pages, hosting, institute rules, database, admin), fills PROJECT.md, then begins the build.
---
# Bootstrap project

## Step 1: Ask (before writing any code)

Read `PROJECT.md`, `INSTITUTE-RULES.md` and `WORKLOG.md`. For every item already filled in, do not ask again. Ask the rest **in one short numbered list**, and wait for the answers:

1. **Project**: name, who it is for, one-line purpose.
2. **Design source** (the most important question):
   - **Figma**: send the file link (and the frame links, one per page). Is the Figma MCP server connected? If not, show how (kit README) and wait.
   - **PNG / JPG images**: send one full-page image per page (desktop) and, if you have them, one per page for phone. Also tell me the fonts and the main colours if you know them.
   - **Neither**: describe the pages, or point to a site to take the structure from (ask first; I will not copy content from other sites without approval).
3. **Pages** to build, in order, and the menu names.
4. **Content**: where the real text and images come from (document, existing site, placeholders for now).
5. **Admin panel**: which parts must be editable by the owner; how many admin users.
6. **Hosting**: local folder name; live address and folder; confirmed PHP version and MySQL on that server; who uploads.
7. **Institute rules**: the institute's policy document or the rules you were given (logo use, footer text, personal data, security audit). I will not invent them.
8. **Database name** and whether a single SQL file is wanted (default yes).
9. **Theme**: logo files, colours, fonts, any "must look like" reference.
10. **Extras**: contact form and where enquiries go, SEO (sitemap), offline page, languages.
11. **Worklog**: where it is kept (`WORKLOG.md`, a spreadsheet) and how often to update it.

## Step 2: Record

Write the answers into `PROJECT.md` and `INSTITUTE-RULES.md`. Show a short summary and the page/module plan as a table. Wait for "go".

## Step 3: Begin

1. Load the `project-bootstrap` skill and read `reference-lab-site.md` in it.
2. Create the structure, `.htaccess`, `.env.example`, `config/db.php`, includes, error pages and the SQL file (`php-architecture` skill).
3. Build the first page with `figma-to-php` (Figma) or `image-to-php` (PNG/JPG). Show it at 1512px and 390px; get the owner's feedback before building the rest.
4. Continue page by page; admin modules after the public pages unless the owner says otherwise.
5. Run `php -l`, open each page, then `update-worklog` at the end of the session. Do not commit unless asked.
