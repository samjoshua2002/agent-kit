// Tests the installer: node tests/cli-test.mjs
import { spawnSync } from 'node:child_process';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const cli = path.resolve(import.meta.dirname, '../bin/cli.mjs');
let pass = 0, fail = 0; const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL  ' + m); } };
const run = (args, input, cwd) => spawnSync('node', [cli, ...args], { input, encoding: 'utf8', cwd });
const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'kit-'));
const has = (d, p) => fs.existsSync(path.join(d, p));
const read = (d, p) => fs.readFileSync(path.join(d, p), 'utf8');

// 1. piped answers, all platforms, Figma, sheet worklog
let d = tmp();
let r = run(['init', d], ['Demo Site', 'all', 'figma', 'https://www.figma.com/design/AbC123xyz/Demo?node-id=12-34', 'demo', 'https://demo.example.ac.in/', 'demo_db', 'Example Institute', 'sheet', 'Demo Worklog', ''].join('\n') + '\n');
ok(r.status === 0, 'init exits 0: ' + r.stderr);
for (const f of ['AGENTS.md', 'CLAUDE.md', 'GEMINI.md', '.mcp.json', '.codex/config.toml', '.claude/commands/kit-help.md', '.agents/workflows/kit-help.md', '.agent/rules/00-principles.md', '.agents/skills/waf-security/SKILL.md']) ok(has(d, f), 'installed ' + f);
const pj = read(d, 'PROJECT.md');
ok(pj.includes('**Name**: Demo Site'), 'name filled');
ok(pj.includes('AbC123xyz') && pj.includes('12:34'), 'figma key and node parsed');
ok(pj.includes('http://localhost/demo/') && pj.includes('https://demo.example.ac.in/'), 'addresses filled');
ok(pj.includes('demo_db'), 'database filled');
ok(pj.includes('Google Sheet "Demo Worklog"'), 'worklog sheet name filled');
ok(read(d, 'INSTITUTE-RULES.md').includes('Example Institute'), 'institute filled');
ok(!/[A-Z]:\\Users/.test(pj), 'no personal path');

// 2. bad figma link is rejected, then skipped
d = tmp(); r = run(['init', d], ['X', 'claude', 'figma', 'https://example.com/nope', '', 'x', '', 'x', '', 'file'].join('\n') + '\n');
ok(!read(d, 'PROJECT.md').includes('Figma file key**: AbC'), 'bad link not stored');
ok(r.stdout.includes('does not look like a Figma link'), 'bad link message');

// 3. claude only: no Antigravity or Codex files
d = tmp(); r = run(['init', d, '--yes', '--name', 'Only Claude', '--platform', 'claude', '--design', 'png']);
ok(r.status === 0, '--yes works: ' + r.stderr);
ok(JSON.parse(read(d, '.agent-kit.json')).platform.join() === 'claude', 'platform stored'); ok(has(d, 'CLAUDE.md') && has(d, 'AGENTS.md') && has(d, '.mcp.json') && has(d, '.claude/skills/worklog/SKILL.md'), 'claude files');
ok(!has(d, 'GEMINI.md') && !has(d, '.agent') && !has(d, '.codex') && !has(d, '.agents'), 'no other platform files');
ok(read(d, 'PROJECT.md').includes('PNG/JPG images'), 'design png recorded');

// 4. rerun keeps existing files; update keeps personal files but refreshes the rest
fs.appendFileSync(path.join(d, 'PROJECT.md'), '\nMY NOTE\n'); fs.appendFileSync(path.join(d, '.claude/skills/worklog/SKILL.md'), '\nstale\n');
r = run(['init', d, '--yes', '--name', 'Again', '--platform', 'claude']);
ok(read(d, 'PROJECT.md').includes('MY NOTE'), 'init does not overwrite PROJECT.md');
r = run(['update', d]);
ok(r.status === 0 && read(d, 'PROJECT.md').includes('MY NOTE'), 'update keeps PROJECT.md');
ok(!read(d, '.claude/skills/worklog/SKILL.md').includes('stale'), 'update refreshes skills');
ok(!has(d, 'GEMINI.md'), 'update keeps platform choice');

// 4b. mixed choice by numbers: Claude Code + Codex, no Antigravity files
d = tmp(); r = run(['init', d], ['Mix', '1,3', 'none', 'mix', '', 'mix', '', 'file'].join('\n') + '\n');
ok(r.status === 0 && r.stdout.includes('Which agents will you use'), 'agent menu shown');
ok(has(d, 'CLAUDE.md') && has(d, '.codex/config.toml') && !has(d, 'GEMINI.md') && !has(d, '.agent'), 'numbers 1,3 = Claude Code + Codex');
ok(has(d, '.agents/skills/waf-security/SKILL.md'), 'codex skills present');

// 4c. no folder given: asks the name and creates the folder (like create-react-app)
const base = tmp(); r = run(['init'], ['My Lab Site', 'claude', 'none', '', 'x', '', 'file'].join('\n') + '\n', base);
ok(r.status === 0 && has(base, 'my-lab-site/CLAUDE.md'), 'folder created from the project name');
ok(read(path.join(base, 'my-lab-site'), 'PROJECT.md').includes('http://localhost/my-lab-site/'), 'local address uses the new folder name');
ok(!has(base, 'CLAUDE.md'), 'nothing written outside the new folder');

// 4d. Figma link pasted at the design-source question is accepted (including prototype links)
d = tmp(); r = run(['init', d], ['P', '2', 'https://www.figma.com/proto/PHXo3dADTxFkiQi4nlXq7o/Name?node-id=0-2&t=abc', '', 'x', '', 'p', '', 'file'].join('\n') + '\n');
ok(r.status === 0 && !r.stdout.includes('Please type figma'), 'pasted link accepted at design source');
ok(read(d, 'PROJECT.md').includes('PHXo3dADTxFkiQi4nlXq7o') && read(d, 'PROJECT.md').includes('0:2'), 'proto link key and node parsed');
ok(read(d, 'PROJECT.md').includes('Figma (use the Figma MCP server)'), 'design set to figma');

// 4e. editor offer: --open none never starts anything; unknown editor is reported
r = run(['init', tmp(), '--name', 'E', '--platform', 'claude', '--design', 'none', '--open', 'nonexistent-editor']);
ok(r.status === 0 && r.stdout.includes('not found on this computer'), 'unknown editor reported');
r = run(['init', tmp(), '--name', 'E', '--platform', 'claude', '--design', 'none', '--open', 'none']);
ok(r.status === 0 && !r.stdout.includes('Opening in'), '--open none opens nothing');

// 5. help and errors
ok(run(['help']).stdout.includes('/kit-help'), 'help lists /kit-help');
ok(run(['update', tmp()]).status === 1, 'update without install fails');
ok(run(['bogus']).status === 1, 'unknown command fails');
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
