import { getCloudStore } from './cloud-store';
import { AUTH_OPEN_EVENT } from './sync-client';

export const PROGRESS_STORAGE_KEY = 'gitcamp-completed-topics';
export const PROGRESS_EVENT = 'gitcamp-progress-changed';

function promptSignIn(reason) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(AUTH_OPEN_EVENT, { detail: { reason } }));
}

export function getCompletedSlugs() {
  return getCloudStore().completedTopics;
}

export function toggleTopicCompleted(slug) {
  const store = getCloudStore();
  if (!store.authenticated) {
    promptSignIn('سجل دخول بحسابك عشان تحفظ الدروس المكتملة في قاعدة البيانات.');
    return store.completedTopics;
  }
  const exists = store.completedTopics.includes(slug);
  const next = exists
    ? store.completedTopics.filter((s) => s !== slug)
    : [...store.completedTopics, slug];
  store.completedTopics = next;
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(PROGRESS_EVENT, { detail: next }));
  }
  return next;
}

export function markTopicCompleted(slug) {
  const store = getCloudStore();
  if (!store.authenticated) return store.completedTopics;
  if (store.completedTopics.includes(slug)) return store.completedTopics;
  const next = [...store.completedTopics, slug];
  store.completedTopics = next;
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(PROGRESS_EVENT, { detail: next }));
  }
  return next;
}

export function unmarkTopicCompleted(slug) {
  const store = getCloudStore();
  if (!store.authenticated) return store.completedTopics;
  if (!store.completedTopics.includes(slug)) return store.completedTopics;
  const next = store.completedTopics.filter((s) => s !== slug);
  store.completedTopics = next;
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(PROGRESS_EVENT, { detail: next }));
  }
  return next;
}
