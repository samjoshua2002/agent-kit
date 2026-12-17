# PHP Agent Kit

One set of development standards and skills, used the same way by **Claude Code**, **Google Antigravity** and **OpenAI Codex**.

**Install with npm** (asks the setup questions, copies only the files for the agents you use, fills `PROJECT.md`):

```
npx php-agent-kit init my-project
```

Or drag the contents of `template/` into a project folder by hand. Then open the project in your agent and type **/bootstrap-project**. Type **/kit-help** any time for the command list (Claude Code keeps its own `/help`). The agent asks the necessary questions (Figma or PNG images, pages, hosting, institute rules, database, admin) and then begins the build.

## How it is organised

```
core/                  THE ONLY PLACE TO EDIT
  standards/           always-on rules (principles, security baseline, conventions, delivery, institute + worklog)
  skills/              waf-security, server-hardening, vapt-remediation, php-architecture,
                       figma-to-php, admin-panel, project-bootstrap, institute-rules, worklog
  workflows/           bootstrap-project, new-page, new-admin-module, security-review, deploy-check,
                       update-worklog, learn-from-project
  PROJECT / INSTITUTE-RULES / WORKLOG templates
tools/sync.php         builds template/ from core/        (php tools/sync.php)
tests/validate.php     checks template/ against each platform's conventions (php tests/validate.php)
template/              GENERATED: drag this into a project. Never edit by hand.
```

Standards exist once (`core/standards`). Each platform file is generated from them, so nothing can contradict. `php tools/sync.php --check` fails if `template/` was edited by hand.

| Platform | Entry file | Standards | Skills | Workflows | Figma MCP |
|---|---|---|---|---|---|
| Claude Code | `CLAUDE.md` (imports `AGENTS.md`) | `AGENTS.md` | `.claude/skills/` | `.claude/commands/` (`/name`) | `.mcp.json` |
| Antigravity | `GEMINI.md` | `.agents/rules/` and `.agent/rules/` | `.agents/skills/`, `.agent/skills/` | `.agents/workflows/`, `.agent/workflows/` (`/name`) | UI setting (below) |
| Codex | `AGENTS.md` | `AGENTS.md` | `.agents/skills/` | skills named `workflow-<name>` | `.codex/config.toml` |

Antigravity's own documentation disagrees on the folder name (`.agents/` in the newest pages, `.agent/` in older ones and tutorials). The kit writes both, identical, so either version works.

## Install without typing in a terminal

The installer asks its questions in a terminal window. Run it from the folder **above** the project (for XAMPP: `C:\xampp\htdocs`), not from inside another project:

```
cd C:\xampp\htdocs
npx github:samjoshua2002/agent-kit init
```

**From a desktop agent** (Claude Code, Antigravity agent, Codex): paste this into the agent chat. It asks the questions in the chat and runs the install itself, so no terminal window is needed.

> Install php-agent-kit for me. Ask me the setup questions here: project name, which agents I use (Claude Code, Antigravity, Codex), design source (Figma link, PNG images or none), live address, database name, institute, and where the worklog is kept. Then run, from my web folder (for example C:\xampp\htdocs):
> `npx github:samjoshua2002/agent-kit init <project-folder> --yes --name "<name>" --platform <agents> --design <figma|png|none> --figma "<link>"`
> When it finishes, tell me to open the new folder and type /bootstrap-project.

Options for `--platform`: `claude`, `antigravity`, `codex`, a comma list like `claude,codex`, or `all`. Add `--open code` or `--open antigravity` to open the folder in that editor.

**From a web chat app** (claude.ai, ChatGPT in the browser): these cannot run commands on your computer. On GitHub press **Code, Download ZIP**, unzip it, and copy everything inside the `template/` folder (including the dot-folders) into your project folder. Then open the project in your agent and type **/bootstrap-project**; it asks the questions that the installer would have asked.

## Publishing the npm package (owner only)
1. `php tools/sync.php`, then `npm run check` (must show 0 failed twice).
2. Pick a free name (`npm view php-agent-kit` must say 404) or a scoped one (`@yourname/php-agent-kit`; change `name` in `package.json`).
3. `npm login`, then `npm publish --access public`. Until then friends can run it from GitHub: `npx github:<user>/agent-kit init`.
4. To test without publishing: `npm pack`, then `npx --package ./php-agent-kit-1.0.0.tgz php-agent-kit init <folder>`.

