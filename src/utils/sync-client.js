import { ARENA_SYNC_EVENT, loadArenaState } from './arena-storage';
import {
  clearLegacyLocalStorage,
  getCloudStore,
  hydrateCloudStore,
  resetCloudStore,
  setCloudStoreAuth,
} from './cloud-store';
import { isPureHighlightNote, loadAllNotesIncludingDeleted, NOTES_EVENT } from './notes-storage';
import { loadAllPracticeData } from './practice-storage';
import { getCompletedSlugs, PROGRESS_EVENT } from './progress';

export const AUTH_EVENT = 'gitarena-auth-changed';
export const AUTH_OPEN_EVENT = 'gitarena-auth-open';
export const PRACTICE_SYNC_EVENT = 'gitarena-practice-changed';
export { ARENA_SYNC_EVENT } from './arena-storage';

let currentAuthState = {
  checked: false,
  authenticated: false,
  user: null,
  syncing: false,
  lastSyncedAt: null,
};

let syncTimer = null;
let listenersBound = false;
let isApplyingSnapshot = false;
let localMutationSeq = 0;
let syncInFlight = null;
let lastFocusSyncAt = 0;

export function getAuthState() {
  return currentAuthState;
}

function setAuthState(patch) {
  currentAuthState = { ...currentAuthState, ...patch };
  setCloudStoreAuth(currentAuthState.authenticated);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(AUTH_EVENT, { detail: currentAuthState }));
  }
}

export function updateAuthUser(userPatch) {
  if (!currentAuthState.user) return;
  setAuthState({ user: { ...currentAuthState.user, ...userPatch } });
}

export function openAuthModal(reason = '') {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(AUTH_OPEN_EVENT, { detail: { reason } }));
}

let lastDispatchedNotesJson = '';
let lastDispatchedProgressJson = '';
let lastDispatchedPracticeJson = '';
let lastDispatchedArenaJson = '';

function applyServerSnapshot(snapshot) {
  if (typeof window === 'undefined' || !snapshot) return;
  isApplyingSnapshot = true;
  try {
    hydrateCloudStore(snapshot);
    const activeNotes = (getCloudStore().notes || []).filter(
      (n) => n && !n.deleted && !isPureHighlightNote(n)
    );
    const nextNotesJson = JSON.stringify(activeNotes);
    if (nextNotesJson !== lastDispatchedNotesJson) {
      lastDispatchedNotesJson = nextNotesJson;
      window.dispatchEvent(new CustomEvent(NOTES_EVENT, { detail: activeNotes }));
    }

    const nextProgress = getCloudStore().completedTopics || [];
    const nextProgressJson = JSON.stringify(nextProgress);
    if (nextProgressJson !== lastDispatchedProgressJson) {
      lastDispatchedProgressJson = nextProgressJson;
      window.dispatchEvent(new CustomEvent(PROGRESS_EVENT, { detail: nextProgress }));
    }

    const nextPractice = getCloudStore().practiceByLesson || {};
    const nextPracticeJson = JSON.stringify(nextPractice);
    if (nextPracticeJson !== lastDispatchedPracticeJson) {
      lastDispatchedPracticeJson = nextPracticeJson;
      window.dispatchEvent(new CustomEvent(PRACTICE_SYNC_EVENT, { detail: nextPractice }));
    }

    const nextArena = getCloudStore().arenaState;
    const nextArenaJson = JSON.stringify(nextArena);
    if (nextArenaJson !== lastDispatchedArenaJson) {
      lastDispatchedArenaJson = nextArenaJson;
      window.dispatchEvent(new CustomEvent(ARENA_SYNC_EVENT, { detail: nextArena }));
    }
  } finally {
    isApplyingSnapshot = false;
  }
}

export async function fetchFromCloud() {
  if (typeof window === 'undefined') return null;
  setAuthState({ syncing: true });
  try {
    const res = await fetch('/api/sync', { method: 'GET' });
    if (!res.ok) {
      if (res.status === 401) {
        setAuthState({ checked: true, authenticated: false, user: null, syncing: false });
      } else {
        setAuthState({ syncing: false });
      }
      return null;
    }
    const data = await res.json();
    if (data?.ok) {
      applyServerSnapshot(data);
      setAuthState({
        checked: true,
        authenticated: true,
        user: data.user || currentAuthState.user,
        syncing: false,
        lastSyncedAt: Date.now(),
      });
    } else {
      setAuthState({ syncing: false });
    }
    return data;
  } catch {
    setAuthState({ syncing: false });
    return null;
  }
}

