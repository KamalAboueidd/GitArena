import { getCloudStore } from './cloud-store';

export const PRACTICE_STORAGE_KEY = 'gitcamp-practice-lab-v1';
export const PRACTICE_SCHEMA_VERSION = 1;
const PRACTICE_SYNC_EVENT = 'gitarena-practice-changed';

export function loadAllPracticeData() {
  return {
    version: PRACTICE_SCHEMA_VERSION,
    byLesson: getCloudStore().practiceByLesson || {},
  };
}

function emitPracticeUpdate() {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent(PRACTICE_SYNC_EVENT, { detail: getCloudStore().practiceByLesson })
  );
}

export function loadLessonPractice(slug) {
  const lesson = getCloudStore().practiceByLesson?.[slug];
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
  const store = getCloudStore();
  if (!store.authenticated) return;
  store.practiceByLesson = {
    ...store.practiceByLesson,
    [slug]: {
      activeIndex: lessonState.activeIndex ?? 0,
      answers: lessonState.answers ?? {},
      completed: Boolean(lessonState.completed),
      updatedAt: Date.now(),
    },
  };
  emitPracticeUpdate();
}

export function resetLessonPractice(slug) {
  const store = getCloudStore();
  if (!store.authenticated) {
    return { activeIndex: 0, answers: {}, completed: false };
  }
  store.practiceByLesson = {
    ...store.practiceByLesson,
    [slug]: {
      activeIndex: 0,
      answers: {},
      completed: false,
      updatedAt: Date.now(),
    },
  };
  emitPracticeUpdate();
  return { activeIndex: 0, answers: {}, completed: false };
}

export function resetAllPractice() {
  const store = getCloudStore();
  if (!store.authenticated) return;
  store.practiceByLesson = {};
  emitPracticeUpdate();
}
