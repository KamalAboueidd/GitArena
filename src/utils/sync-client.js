import { ARENA_STORAGE_KEY, loadArenaState } from './arena-storage';
import {
  loadAllNotesIncludingDeleted,
  NOTES_EVENT,
  replaceAllNotes,
} from './notes-storage';
import { loadAllPracticeData, PRACTICE_STORAGE_KEY } from './practice-storage';
import { getCompletedSlugs, PROGRESS_EVENT, PROGRESS_STORAGE_KEY } from './progress';

export const AUTH_EVENT = 'gitarena-auth-changed';
export const AUTH_OPEN_EVENT = 'gitarena-auth-open';
export const PRACTICE_SYNC_EVENT = 'gitarena-practice-changed';
export const ARENA_SYNC_EVENT = 'gitarena-arena-changed';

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

function applyServerSnapshot(snapshot) {
  if (typeof window === 'undefined' || !snapshot) return;
  isApplyingSnapshot = true;
  try {
    if (Array.isArray(snapshot.notes)) {
      replaceAllNotes(snapshot.notes);
    }

    if (Array.isArray(snapshot.completedTopics)) {
      try {
        localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(snapshot.completedTopics));
        window.dispatchEvent(new CustomEvent(PROGRESS_EVENT, { detail: snapshot.completedTopics }));
      } catch {
        // Ignore storage errors
      }
    }

    if (snapshot.practiceByLesson && typeof snapshot.practiceByLesson === 'object') {
      try {
        localStorage.setItem(
          PRACTICE_STORAGE_KEY,
          JSON.stringify({ version: 1, byLesson: snapshot.practiceByLesson })
        );
        window.dispatchEvent(new CustomEvent(PRACTICE_SYNC_EVENT, { detail: snapshot.practiceByLesson }));
      } catch {
        // Ignore storage errors
      }
    }

    if (snapshot.arenaState && typeof snapshot.arenaState === 'object') {
      try {
        localStorage.setItem(ARENA_STORAGE_KEY, JSON.stringify(snapshot.arenaState));
        window.dispatchEvent(new CustomEvent(ARENA_SYNC_EVENT, { detail: snapshot.arenaState }));
      } catch {
        // Ignore storage errors
      }
    }
  } finally {
    isApplyingSnapshot = false;
  }
}

export async function syncWithCloud(syncMode = 'merge') {
  if (typeof window === 'undefined') return null;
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
      const payload = {
        syncMode,
        notes: loadAllNotesIncludingDeleted(),
        completedTopics: getCompletedSlugs(),
        practiceByLesson: loadAllPracticeData().byLesson || {},
        arenaState: loadArenaState(),
      };

      const res = await fetch('/api/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        keepalive: true,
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
        if (localMutationSeq === startSeq) {
          applyServerSnapshot(data);
        } else {
          // Local state mutated while request was in flight; push newer local state safely via merge
          setTimeout(() => syncWithCloud('merge'), 80);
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

export function scheduleBackgroundSync(immediate = false, mode = 'merge') {
  if (typeof window === 'undefined' || isApplyingSnapshot) return;
  localMutationSeq += 1;
  if (!currentAuthState.authenticated) return;
  if (syncTimer) clearTimeout(syncTimer);
  if (immediate) {
    syncWithCloud(mode);
    return;
  }
  syncTimer = setTimeout(() => {
    syncWithCloud(mode);
  }, 400);
}

export async function initAuthAndSync() {
  if (typeof window === 'undefined') return;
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
      await syncWithCloud('merge');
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
  setAuthState({ checked: true, authenticated: false, user: null, syncing: false });
  if (window.location.pathname.startsWith('/profile')) {
    window.location.href = '/';
  }
}

function bindSyncListeners() {
  if (listenersBound || typeof window === 'undefined') return;
  listenersBound = true;

  window.addEventListener(NOTES_EVENT, () => scheduleBackgroundSync(false, 'merge'));
  window.addEventListener(PROGRESS_EVENT, () => scheduleBackgroundSync(true, 'merge'));
  window.addEventListener(PRACTICE_SYNC_EVENT, () => scheduleBackgroundSync(true, 'merge'));
  window.addEventListener(ARENA_SYNC_EVENT, () => scheduleBackgroundSync(true, 'merge'));

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && currentAuthState.authenticated) {
      const now = Date.now();
      if (now - lastFocusSyncAt > 10000) {
        lastFocusSyncAt = now;
        syncWithCloud('merge');
      }
    }
  });
}
