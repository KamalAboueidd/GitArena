import { useEffect, useMemo, useState } from 'react';
import { Search, Star, Trash2, X } from 'lucide-react';
import CopyButton from './CopyButton';
import {
  loadStarredCommands,
  saveStarredCommands,
  STARRED_OPEN_EVENT,
  toggleStarredCommand,
} from '../utils/starred-commands';

export default function QuickReferenceFilter({ commands, categories }) {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [starred, setStarred] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    setStarred(loadStarredCommands());
    const onOpen = () => setDrawerOpen(true);
    window.addEventListener(STARRED_OPEN_EVENT, onOpen);
    return () => window.removeEventListener(STARRED_OPEN_EVENT, onOpen);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && drawerOpen) setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return commands.filter((cmd) => {
      if (selectedCategory !== 'all' && cmd.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        cmd.command.toLowerCase().includes(q) ||
        cmd.description.toLowerCase().includes(q) ||
        (cmd.descriptionAr && cmd.descriptionAr.toLowerCase().includes(q)) ||
        cmd.topicTitle.toLowerCase().includes(q)
      );
    });
  }, [commands, query, selectedCategory]);

  const starredEntries = useMemo(() => {
    const seen = new Set();
    return commands.filter((c) => {
      if (!starred.includes(c.command) || seen.has(c.command)) return false;
      seen.add(c.command);
      return true;
    });
  }, [commands, starred]);

  const handleToggleStar = (commandStr) => {
    setStarred(toggleStarredCommand(commandStr));
  };

  const handleClearStarred = () => {
    saveStarredCommands([]);
    setStarred([]);
  };

  const allStarredText = starredEntries.map((c) => c.command).join('\n');

  return (
    <div>
      {/* Filter Controls + Starred Drawer Trigger */}
      <div
        className="brutal-card"
        style={{
          padding: '1rem 1.1rem',
          marginBottom: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.85rem',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.65rem',
            padding: '0.6rem 0.85rem',
            border: '2px solid var(--color-border)',
            borderRadius: '3px',
            backgroundColor: 'var(--color-background)',
          }}
        >
          <Search size={17} strokeWidth={2.5} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter commands by name or purpose (e.g. switch, stash, remote, revert)..."
            style={{
              flex: 1,
              minWidth: 0,
              border: 'none',
              outline: 'none',
              background: 'transparent',
              color: 'var(--color-foreground)',
              fontFamily: 'var(--font-body)',
              fontSize: '0.94rem',
            }}
          />
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`brutal-btn ${selectedCategory === 'all' ? 'brutal-btn-primary' : ''}`}
            style={{ padding: '0.35rem 0.72rem', fontSize: '0.8rem' }}
          >
            All Categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`brutal-btn ${selectedCategory === cat.id ? 'brutal-btn-primary' : ''}`}
              style={{ padding: '0.35rem 0.72rem', fontSize: '0.8rem' }}
            >
              {cat.title}
            </button>
          ))}
        </div>
      </div>

      {/* Count */}
      <div
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.78rem',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
          color: 'var(--color-muted)',
          marginBottom: '1rem',
        }}
      >
        Showing {filtered.length} of {commands.length} Commands
      </div>

      {/* Command Grid */}
      {filtered.length === 0 ? (
        <div
          className="brutal-card"
          style={{
            padding: '2.25rem',
            textAlign: 'center',
            fontFamily: 'var(--font-mono)',
            color: 'var(--color-muted)',
          }}
        >
          No commands match your filters. Try clearing the search box.
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(265px, 1fr))',
            gap: '0.95rem',
          }}
        >
          {filtered.map((cmd, idx) => {
            const isStarred = starred.includes(cmd.command);
            return (
              <div
                key={`${cmd.topicSlug}-${cmd.command}-${idx}`}
                className="brutal-card-interactive"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  padding: '0.95rem 1rem',
                  gap: '0.65rem',
                  minWidth: 0,
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <div
                    style={{
                      paddingBottom: '0.5rem',
                      borderBottom: '2px solid var(--color-surface-alt)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.45rem',
                    }}
                  >
                    <div style={{ overflowX: 'auto', minWidth: 0, flex: 1 }}>
                      <code
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontWeight: 800,
                          fontSize: '0.9rem',
                          color: 'var(--color-accent-primary)',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {cmd.command}
                      </code>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexShrink: 0 }}>
                      {cmd.destructive && (
                        <span
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.62rem',
                            fontWeight: 800,
                            padding: '0.1rem 0.32rem',
                            border: '1.5px solid var(--color-border)',
                            backgroundColor: 'var(--color-warning-bg)',
                            color: 'var(--color-foreground)',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          DESTRUCTIVE
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => handleToggleStar(cmd.command)}
                        aria-label={isStarred ? `Remove ${cmd.command} from starred` : `Star ${cmd.command}`}
                        aria-pressed={isStarred}
                        title={isStarred ? 'إزالة من المفضلة' : 'حفظ في المفضلة'}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          width: '28px',
                          height: '28px',
                          border: '2px solid var(--color-border)',
                          borderRadius: '2px',
                          backgroundColor: isStarred
                            ? 'var(--color-accent-secondary)'
                            : 'var(--color-background)',
                          color: 'var(--color-foreground)',
                          cursor: 'pointer',
                        }}
                      >
                        <Star
                          size={14}
                          strokeWidth={2.5}
                          fill={isStarred ? 'currentColor' : 'none'}
                        />
                      </button>
                    </div>
                  </div>

                  <p
                    className={cmd.descriptionAr ? 'rtl-text' : ''}
                    style={{
                      marginTop: '0.6rem',
                      fontSize: '0.9rem',
                      lineHeight: 1.6,
                      color: 'var(--color-foreground)',
                    }}
                  >
                    {cmd.descriptionAr || cmd.description}
                  </p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  <div
                    style={{
                      padding: '0.35rem 0.55rem',
                      backgroundColor: 'var(--color-background)',
                      border: '1.5px solid var(--color-border)',
                      borderRadius: '2px',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      color: 'var(--color-muted)',
                      overflowX: 'auto',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    <code>$ {cmd.example}</code>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                    }}
                  >
                    <a
                      href={`/topics/${cmd.topicSlug}`}
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        color: 'var(--color-muted)',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                      title={cmd.topicTitle}
                    >
                      #{String(cmd.topicNumber).padStart(2, '0')} {cmd.topicTitle}
                    </a>
                    <CopyButton text={cmd.command} label="نسخ الأمر" compact />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Slide-over Starred Commands Drawer (Cart-style) */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Starred Commands Drawer"
          onClick={() => setDrawerOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 120,
            backgroundColor: 'rgba(20, 20, 20, 0.55)',
            display: 'flex',
            justifyContent: 'flex-end',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '430px',
              height: '100%',
              backgroundColor: 'var(--color-background)',
              borderLeft: '2.5px solid var(--color-border)',
              display: 'flex',
              flexDirection: 'column',
              overscrollBehavior: 'contain',
            }}
          >
            {/* Drawer Header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '1rem 1.15rem',
                backgroundColor: 'var(--color-surface)',
                borderBottom: '2.5px solid var(--color-border)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                <Star
                  size={19}
                  strokeWidth={2.5}
                  fill="var(--color-accent-secondary)"
                />
                <span
                  className="rtl-text"
                  style={{
                    fontFamily: 'var(--font-arabic)',
                    fontWeight: 800,
                    fontSize: '1.08rem',
                  }}
                >
                  الأوامر المفضلة ({starredEntries.length})
                </span>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close starred commands drawer"
                className="brutal-btn"
                style={{ padding: '0.35rem' }}
              >
                <X size={16} strokeWidth={2.5} />
              </button>
            </div>

            {/* Drawer Body */}
            <div
              style={{
                flex: 1,
                overflowY: 'auto',
                padding: '1rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem',
              }}
            >
              {starredEntries.length === 0 ? (
                <div
                  className="brutal-card rtl-text"
                  style={{
                    padding: '2rem 1.25rem',
                    textAlign: 'center',
                    color: 'var(--color-muted)',
                  }}
                >
                  لسه ما حفظتش أي أوامر! دوس على النجمة (★) جنب أي أمر بتستخدمه كتير عشان يتجمع هنا.
                </div>
              ) : (
                starredEntries.map((cmd) => (
                  <div
                    key={cmd.command}
                    className="brutal-card-sm"
                    style={{
                      padding: '0.85rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.55rem',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.5rem',
                      }}
                    >
                      <code
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontWeight: 800,
                          fontSize: '0.88rem',
                          color: 'var(--color-accent-primary)',
                          overflowX: 'auto',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {cmd.command}
                      </code>
                      <button
                        type="button"
                        onClick={() => handleToggleStar(cmd.command)}
                        aria-label={`Remove ${cmd.command}`}
                        style={{
                          padding: '0.2rem',
                          color: 'var(--color-muted)',
                          cursor: 'pointer',
                        }}
                      >
                        <Trash2 size={15} strokeWidth={2.25} />
                      </button>
                    </div>

                    <p
                      className={cmd.descriptionAr ? 'rtl-text' : ''}
                      style={{ fontSize: '0.85rem', color: 'var(--color-foreground)' }}
                    >
                      {cmd.descriptionAr || cmd.description}
                    </p>

                    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                      <CopyButton text={cmd.command} label="نسخ" compact />
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Drawer Footer */}
            {starredEntries.length > 0 && (
              <div
                style={{
                  padding: '0.95rem 1.15rem',
                  backgroundColor: 'var(--color-surface)',
                  borderTop: '2.5px solid var(--color-border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                }}
              >
                <button
                  type="button"
                  onClick={handleClearStarred}
                  className="brutal-btn rtl-text"
                  style={{ fontSize: '0.82rem', padding: '0.5rem 0.85rem' }}
                >
                  مسح الكل
                </button>
                <CopyButton text={allStarredText} label="نسخ كل المفضلة" />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
