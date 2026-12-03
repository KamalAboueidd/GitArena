export const ARENA_STORAGE_KEY = 'gitcamp-arena-v1';
export const ARENA_SCHEMA_VERSION = 1;
const ARENA_SYNC_EVENT = 'gitarena-arena-changed';

function createEmptyArena() {
  return {
    version: ARENA_SCHEMA_VERSION,
    activeId: 'arena-01',
    challenges: {},
  };
}

export function loadArenaState() {
  if (typeof window === 'undefined') return createEmptyArena();
  try {
    const raw = localStorage.getItem(ARENA_STORAGE_KEY);
    if (!raw) return createEmptyArena();
    const parsed = JSON.parse(raw);
    if (!parsed || parsed.version !== ARENA_SCHEMA_VERSION) return createEmptyArena();
    return {
      version: ARENA_SCHEMA_VERSION,
      activeId: parsed.activeId || 'arena-01',
      challenges: parsed.challenges && typeof parsed.challenges === 'object' ? parsed.challenges : {},
    };
  } catch {
    return createEmptyArena();
  }
}

export function saveArenaState(state) {
  if (typeof window === 'undefined') return;
  try {
    const next = {
      version: ARENA_SCHEMA_VERSION,
      activeId: state.activeId,
      challenges: state.challenges,
    };
    localStorage.setItem(ARENA_STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent(ARENA_SYNC_EVENT, { detail: next }));
  } catch {
    // Ignore storage errors
  }
}

export function resetArenaChallenge(state, challengeId) {
  const nextChallenges = { ...state.challenges };
  delete nextChallenges[challengeId];
  const next = { ...state, challenges: nextChallenges };
  saveArenaState(next);
  return next;
}

export function resetAllArena() {
  if (typeof window !== 'undefined') {
    try {
      localStorage.removeItem(ARENA_STORAGE_KEY);
    } catch {
      // Ignore
    }
  }
  return createEmptyArena();
}