export async function syncWithCloud(syncMode = 'replace') {
  if (typeof window === 'undefined') return null;
  if (syncMode === 'pull') {
    return fetchFromCloud();
  }
  if (!getCloudStore().initialLoaded) {
    return fetchFromCloud();
  }
  if (syncInFlight) {
    try {
      await syncInFlight;
    } catch {
      // Ignore previous error
    }
  }
  const run = async () => {
    const startSeq = localMutationSeq;
    setAuthState({ syncing: true });
    try {
      const removedTopics = [...(getCloudStore().removedTopics || [])];
      const payload = {
        syncMode,
        explicitArenaReset: true,
        notes: loadAllNotesIncludingDeleted(),
        completedTopics: getCompletedSlugs(),
        removedTopics,
        practiceByLesson: loadAllPracticeData().byLesson || {},
        arenaState: loadArenaState(),
      };

      const res = await fetch('/api/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        if (res.status === 401) {
          setAuthState({ authenticated: false, user: null, syncing: false });
        } else {
          setAuthState({ syncing: false });
        }
        return null;
      }

      const data = await res.json();
      if (data?.ok) {
        if (removedTopics.length > 0) {
          const syncedSet = new Set(removedTopics);
          getCloudStore().removedTopics = (getCloudStore().removedTopics || []).filter(
            (s) => !syncedSet.has(s)
          );
        }
        if (localMutationSeq === startSeq) {
          applyServerSnapshot(data);
        } else {
          scheduleBackgroundSync(true);
        }
        setAuthState({
          checked: true,
          authenticated: true,
          user: data.user || currentAuthState.user,
          syncing: false,
          lastSyncedAt: Date.now(),
        });
      } else {
        setAuthState({ syncing: false });
      }
      return data;
    } catch {
      setAuthState({ syncing: false });
      return null;
    }
  };
  syncInFlight = run();
  try {
    return await syncInFlight;
  } finally {
    syncInFlight = null;
  }
}

export function scheduleBackgroundSync(immediate = false) {
  if (typeof window === 'undefined' || isApplyingSnapshot) return;
  localMutationSeq += 1;
  if (!currentAuthState.authenticated) return;
  if (syncTimer) clearTimeout(syncTimer);
  // Coalesce back-to-back synchronous events (e.g. practice + progress) into a single request
  syncTimer = setTimeout(
    () => {
      syncTimer = null;
      syncWithCloud('replace');
    },
    immediate ? 120 : 350
  );
}

if (typeof window !== 'undefined') {
  window.addEventListener('pagehide', () => {
    if (syncTimer && currentAuthState.authenticated && getCloudStore().initialLoaded) {
      clearTimeout(syncTimer);
      syncTimer = null;
      syncWithCloud('replace');
    }
  });
}

export async function initAuthAndSync() {
  if (typeof window === 'undefined') return;
  clearLegacyLocalStorage();
  bindSyncListeners();
  if (currentAuthState.checked) return;

  try {
    const res = await fetch('/api/auth/me');
    if (!res.ok) {
      setAuthState({ checked: true, authenticated: false, user: null });
      return;
    }
    const data = await res.json();
    if (data?.authenticated && data.user) {
      setAuthState({ checked: true, authenticated: true, user: data.user });
      await fetchFromCloud();
    } else {
      setAuthState({ checked: true, authenticated: false, user: null });
    }
  } catch {
    setAuthState({ checked: true, authenticated: false, user: null });
  }
}

export async function logoutAccount() {
  if (typeof window === 'undefined') return;
  try {
    await fetch('/api/auth/logout', { method: 'POST' });
  } catch {
    // Ignore
  }
  resetCloudStore();
  clearLegacyLocalStorage();
  setAuthState({ checked: true, authenticated: false, user: null, syncing: false });
  window.dispatchEvent(new CustomEvent(NOTES_EVENT, { detail: [] }));
  window.dispatchEvent(new CustomEvent(PROGRESS_EVENT, { detail: [] }));
  window.dispatchEvent(new CustomEvent(PRACTICE_SYNC_EVENT, { detail: {} }));
  window.dispatchEvent(
    new CustomEvent(ARENA_SYNC_EVENT, { detail: { version: 1, activeId: null, challenges: {} } })
  );
  if (window.location.pathname.startsWith('/profile')) {
    window.location.href = '/';
  }
}

function bindSyncListeners() {
  if (listenersBound || typeof window === 'undefined') return;
  listenersBound = true;

  window.addEventListener(NOTES_EVENT, () => scheduleBackgroundSync(false));
  window.addEventListener(PROGRESS_EVENT, () => scheduleBackgroundSync(true));
  window.addEventListener(PRACTICE_SYNC_EVENT, () => scheduleBackgroundSync(true));
  window.addEventListener(ARENA_SYNC_EVENT, () => scheduleBackgroundSync(true));
}
