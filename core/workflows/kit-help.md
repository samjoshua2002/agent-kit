---
description: Show every kit command, what it does, and how to run it on this platform. Use when the user types help or asks what commands exist.
---
# Kit help

Show this table to the user, then ask what they want to do.

| Command | What it does |
|---|---|
| `bootstrap-project` | Asks the setup questions (design source Figma or PNG, pages, hosting, institute rules, database, admin), then starts the build |
| `new-page` | Builds one page from a Figma frame or image |
| `new-admin-module` | Adds an admin list with edit, delete and drag-and-drop order |
| `security-review` | Checks the code against the security skills and reports findings |
| `deploy-check` | Pre-deployment checks (syntax, private files, headers, errors, sitemap) |
| `update-worklog` | Adds today's real work to the worklog (file or Google Sheet) |
| `learn-from-project` | Updates the kit with what this project taught |
| `kit-help` | This list |

How to run one: Claude Code and Antigravity: type `/<name>`. Codex: ask for the skill `$workflow-<name>`.
Notes:
- Claude Code has its own `/help`; this one is `/kit-help`.
- Figma and Google (worklog sheet) sign-in happens inside the agent: Claude Code `/mcp`, Codex `/mcp`, Antigravity MCP settings; connectors for Google are turned on in the agent's connector settings.
- The facts the setup CLI collected are in `PROJECT.md`.
