---
title: Working principles
trigger: always_on
description: How the agent works on every task, in every project.
---
# Working principles

1. **Read before you write.** Open `PROJECT.md` first, then the files you will change. Follow the pattern already used in the project; do not invent a second one.
2. **Reuse the skills.** The skills under the skills folder hold the project's standards (security, hardening, architecture, remediation, Figma-to-code, admin panel). Load the one that matches the task before you write code.
3. **Verify, don't assume.** A change is done only when you have run it. For pages that means looking at them at desktop width (1512px) and phone width (390px) and comparing with the design. For PHP it means `php -l` and loading the page with no warnings in the log.
4. **Say what you did, truthfully.** If a test fails or a step was skipped, say so with the output. Never claim work that did not happen.
5. **Ask before outward or hard-to-reverse actions**: commit, push, deploy, delete data, send mail, pull data from another website. Approval for one does not cover the next.
6. **Never commit secrets.** `.env`, passwords, API keys, tokens and private keys stay out of git. Only `.env.example` is committed.
7. **Keep it small.** The smallest change that solves the request. No extra features, no speculative settings, no unrelated clean-ups.
8. **User-friendly first.** The people editing the site are not developers: no syntax to type, no raw ids, plain wording in every message.
