import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const syncClientPath = path.resolve('src/utils/sync-client.js');
const syncClientSrc = fs.readFileSync(syncClientPath, 'utf8');

const syncApiPath = path.resolve('src/pages/api/sync.js');
const syncApiSrc = fs.readFileSync(syncApiPath, 'utf8');

const progressPath = path.resolve('src/utils/progress.js');
const progressSrc = fs.readFileSync(progressPath, 'utf8');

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

test('applyServerSnapshot diffs all store slices before dispatching events (prevents re-render flicker)', () => {
  assert.match(syncClientSrc, /lastDispatchedNotesJson/);
  assert.match(syncClientSrc, /lastDispatchedProgressJson/);
  assert.match(syncClientSrc, /lastDispatchedPracticeJson/);
  assert.match(syncClientSrc, /lastDispatchedArenaJson/);
});

test('API /api/sync never wipes all topic_progress rows on normal sync', () => {
  assert.equal(
    /DELETE\s+FROM\s+topic_progress\s+WHERE\s+user_id\s*=\s*\?1\s*`/.test(syncApiSrc),
    false,
    'sync.js must never globally delete all topic_progress rows'
  );
  assert.match(
    syncApiSrc,
    /DELETE FROM topic_progress WHERE user_id = \?1 AND topic_slug = \?2/,
    'sync.js should only delete explicitly removed topic slugs'
  );
});

test('API /api/sync uses parallel Promise.all batches instead of sequential N+1 loops', () => {
  assert.match(syncApiSrc, /await Promise\.all\(\[/);
  assert.match(syncApiSrc, /await Promise\.all\(writeOps\)/);
  assert.match(syncApiSrc, /await Promise\.all\(topicOps\)/);
});

test('progress.js tracks explicit removedTopics on unmark/toggle off', () => {
  assert.match(progressSrc, /removedTopics/);
});
