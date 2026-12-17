#!/usr/bin/env node
// php-agent-kit: installs the kit into a project and asks the setup questions.
//   npx php-agent-kit init [folder]     ask questions, copy files, fill PROJECT.md
//   npx php-agent-kit update [folder]   refresh skills, rules, workflows (keeps PROJECT.md, WORKLOG.md, INSTITUTE-RULES.md)
//   npx php-agent-kit help
import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';
import { spawnSync, spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const pkgRoot = path.resolve(here, '..');
const tplRoot = path.join(pkgRoot, 'template');
const kit = JSON.parse(fs.readFileSync(path.join(pkgRoot, 'kit.json'), 'utf8'));

const args = process.argv.slice(2);
const cmd = args[0] && !args[0].startsWith('-') ? args.shift() : 'init';
const flags = {}; const pos = [];
for (let i = 0; i < args.length; i++) {
  if (args[i].startsWith('--')) { const k = args[i].slice(2); const nx = args[i + 1]; if (nx !== undefined && !nx.startsWith('--')) { flags[k] = nx; i++; } else flags[k] = true; }
  else pos.push(args[i]);
}

const HELP = `
php-agent-kit ${kit.version}

  php-agent-kit init [folder]     Ask the setup questions and install the kit. Without a folder it asks the project name and creates that folder here
  php-agent-kit update [folder]   Refresh skills, rules and workflows; your PROJECT.md, WORKLOG.md and INSTITUTE-RULES.md are kept
  php-agent-kit help              This text

Options for init (skip the questions):
  --yes  --name "Lab site"  --platform all|claude,antigravity,codex (any mix, or numbers 1-3)  --design figma|png|none
  --figma <link>  --live <https://...>  --local <folder>  --db <name>  --institute "<name>"
  --open code|antigravity|none  --worklog file|sheet  --sheet "<name>"  --sheet-link <link>  --force (overwrite existing kit files)

Commands inside your agent (after install):
  /bootstrap-project  /new-page  /new-admin-module  /security-review  /deploy-check
  /update-worklog  /learn-from-project  /kit-help
  (Codex: ask for the skill, e.g. $workflow-bootstrap-project)
`;
if (cmd === 'help' || flags.help || flags.h) { console.log(HELP); process.exit(0); }
if (!['init', 'update'].includes(cmd)) { console.error(`Unknown command "${cmd}".\n${HELP}`); process.exit(1); }

// ---------- prompts (work with a keyboard and with piped input)
const interactive = process.stdin.isTTY && !flags.yes;
let rl, queue = null;
if (!process.stdin.isTTY && !flags.yes) {           // piped answers: read them all first
  queue = fs.readFileSync(0, 'utf8').split(/\r?\n/);
} else if (interactive) rl = readline.createInterface({ input: process.stdin, output: process.stdout });
function ask(q, def = '') {
  const suffix = def ? ` (${def})` : '';
  if (queue) { const a = (queue.shift() ?? '').trim(); process.stdout.write(`${q}${suffix}: ${a}\n`); return Promise.resolve(a || def); }
  if (!rl) return Promise.resolve(def);
  return new Promise(res => rl.question(`${q}${suffix}: `, a => res(a.trim() || def)));
}
async function choose(q, options, def) {
  for (;;) {
    const a = (await ask(`${q} [${options.join('/')}]`, def)).toLowerCase();
    if (options.includes(a)) return a;
    console.log(`  Please type one of: ${options.join(', ')}`);
    if (!rl && !queue) return def;
  }
}
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'project';

// ---------- which template files belong to which platform
const PLATFORMS = {
  claude:      p => p === 'CLAUDE.md' || p === 'AGENTS.md' || p === '.mcp.json' || p.startsWith('.claude/'),
  antigravity: p => p === 'GEMINI.md' || p.startsWith('.agents/') || p.startsWith('.agent/'),
  codex:       p => p === 'AGENTS.md' || p.startsWith('.agents/skills/') || p.startsWith('.codex/'),
};
const COMMON = p => ['PROJECT.md', 'INSTITUTE-RULES.md', 'WORKLOG.md', '.agent-kit.json'].includes(p);
const PERSONAL = ['PROJECT.md', 'INSTITUTE-RULES.md', 'WORKLOG.md'];

function listFiles(dir, base = dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => e.isDirectory() ? listFiles(path.join(dir, e.name), base) : [path.relative(base, path.join(dir, e.name)).split(path.sep).join('/')]);
}
function setField(text, label, value) {            // replaces the value on the "- **label**: ..." line
  const re = new RegExp(`^(- \\*\\*${label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\*\\*:).*$`, 'm');
  return re.test(text) ? text.replace(re, (_, a) => `${a} ${value}`) : text;
}
function parseFigma(link) {
  try {
    const u = new URL(link); if (!/(^|\.)figma\.com$/.test(u.hostname)) return null;
    const m = u.pathname.match(/\/(?:design|file|make|board|slides|proto)\/([A-Za-z0-9]+)/); if (!m) return null;
    const node = (u.searchParams.get('node-id') || u.searchParams.get('starting-point-node-id') || '').replace('-', ':');
    return { key: m[1], node };
  } catch { return null; }
}

