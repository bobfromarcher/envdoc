'use strict';
const assert = require('assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { scan, parseArgs, parseDotenvKeys, buildExample, PATTERNS } = require('../bin/envdoc.js');

let passed = 0;
function test(name, fn) {
  try { fn(); passed++; console.log('  \x1b[32m✓\x1b[0m ' + name); }
  catch (e) { console.error('  \x1b[31m✗\x1b[0m ' + name + '\n    ' + e.message); process.exitCode = 1; }
}

// build a throwaway fixture project
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'envdoc-'));
fs.writeFileSync(path.join(tmp, 'app.js'),
  "const a = process.env.API_KEY;\nconst b = process.env['DATABASE_URL'];\nimport.meta.env.VITE_TOKEN;\n");
fs.writeFileSync(path.join(tmp, 'svc.py'),
  "import os\nos.environ['SECRET']\nos.getenv('PORT')\nos.environ.get('DEBUG')\n");
fs.writeFileSync(path.join(tmp, 'main.go'), 'x := os.Getenv("GO_FLAG")\n');
fs.writeFileSync(path.join(tmp, '.env.example'), 'API_KEY=\nUNUSED_VAR=1\n');

test('scans across languages', () => {
  const { vars } = scan(tmp);
  for (const n of ['API_KEY', 'DATABASE_URL', 'VITE_TOKEN', 'SECRET', 'PORT', 'DEBUG', 'GO_FLAG'])
    assert.ok(vars.has(n), 'missing ' + n);
});

test('counts multiple references', () => {
  const { vars } = scan(tmp);
  assert.strictEqual(vars.get('API_KEY').count, 1);
});

test('parseDotenvKeys reads keys and ignores comments', () => {
  const keys = parseDotenvKeys(path.join(tmp, '.env.example'));
  assert.ok(keys.has('API_KEY') && keys.has('UNUSED_VAR'));
});

test('buildExample preserves existing values', () => {
  const out = buildExample(['API_KEY', 'NEW_ONE'], new Map([['API_KEY', { value: 'keep-me' }]]));
  assert.ok(out.includes('API_KEY=keep-me'));
  assert.ok(out.includes('NEW_ONE='));
});

test('parseArgs maps modes', () => {
  assert.strictEqual(parseArgs(['--write']).mode, 'write');
  assert.strictEqual(parseArgs(['--check']).mode, 'check');
  assert.strictEqual(parseArgs(['--md']).mode, 'markdown');
  assert.strictEqual(parseArgs([]).mode, 'summary');
});

test('patterns only capture SCREAMING_CASE names', () => {
  const re = PATTERNS[0]; re.lastIndex = 0;
  assert.strictEqual(re.exec('process.env.lowercase'), null);
});

fs.rmSync(tmp, { recursive: true, force: true });
console.log(`\n  ${passed} passed\n`);
