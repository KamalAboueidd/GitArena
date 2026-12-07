import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const syncClientPath = path.resolve('src/utils/sync-client.js');
const syncClientSrc = fs.readFileSync(syncClientPath, 'utf8');

test('syncWithCloud does not pass keepalive: true (avoids Chrome 64KB payload rejection)', () => {
  const fetchBlock = syncClientSrc.match(/fetch\(['"]\/api\/sync['"],\s*\{[\s\S]*?\}\)/);
  assert.ok(fetchBlock, 'Expected fetch("/api/sync", ...) in sync-client.js');
  assert.equal(
    /keepalive\s*:\s*true/.test(fetchBlock[0]),
    false,
    'fetch("/api/sync") must not set keepalive: true'
  );
});

test('pagehide flushes pending syncTimer via syncWithCloud("replace")', () => {
  assert.match(
    syncClientSrc,
    /window\.addEventListener\(['"]pagehide['"],[\s\S]*?syncWithCloud\(['"]replace['"]\)/,
    'Expected pagehide listener to flush pending sync via syncWithCloud("replace")'
  );
});