const AGENTS = [['claude', 'Claude Code', 'claude'], ['antigravity', 'Google Antigravity', 'antigravity'], ['codex', 'OpenAI Codex', 'codex']];
function installed(bin) { const r = spawnSync(process.platform === 'win32' ? 'where' : 'which', [bin], { encoding: 'utf8' }); return r.status === 0; }
function parsePlatforms(s) {
  const v = s.toLowerCase().split(/[\s,]+/).filter(Boolean); if (!v.length || v.includes('all')) return ['claude', 'antigravity', 'codex'];
  const out = [];
  for (const x of v) { const k = /^[1-3]$/.test(x) ? AGENTS[+x - 1][0] : x; if (AGENTS.some(a => a[0] === k) && !out.includes(k)) out.push(k); }
  return out;
}
async function askPlatforms() {
  const found = AGENTS.map(a => installed(a[2]));
  console.log('Which agents will you use? (the AI model is chosen inside each agent, not here)');
  AGENTS.forEach((a, i) => console.log(`  ${i + 1}) ${a[1]}${found[i] ? '   (found on this computer)' : ''}`));
  const def = found.some(Boolean) ? AGENTS.filter((a, i) => found[i]).map(a => a[0]).join(',') : 'all';
  for (;;) {
    const a = await ask('Type numbers or names, comma separated, or "all"', def);
    const p = parsePlatforms(a); if (p.length) return p;
    console.log('  Please type 1, 2, 3, a name, or "all".'); if (!rl && !queue) return parsePlatforms(def);
  }
}

const EDITORS = [['VS Code', ['code']], ['Google Antigravity', ['antigravity', 'antigravity-ide']], ['Cursor', ['cursor']]];
function findEditors() { return EDITORS.map(([label, bins]) => [label, bins.find(installed)]).filter(e => e[1]); }
async function offerOpen(target) {
  const found = findEditors();
  let pick = flags.open;
  if (pick === 'none' || (!found.length && !pick)) return;
  if (!pick) {
    console.log('\nOpen the project now?');
    found.forEach((e, i) => console.log(`  ${i + 1}) ${e[0]}`));
    console.log('  0) No, I will open it myself');
    const a = await ask('Type a number', '0');
    if (/^[1-9]$/.test(a) && found[+a - 1]) pick = found[+a - 1][1]; else return;
  } else { const f = found.find(e => e[1] === pick || e[0].toLowerCase().includes(String(pick).toLowerCase())); pick = f ? f[1] : null; }
  if (!pick) { console.log('  That editor was not found on this computer.'); return; }
  const child = spawn(pick, [target], { detached: true, stdio: 'ignore', shell: process.platform === 'win32' });
  child.on('error', () => console.log(`  Could not start ${pick}. Open the folder yourself.`));
  child.unref();
  console.log(`  Opening in ${pick}...`);
}

