import { getCloudStore } from './cloud-store';
import { AUTH_OPEN_EVENT } from './sync-client';

export const PROGRESS_STORAGE_KEY = 'gitcamp-completed-topics';
export const PROGRESS_EVENT = 'gitcamp-progress-changed';
export const MIN_PASS_CORRECT = 5; // Strictly > half of 8 questions

function promptSignIn(reason) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(AUTH_OPEN_EVENT, { detail: { reason } }));
}

export function getTopicQuizScore(slug) {
  const store = getCloudStore();
  const lessonState = store.practiceByLesson?.[slug];
  const answers = lessonState?.answers || {};
  let correctCount = 0;
  for (const entry of Object.values(answers)) {
    if (entry && entry.isCorrect) correctCount += 1;
  }
  const total = Math.max(8, Object.keys(answers).length);
  return {
    correctCount,
    total,
    passed: correctCount * 2 > total,
  };
}

export function hasPassedTopicQuiz(slug) {
  return getTopicQuizScore(slug).passed;
}

function showCompletionRuleToast(correctCount, total) {
  if (typeof document === 'undefined') return;
  const existing = document.getElementById('ga-rule-toast');
  if (existing) existing.remove();

  const minNeeded = Math.floor(total / 2) + 1;
  const toast = document.createElement('div');
  toast.id = 'ga-rule-toast';
  toast.setAttribute('role', 'alert');
  toast.dir = 'rtl';
  toast.style.cssText = [
    'position: fixed',
    'bottom: 5rem',
    'left: 50%',
    'transform: translateX(-50%)',
    'z-index: 9999',
    'max-width: min(92vw, 460px)',
    'padding: 0.85rem 1.15rem',
    'background: #111111',
    'color: #FFFFFF',
    'border: 2.5px solid #FF5A36',
    'box-shadow: 5px 5px 0px #FF5A36',
    'font-family: Cairo, sans-serif',
    'font-size: 0.9rem',
    'font-weight: 700',
    'text-align: center',
    'line-height: 1.5',
  ].join(';');
  toast.textContent = `لازم تحل أسئلة الدرس وتجيب أعلى من النص (${minNeeded}/${total} على الأقل) عشان الدرس يتحسب مكتمل. نتيجتك الحالية: ${correctCount}/${total}`;
  document.body.appendChild(toast);

  const lab = document.querySelector('.pl-section');
  if (lab) {
    lab.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  setTimeout(() => {
    toast.remove();
  }, 4200);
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
  if (!exists) {
    const { passed, correctCount, total } = getTopicQuizScore(slug);
    if (!passed) {
      showCompletionRuleToast(correctCount, total);
      return store.completedTopics;
    }
  }
  const next = exists
    ? store.completedTopics.filter((s) => s !== slug)
    : [...store.completedTopics, slug];
  store.completedTopics = next;
  if (exists) {
    if (!store.removedTopics.includes(slug)) store.removedTopics.push(slug);
  } else {
    store.removedTopics = (store.removedTopics || []).filter((s) => s !== slug);
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(PROGRESS_EVENT, { detail: next }));
  }
  return next;
}

export function markTopicCompleted(slug) {
  const store = getCloudStore();
  if (!store.authenticated) return store.completedTopics;
  if (!hasPassedTopicQuiz(slug)) return store.completedTopics;
  if (store.completedTopics.includes(slug)) return store.completedTopics;
  const next = [...store.completedTopics, slug];
  store.completedTopics = next;
  store.removedTopics = (store.removedTopics || []).filter((s) => s !== slug);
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
  if (!store.removedTopics.includes(slug)) store.removedTopics.push(slug);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(PROGRESS_EVENT, { detail: next }));
  }
  return next;
}
