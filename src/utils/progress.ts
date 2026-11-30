export const PROGRESS_STORAGE_KEY = 'gitcamp-completed-topics';
export const PROGRESS_EVENT = 'gitcamp-progress-changed';

export function getCompletedSlugs(): string[] {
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

export function toggleTopicCompleted(slug: string): string[] {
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
