import { getCloudStore } from './cloud-store';

export const ARENA_STORAGE_KEY = 'gitcamp-arena-v1';
export const ARENA_SCHEMA_VERSION = 1;
export const ARENA_SYNC_EVENT = 'gitarena-arena-changed';

export function loadArenaState() {
  const arena = getCloudStore().arenaState;
  return {
    version: ARENA_SCHEMA_VERSION,
    activeId: arena?.activeId || null,
    challenges:
      arena?.challenges && typeof arena.challenges === 'object' ? arena.challenges : {},
  };
}

export function saveArenaState(nextState) {
  const store = getCloudStore();
  if (!store.authenticated) return;
  const next = {
    version: ARENA_SCHEMA_VERSION,
    activeId: nextState.activeId || null,
    challenges: nextState.challenges || {},
  };
  store.arenaState = next;
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(ARENA_SYNC_EVENT, { detail: next }));
  }
}

export function resetArenaChallenge(state, challengeId) {
  const nextChallenges = { ...(state?.challenges || {}) };
  delete nextChallenges[challengeId];
  const next = {
    version: ARENA_SCHEMA_VERSION,
    activeId: state?.activeId || null,
    challenges: nextChallenges,
  };
  saveArenaState(next);
  return next;
}

export function resetAllArena() {
  const fresh = { version: ARENA_SCHEMA_VERSION, activeId: null, challenges: {} };
  saveArenaState(fresh);
  return fresh;
}
