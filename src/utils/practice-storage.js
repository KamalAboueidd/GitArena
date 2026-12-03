export const PRACTICE_STORAGE_KEY = 'gitcamp-practice-lab-v1';
export const PRACTICE_SCHEMA_VERSION = 1;
const PRACTICE_SYNC_EVENT = 'gitarena-practice-changed';

function createEmptyStore() {
  return {
    version: PRACTICE_SCHEMA_VERSION,
    byLesson: {},
  };
}

export function loadAllPracticeData() {
  if (typeof window === 'undefined') return createEmptyStore();
  try {
    const raw = localStorage.getItem(PRACTICE_STORAGE_KEY);
    if (!raw) return createEmptyStore();
    const parsed = JSON.parse(raw);
    if (!parsed || parsed.version !== PRACTICE_SCHEMA_VERSION || typeof parsed.byLesson !== 'object') {
      return createEmptyStore();
    }
    return parsed;
  } catch {
    return createEmptyStore();
  }
}

function saveAllPracticeData(store) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(PRACTICE_STORAGE_KEY, JSON.stringify(store));
    window.dispatchEvent(new CustomEvent(PRACTICE_SYNC_EVENT, { detail: store.byLesson }));
  } catch {
    // Ignore quota/private-mode storage errors cleanly
  }
}

export function loadLessonPractice(slug) {
  const store = loadAllPracticeData();
  const lesson = store.byLesson[slug];
  if (!lesson) {
    return {
      activeIndex: 0,
      answers: {},
      completed: false,
    };
  }
  return {
    activeIndex: typeof lesson.activeIndex === 'number' ? lesson.activeIndex : 0,
    answers: lesson.answers && typeof lesson.answers === 'object' ? lesson.answers : {},
    completed: Boolean(lesson.completed),
  };
}

export function saveLessonPractice(slug, lessonState) {
  const store = loadAllPracticeData();
  store.byLesson[slug] = {
    activeIndex: lessonState.activeIndex ?? 0,
    answers: lessonState.answers ?? {},
    completed: Boolean(lessonState.completed),
    updatedAt: Date.now(),
  };
  saveAllPracticeData(store);
}

export function resetLessonPractice(slug) {
  const store = loadAllPracticeData();
  delete store.byLesson[slug];
  saveAllPracticeData(store);
  return {
    activeIndex: 0,
    answers: {},
    completed: false,
  };
}

export function resetAllPractice() {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(PRACTICE_STORAGE_KEY);
  } catch {
    // Ignore errors
  }
}
