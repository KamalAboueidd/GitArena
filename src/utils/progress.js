export const PROGRESS_STORAGE_KEY = 'gitcamp-completed-topics';
export const PROGRESS_EVENT = 'gitcamp-progress-changed';

export function getCompletedSlugs() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function toggleTopicCompleted(slug) {
  const current = getCompletedSlugs();
  const exists = current.includes(slug);
  const next = exists ? current.filter((s) => s !== slug) : [...current, slug];
  try {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent(PROGRESS_EVENT, { detail: next }));
  } catch {
    // Ignore storage errors
  }
  return next;
}

export function markTopicCompleted(slug) {
  const current = getCompletedSlugs();
  if (current.includes(slug)) return current;
  const next = [...current, slug];
  try {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent(PROGRESS_EVENT, { detail: next }));
  } catch {
    // Ignore storage errors
  }
  return next;
}

export function unmarkTopicCompleted(slug) {
  const current = getCompletedSlugs();
  if (!current.includes(slug)) return current;
  const next = current.filter((s) => s !== slug);
  try {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent(PROGRESS_EVENT, { detail: next }));
  } catch {
    // Ignore storage errors
  }
  return next;
}
