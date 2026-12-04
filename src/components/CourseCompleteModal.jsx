import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, Award, Sparkles, X } from 'lucide-react';
import { getCompletedSlugs, PROGRESS_EVENT } from '../utils/progress';

const CELEBRATED_KEY = 'gitarena-course-complete-prompted-v1';

export default function CourseCompleteModal({ totalTopics = 18 }) {
  const [open, setOpen] = useState(false);
  const prevCountRef = useRef(null);

  useEffect(() => {
    prevCountRef.current = getCompletedSlugs().length;

    const onProgress = (e) => {
      const slugs = Array.isArray(e.detail) ? e.detail : getCompletedSlugs();
      const prevCount = prevCountRef.current ?? 0;
      prevCountRef.current = slugs.length;

      if (prevCount < totalTopics && slugs.length >= totalTopics) {
        const alreadyPrompted = sessionStorage.getItem(CELEBRATED_KEY);
        if (!alreadyPrompted && !window.location.pathname.startsWith('/certificate')) {
          sessionStorage.setItem(CELEBRATED_KEY, '1');
          setOpen(true);
        }
      }
    };

    window.addEventListener(PROGRESS_EVENT, onProgress);
    return () => window.removeEventListener(PROGRESS_EVENT, onProgress);
  }, [totalTopics]);

  useEffect(() => {
    if (!open) return undefined;
    document.body.classList.add('ga-modal-open');
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('ga-modal-open');
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="ga-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Course Completed — Claim Your Certificate"
      onClick={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
    >
      <div className="brutal-card cert-complete-modal">
        <div className="ga-modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Sparkles size={18} strokeWidth={2.5} style={{ color: 'var(--color-accent-primary)' }} />
            <span>Course Complete!</span>
          </div>
          <button
            type="button"
            className="ga-icon-close"
            onClick={() => setOpen(false)}
            aria-label="Close modal"
          >
            <X size={17} strokeWidth={2.5} />
          </button>
        </div>

        <div className="cert-complete-body">
          <div className="cert-complete-trophy">
            <Award size={36} strokeWidth={2.4} />
          </div>
          <h2 className="rtl-text">ألف مبروك! خلّصت كورس Git &amp; GitHub بالكامل 🎉</h2>
          <p className="rtl-text">
            أتممت جميع الدروس الـ {totalTopics} بنجاح. دلوقتي تقدر تنتقل لصفحة استلام الشهادة وتكتب اسمك اللي تحب يظهر عليها.
          </p>

          <div className="cert-complete-actions">
            <a href="/certificate" className="brutal-btn brutal-btn-primary">
              <span>انتقل لصفحة استلام الشهادة</span>
              <ArrowRight size={16} strokeWidth={2.5} />
            </a>
            <button
              type="button"
              className="brutal-btn brutal-btn-secondary"
              onClick={() => setOpen(false)}
            >
              بعدين
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