// ---------- install
async function main() {
  console.log(`\nphp-agent-kit ${kit.version}\n`);
  const answers = {};
  let target = path.resolve(pos[0] || flags.dir || '.');
  // No folder given: ask the project name first and create the folder here (like create-react-app)
  if (cmd === 'init' && !pos[0] && !flags.dir) {
    answers.name = flags.name || await ask('Project name', 'my-project');
    target = path.resolve(slug(answers.name));
    console.log(`  Creating the project in ${target}`);
  }
  const existing = fs.existsSync(path.join(target, '.agent-kit.json'));

  if (cmd === 'init') {
    answers.name = answers.name || flags.name || await ask('Project name', path.basename(target));
    answers.platform = flags.platform ? parsePlatforms(String(flags.platform)) : await askPlatforms();
    if (flags.design) answers.design = flags.design;
    else {
      console.log('Design source: where should the agent get the look of the site from?');
      console.log('  figma = the design is in Figma (you give the link)');
      console.log('  png   = you have page images (PNG/JPG screenshots)');
      console.log('  none  = no design yet, you will describe the pages');
      for (;;) {
        const a = await ask('Type figma, png or none (you can also paste the Figma link here)', 'figma');
        if (/^https?:\/\//i.test(a) && parseFigma(a)) { answers.design = 'figma'; answers.figma = a; break; }
        if (['figma', 'png', 'none'].includes(a.toLowerCase())) { answers.design = a.toLowerCase(); break; }
        console.log('  Please type figma, png or none, or paste a Figma link.');
        if (!rl && !queue) { answers.design = 'figma'; break; }
      }
    }
    if (answers.design === 'figma') {
      for (;;) {
        answers.figma = answers.figma || flags.figma || await ask('Figma file link (press Enter to add later)', '');
        if (!answers.figma) break;
        const f = parseFigma(answers.figma);
        if (f) { answers.figmaInfo = f; break; }
        console.log('  That does not look like a Figma link (figma.com/design/...). Try again, or press Enter to skip.'); answers.figma = '';
        if (flags.figma || (!rl && !queue)) { answers.figma = ''; break; }
      }
    } else if (answers.design === 'png') console.log('  OK. Put your PNG/JPG page images in a folder (for example design/) and the agent will ask for them.');
    answers.local = flags.local || await ask('Local folder name under htdocs', path.basename(target));
    answers.live = flags.live || await ask('Live address (press Enter if not known yet)', '');
    answers.db = flags.db || await ask('Database name', slug(answers.name).replace(/-/g, '_'));
    answers.institute = flags.institute || await ask('Institute or organisation (press Enter to skip)', '');
    answers.worklog = flags.worklog || await choose('Where is the worklog kept?', ['file', 'sheet'], 'file');
    if (answers.worklog === 'sheet') {
      answers.sheet = flags.sheet || await ask('Google Sheet name', `${answers.name} - Worklog`);
      answers.sheetLink = flags['sheet-link'] || await ask('Sheet link (press Enter to let the agent create or find it)', '');
    }
  } else if (!existing) { console.error(`No kit found in ${target}. Run "php-agent-kit init" first.`); process.exit(1); }

  const stored = existing ? JSON.parse(fs.readFileSync(path.join(target, '.agent-kit.json'), 'utf8')).platform : null;
  const platform = answers.platform || (Array.isArray(stored) ? stored : parsePlatforms(String(stored || 'all')));
  const wanted = p => COMMON(p) || platform.some(k => PLATFORMS[k](p));
  fs.mkdirSync(target, { recursive: true });

  const written = [], skipped = [];
  for (const rel of listFiles(tplRoot).filter(wanted)) {
    const dest = path.join(target, rel);
    const exists = fs.existsSync(dest);
    const keep = (cmd === 'update' && PERSONAL.includes(rel)) || (cmd === 'init' && exists && !flags.force);
    if (keep) { skipped.push(rel); continue; }
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    let content = fs.readFileSync(path.join(tplRoot, rel), 'utf8');
    if (rel === '.agent-kit.json') content = JSON.stringify({ kit: kit.name, version: kit.version, platform }, null, 2) + '\n';
    if (cmd === 'init' && rel === 'PROJECT.md') {
      content = setField(content, 'Name', answers.name);
      content = setField(content, 'Local address', `http://localhost/${answers.local}/`);
      if (answers.live) content = setField(content, 'Live address', `${answers.live}   (set \`LIVE_SITE_URL\` in \`config/db.php\`)`);
      content = setField(content, 'Database name', `${answers.db}   (single file: \`database/${answers.db}.sql\`)`);
      content = setField(content, 'Design source', { figma: 'Figma (use the Figma MCP server)', png: 'PNG/JPG images', none: 'Description only' }[answers.design]);
      if (answers.figmaInfo) content = setField(content, 'Figma file key', `${answers.figmaInfo.key}   Frames: ${answers.figmaInfo.node ? 'first frame ' + answers.figmaInfo.node : '<add frame node ids per page>'}`);
      content = setField(content, 'Worklog', answers.worklog === 'sheet' ? `Google Sheet "${answers.sheet}"${answers.sheetLink ? ' ' + answers.sheetLink : ' (agent creates or finds it with the Google Sheets connector)'}` : 'WORKLOG.md');
    }
    if (cmd === 'init' && rel === 'INSTITUTE-RULES.md' && answers.institute) content = setField(content, 'Institute / department', answers.institute);
    fs.writeFileSync(dest, content);
    written.push(rel);
  }

  console.log(`\n${cmd === 'init' ? 'Installed' : 'Updated'} in ${target}`);
  console.log(`  ${written.length} files written${skipped.length ? `, ${skipped.length} kept as they were (${skipped.slice(0, 4).join(', ')}${skipped.length > 4 ? ', ...' : ''}; use --force to overwrite)` : ''}.`);
  if (cmd === 'init') {
    console.log(`\nNext:\n  1. Open this folder in your agent (${platform.map(k => AGENTS.find(a => a[0] === k)[1]).join(' or ')}).`);
    console.log('  2. Type /bootstrap-project (Codex: $workflow-bootstrap-project). It already knows your answers and asks only what is left.');
    console.log('  3. Type /kit-help any time to see all commands.');
    if (answers.design === 'figma') {
      console.log('\nFigma connection (sign in inside the agent; a package cannot do it for you):');
      if (platform.includes('claude')) console.log('  Claude Code : approve the "figma" server from .mcp.json, then run /mcp and sign in.');
      if (platform.includes('codex')) console.log(`  Codex       : codex mcp add figma --url ${kit.figma_mcp_url}   then /mcp to sign in.`);
      if (platform.includes('antigravity')) console.log('  Antigravity : MCP servers > Manage > View raw config, add {"mcpServers":{"figma":{"serverUrl":"' + kit.figma_mcp_url + '"}}}  (not verified; use PNG images if it will not connect).');
    }
    if (answers.worklog === 'sheet') console.log('\nWorklog sheet: turn on the Google Sheets connector in your agent\'s connector settings; /update-worklog then writes to the sheet.');
  }
  if (cmd === 'init' && !flags.yes) await offerOpen(target);
  if (rl) rl.close();
}
main().catch(e => { console.error(e.message); process.exit(1); });
