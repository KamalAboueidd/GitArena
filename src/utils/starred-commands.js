export const STARRED_STORAGE_KEY = 'gitcamp-starred-commands-v1';
export const STARRED_EVENT = 'gitcamp-starred-changed';
export const STARRED_OPEN_EVENT = 'gitcamp-open-starred';

export function loadStarredCommands() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STARRED_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveStarredCommands(list) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STARRED_STORAGE_KEY, JSON.stringify(list));
    window.dispatchEvent(new CustomEvent(STARRED_EVENT, { detail: list }));
  } catch {
    // Ignore storage errors
  }
}

export function toggleStarredCommand(commandStr) {
  const current = loadStarredCommands();
  const exists = current.includes(commandStr);
  const next = exists
    ? current.filter((c) => c !== commandStr)
    : [...current, commandStr];
  saveStarredCommands(next);
  return next;
}