## Use it

1. Copy everything inside `template/` (including the dot-folders) into the project root.
2. Open the project in your agent.
3. Say: **bootstrap project** (Claude Code: `/bootstrap-project`, Antigravity: `/bootstrap-project`, Codex: `$workflow-bootstrap-project`).
4. Answer the questions. Choose the design source: **Figma link** (needs the Figma MCP, below) or **PNG/JPG images**.
5. At the end of each session run **update worklog**.

### Fill in once per project
`PROJECT.md` (facts), `INSTITUTE-RULES.md` (the institute's real rules; copy them from the policy document, the agent will not invent them), `WORKLOG.md` (kept by the agent).

## Install and configure, per platform

### Claude Code
- Project files are picked up automatically. Skills load when their description matches the task; type `/` to list the commands.
- Figma MCP: approve the server from `.mcp.json` when asked, then run `/mcp` and sign in to Figma. Or by hand: `claude mcp add --transport http figma https://mcp.figma.com/mcp`.

### Google Antigravity
- Open the folder as a workspace. `GEMINI.md` is read as the workspace rule file; rules, skills and workflows come from the `.agents/` (or `.agent/`) folders. Type `/` for workflows. The rule files use `trigger: always_on` or `model_decision` in their header.
- Figma MCP: Antigravity has no project-level MCP file. Open the agent panel, **MCP servers, Manage MCP servers, View raw config**, and add the entry from `docs/antigravity-mcp-config.example.json`. **Not verified:** Figma lists no official Antigravity setup and users report sign-in errors. If it will not connect, use the PNG route or Claude Code/Codex for the design-reading step.

### OpenAI Codex
- `AGENTS.md` is read at the project root. Skills in `.agents/skills/` are listed by name and description and loaded when needed (`$name` to call one).
- Project settings in `.codex/config.toml` are loaded only after you trust the project. Figma MCP: `codex mcp add figma --url https://mcp.figma.com/mcp`, sign in, then check with `/mcp`.

## Sign-in, images and plans
- **Sign-in cannot be done by an npm package.** Figma and Google sign-in happen inside the agent (Claude Code `/mcp`, Codex `/mcp`, Antigravity MCP settings; Google connectors in the agent's connector settings). The installer prints the exact steps for the agents chosen.
- **No Figma plan or no Dev Mode?** Choose design source `png`: attach page images in the chat and the `figma-to-php` skill (`image-to-php.md`) builds from them. Figma's remote MCP may need a paid seat; check your plan.
- **Worklog sheet**: the installer stores the sheet name/link in `PROJECT.md`; `/update-worklog` uses the Google Sheets connector to write or rename it.
- **Firewall**: `waf-security/waf-policy-limits.md` holds the institute's WAF limits (32 KB request, 100 parameters, PDF/GIF/JPEG uploads, internal-IP admin) that every form and upload must fit.

## Skill discovery
All three platforms read `SKILL.md` (name + description) first and open the rest only when the task fits. That is why every skill has a "use when" description and a table that sends the agent to one small file.

## Change the kit
1. Edit only `core/`.
2. `php tools/sync.php` then `php tests/validate.php` (must end with `0 failed`).
3. Commit the kit. To learn from a finished project use the `learn-from-project` workflow.

## What was checked, and what was not
- Checked by `tests/validate.php`: skill names equal folder names and use lowercase-hyphen format; descriptions are 1-1024 characters; every platform has the same skills with identical files; rule triggers valid and under 12,000 characters; `CLAUDE.md` and `GEMINI.md` do not duplicate the standards; `AGENTS.md` is under Codex's 32 KiB default limit; MCP files are valid; no personal paths or secrets; no drift from `core/`.
- **Not run**: the kit has not been opened inside Antigravity or Codex, because they are not available here. The folder conventions come from their public documentation, which was checked while building (Antigravity's is inconsistent, hence the two folders). Open it once in each and tell me what does not load.
- The institute rules are a form to fill in; no IIT policy text is included.
