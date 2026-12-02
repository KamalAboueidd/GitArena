import { useEffect, useState } from 'react';
import { BookOpen, Check, CheckCircle2, ChevronDown, ChevronUp, Circle, GitBranch } from 'lucide-react';
import { getCompletedSlugs, PROGRESS_EVENT, toggleTopicCompleted } from '../utils/progress';

export default function LearningSidebar({ categories, topics, currentSlug }) {
  const [completedSlugs, setCompletedSlugs] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const currentTopic = topics.find((t) => t.slug === currentSlug);
  const [openCategories, setOpenCategories] = useState(() => {
    const initial = {};
    for (const cat of categories) {
      initial[cat.id] = currentTopic ? cat.id === currentTopic.category || cat.order <= 2 : true;
    }
    return initial;
  });

  useEffect(() => {
    setCompletedSlugs(getCompletedSlugs());
    const onProgress = (e) => {
      setCompletedSlugs(Array.isArray(e.detail) ? e.detail : getCompletedSlugs());
    };
    window.addEventListener(PROGRESS_EVENT, onProgress);

    const toggleBtn = document.getElementById('mobile-sidebar-toggle');
    const handleToggleClick = () => setDrawerOpen((prev) => !prev);
    toggleBtn?.addEventListener('click', handleToggleClick);

    return () => {
      window.removeEventListener(PROGRESS_EVENT, onProgress);
      toggleBtn?.removeEventListener('click', handleToggleClick);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  const toggleCategory = (id) => {
    setOpenCategories((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const pct =
    topics.length > 0 ? Math.round((completedSlugs.length / topics.length) * 100) : 0;

  return (
    <>
      {drawerOpen && (
        <div
          className="ls-backdrop"
          onClick={() => setDrawerOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={`ls-aside ${drawerOpen ? 'is-open' : ''}`}
        aria-label="Git & GitHub Learning Path"
      >
        <div className="brutal-card ls-card">
          {/* Header + Progress Bar */}
          <div className="ls-header">
            <div className="ls-title-row">
              <span className="ls-icon-box" aria-hidden="true">
                <BookOpen size={18} strokeWidth={2.5} />
              </span>
              <div>
                <div className="ls-title">Git &amp; GitHub Learning Path</div>
                <div className="ls-subtitle">Learn step by step, at your own pace.</div>
              </div>
            </div>

            <div className="ls-progress-wrap">
              <div className="ls-progress-track">
                <div className="ls-progress-fill" style={{ width: `${pct}%` }} />
              </div>
              <span className="ls-progress-pct">
                {completedSlugs.length}/{topics.length} ({pct}%)
              </span>
            </div>

            <button
              type="button"
              onClick={() => toggleTopicCompleted(currentSlug)}
              className={`brutal-btn ls-mobile-complete-btn ${
                completedSlugs.includes(currentSlug)
                  ? 'brutal-btn-secondary'
                  : 'brutal-btn-primary'
              }`}
            >
              {completedSlugs.includes(currentSlug) ? (
                <>
                  <CheckCircle2 size={15} strokeWidth={2.5} />
                  <span>Completed</span>
                </>
              ) : (
                <>
                  <Circle size={15} strokeWidth={2.5} />
                  <span>Mark as Studied</span>
                </>
              )}
            </button>
          </div>

          {/* Collapsible Categories */}
          <nav className="ls-nav">
            {categories.map((cat) => {
              const catTopics = topics.filter((t) => t.category === cat.id);
              const isOpen = openCategories[cat.id] ?? true;

              return (
                <div key={cat.id} className="ls-cat-group">
                  <button
                    type="button"
                    className="ls-cat-btn"
                    onClick={() => toggleCategory(cat.id)}
                    aria-expanded={isOpen}
                  >
                    <span>{cat.title}</span>
                    {isOpen ? (
                      <ChevronUp size={16} strokeWidth={2.5} />
                    ) : (
                      <ChevronDown size={16} strokeWidth={2.5} />
                    )}
                  </button>

                  {isOpen && (
                    <ul className="ls-topic-list">
                      {catTopics.map((topic) => {
                        const isActive = topic.slug === currentSlug;
                        const isDone = completedSlugs.includes(topic.slug);

                        return (
                          <li key={topic.slug}>
                            <a
                              href={`/topics/${topic.slug}`}
                              className={`ls-topic-link ${isActive ? 'is-active' : ''}`}
                              onClick={() => setDrawerOpen(false)}
                            >
                              <span
                                className={`ls-dot ${isDone ? 'is-done' : ''} ${
                                  isActive ? 'is-active-dot' : ''
                                }`}
                                aria-hidden="true"
                              >
                                {isDone && <Check size={10} strokeWidth={3.5} />}
                              </span>
                              <span className="ls-topic-name">{topic.title}</span>
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Keep Coding! + GitArena Link */}
          <div className="ls-footer-doodle" style={{ flexDirection: 'column', gap: '0.65rem', alignItems: 'center' }}>
            <a
              href="/arena"
              className="brutal-btn brutal-btn-secondary"
              style={{ width: '100%', fontSize: '0.8rem', padding: '0.45rem 0.7rem' }}
            >
              GitArena (36 Challenges) →
            </a>
            <div className="ls-keep-coding">
              <span className="ls-keep-icon">
                <GitBranch size={18} strokeWidth={2.5} />
              </span>
              <span>Keep Coding!</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
