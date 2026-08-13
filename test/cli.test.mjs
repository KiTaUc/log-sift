import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, cpSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

test('создаёт маскированный отчёт по локальному журналу', () => {
  const dir = mkdtempSync(join(tmpdir(), 'log-sift-'));
  cpSync('examples', join(dir, 'examples'), { recursive: true });
  const out = join(dir, 'report.json');
  const input = join(dir, 'examples', 'app.log');
  const message = execFileSync(process.execPath, ['src/index.mjs', input, '--json', out], { encoding: 'utf8' });
  assert.match(message, /Отчёт сохранён/);
  const body = readFileSync(out, 'utf8');
  assert.match(body, /"ERROR": 2/);
  assert.doesNotMatch(body, /abcd123/);
});
