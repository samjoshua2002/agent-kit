<?php
/*
| Checks template/ against each platform's documented conventions.   php tests/validate.php
| Claude Code : CLAUDE.md, .claude/skills/<n>/SKILL.md, .claude/commands/*.md, .mcp.json
| Antigravity : GEMINI.md, .agents|.agent /rules, /workflows, /skills
| Codex       : AGENTS.md, .agents/skills/<n>/SKILL.md, .codex/config.toml
| Shared      : agentskills.io rules for SKILL.md (name = folder, lowercase-hyphen <=64, description <=1024)
*/
$root = dirname(__DIR__); $t = "$root/template"; $fail = 0; $pass = 0;
function ok(bool $c, string $m): void { global $fail, $pass; if ($c) { $pass++; return; } $fail++; echo "FAIL  $m\n"; }
function fm(string $f): array { $s = str_replace("\r\n", "\n", file_get_contents($f)); if (!preg_match('/\A---\n(.*?)\n---\n/s', $s, $m)) return []; $r = []; foreach (explode("\n", $m[1]) as $l) if (preg_match('/^([A-Za-z_-]+):\s*(.*)$/', $l, $k)) $r[$k[1]] = $k[2]; return $r; }

ok(is_dir($t), 'template/ exists (run tools/sync.php)');
foreach (['AGENTS.md','CLAUDE.md','GEMINI.md','PROJECT.md','INSTITUTE-RULES.md','WORKLOG.md','.mcp.json','.codex/config.toml'] as $f) ok(is_file("$t/$f"), "root file $f");

// skills: same set in every skills folder, valid frontmatter
$roots = ['.claude/skills', '.agents/skills', '.agent/skills'];
$ref = null;
foreach ($roots as $r) {
    ok(is_dir("$t/$r"), "$r exists");
    $names = array_map('basename', glob("$t/$r/*", GLOB_ONLYDIR));
    foreach ($names as $n) {
        $f = "$t/$r/$n/SKILL.md"; ok(is_file($f), "$r/$n/SKILL.md exists"); if (!is_file($f)) continue;
        $m = fm($f);
        ok(($m['name'] ?? '') === $n, "$r/$n name equals folder");
        ok(preg_match('/^[a-z0-9]+(-[a-z0-9]+)*$/', $n) && strlen($n) <= 64, "$r/$n name format");
        ok(!empty($m['description']) && strlen($m['description']) <= 1024, "$r/$n description 1..1024 chars (" . strlen($m['description'] ?? '') . ")");
        ok(substr_count(file_get_contents($f), "\n---\n") >= 1, "$r/$n frontmatter closed");
    }
    // identical content across platforms (no conflicting copies) for the real skills
    $real = array_filter($names, fn($n) => !str_starts_with($n, 'workflow-'));
    sort($real);
    if ($ref === null) $ref = [$r, $real]; else ok($real === $ref[1], "$r has the same skills as {$ref[0]}");
}
foreach ($ref[1] as $n) {   // every skill file identical in all three folders
    foreach (glob("$t/.claude/skills/$n/*.md") as $f) { $b = basename($f); foreach (['.agents/skills', '.agent/skills'] as $r) ok(is_file("$t/$r/$n/$b") && file_get_contents($f) === file_get_contents("$t/$r/$n/$b"), "$r/$n/$b identical to .claude"); }
}
foreach (['waf-security'=>15,'server-hardening'=>9,'vapt-remediation'=>6,'php-architecture'=>5] as $n => $cnt) ok(count(glob("$t/.claude/skills/$n/*.md")) === $cnt, "$n has $cnt files");

// workflows
$wf = array_map(fn($p) => basename($p, '.md'), glob("$root/core/workflows/*.md"));
foreach (['.agents', '.agent'] as $a) foreach ($wf as $w) { $f = "$t/$a/workflows/$w.md"; ok(is_file($f) && !empty(fm($f)['description']), "$a/workflows/$w.md has description"); }
foreach ($wf as $w) { ok(is_file("$t/.claude/commands/$w.md") && !empty(fm("$t/.claude/commands/$w.md")['description']), "claude command $w"); ok(is_file("$t/.agents/skills/workflow-$w/SKILL.md"), "codex workflow skill $w"); }
foreach ($wf as $w) ok(strlen(file_get_contents("$t/.agents/workflows/$w.md")) <= 12000, "workflow $w within 12,000 characters");

// rules
foreach (['.agents', '.agent'] as $a) foreach (glob("$t/$a/rules/*.md") as $f) {
    $m = fm($f); ok(in_array($m['trigger'] ?? '', ['always_on','model_decision','glob','manual'], true), "$a rule " . basename($f) . " trigger");
    ok(strlen(file_get_contents($f)) <= 12000, "$a rule " . basename($f) . " within 12,000 characters");
}
// entry files
ok(str_contains(file_get_contents("$t/CLAUDE.md"), '@AGENTS.md'), 'CLAUDE.md imports AGENTS.md (standards exist once)');
ok(!str_contains(file_get_contents("$t/CLAUDE.md"), 'Working principles'), 'CLAUDE.md does not duplicate the standards');
ok(!str_contains(file_get_contents("$t/GEMINI.md"), 'Working principles'), 'GEMINI.md does not duplicate the standards');
ok(str_contains(file_get_contents("$t/AGENTS.md"), 'Working principles') && str_contains(file_get_contents("$t/AGENTS.md"), 'Institute rules and worklog'), 'AGENTS.md carries the standards');
ok(strlen(file_get_contents("$t/AGENTS.md")) < 32768, 'AGENTS.md under 32 KiB (Codex default project-doc limit): ' . strlen(file_get_contents("$t/AGENTS.md")));
// MCP configs
$j = json_decode(file_get_contents("$t/.mcp.json"), true); ok(($j['mcpServers']['figma']['url'] ?? '') === 'https://mcp.figma.com/mcp' && ($j['mcpServers']['figma']['type'] ?? '') === 'http', '.mcp.json Figma http server');
ok(str_contains(file_get_contents("$t/.codex/config.toml"), '[mcp_servers.figma]'), '.codex/config.toml Figma server');
// no secrets, no absolute local paths in the template
foreach (new RecursiveIteratorIterator(new RecursiveDirectoryIterator($t, FilesystemIterator::SKIP_DOTS)) as $f) { $s = file_get_contents($f); ok(!preg_match('~C:\\\\Users|/Users/|@gmail\.com|password\s*=\s*[\'"][^\'"]+~i', $s), 'no personal path/secret in ' . substr($f, strlen($t) + 1)); }
// drift
exec('php ' . escapeshellarg("$root/tools/sync.php") . ' --check', $o, $rc); ok($rc === 0, 'template/ matches core/ (no drift)');
echo "\n$pass passed, $fail failed\n"; exit($fail ? 1 : 0);
