---
title: Delivery
trigger: model_decision
description: Git, hosting, SEO and documentation rules for finishing and shipping work. Read before committing, deploying or writing the README.
---
# Delivery

- **Commit and push only when asked.** Write a short subject and a few bullets saying what changed and why. Never commit `.env`.
- **Before shipping**: run the `deploy-check` workflow (syntax check, private files blocked, headers, errors hidden, sitemap valid).
- **Hosting**: the same code runs on localhost, in `/var/www/html` and in a live subfolder. Put the live address in one constant (`LIVE_SITE_URL`) and the SEO helper uses it.
- **README** explains install, `.env`, database import, admin account creation, hosting steps and the SEO follow-ups. Keep it in step with the code.
- **Tell the user what is still open** (unbuilt pages, unconfirmed server support) instead of leaving it implied.
