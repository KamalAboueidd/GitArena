export const LEGACY_LOCAL_KEYS = [
  'gitcamp-completed-topics',
  'gitcamp-practice-lab-v1',
  'gitcamp-arena-v1',
  'gitarena-keep-notes-v1',
];

const state = {
  authenticated: false,
  initialLoaded: false,
  completedTopics: [],
  removedTopics: [],
  practiceByLesson: {},
  arenaState: {
    version: 1,
    activeId: null,
    challenges: {},
  },
  notes: [],
};

export function clearLegacyLocalStorage() {
  if (typeof window === 'undefined') return;
  try {
    for (const key of LEGACY_LOCAL_KEYS) {
      localStorage.removeItem(key);
    }
  } catch {
    // Ignore
  }
}

export function getCloudStore() {
  return state;
}

export function resetCloudStore() {
  state.authenticated = false;
  state.initialLoaded = false;
  state.completedTopics = [];
  state.removedTopics = [];
  state.practiceByLesson = {};
  state.arenaState = { version: 1, activeId: null, challenges: {} };
  state.notes = [];
}

export function setCloudStoreAuth(authenticated) {
  state.authenticated = Boolean(authenticated);
  if (!state.authenticated) {
    resetCloudStore();
  }
}

export function hydrateCloudStore(snapshot) {
  if (!snapshot || typeof snapshot !== 'object') return;
  state.initialLoaded = true;
  if (Array.isArray(snapshot.completedTopics)) {
    state.completedTopics = [...snapshot.completedTopics];
  }
  if (snapshot.practiceByLesson && typeof snapshot.practiceByLesson === 'object') {
    state.practiceByLesson = { ...snapshot.practiceByLesson };
  }
  if (snapshot.arenaState && typeof snapshot.arenaState === 'object') {
    state.arenaState = {
      version: 1,
      activeId: snapshot.arenaState.activeId || null,
      challenges:
        snapshot.arenaState.challenges && typeof snapshot.arenaState.challenges === 'object'
          ? { ...snapshot.arenaState.challenges }
          : {},
    };
  }
  if (Array.isArray(snapshot.notes)) {
    state.notes = [...snapshot.notes];
  }
}
