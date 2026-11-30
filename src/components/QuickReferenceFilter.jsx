import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import CopyButton from './CopyButton';

export default function QuickReferenceFilter({ commands, categories }) {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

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

  return (
    <div>
      {/* Filter Controls */}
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
          {filtered.map((cmd, idx) => (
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
                    overflowX: 'auto',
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
                      fontSize: '0.9rem',
                      color: 'var(--color-accent-primary)',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {cmd.command}
                  </code>
                  {cmd.destructive && (
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.65rem',
                        fontWeight: 800,
                        padding: '0.12rem 0.35rem',
                        border: '1.5px solid var(--color-border)',
                        backgroundColor: 'var(--color-warning-bg)',
                        color: 'var(--color-foreground)',
                        whiteSpace: 'nowrap',
                        flexShrink: 0,
                      }}
                    >
                      DESTRUCTIVE
                    </span>
                  )}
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
          ))}
        </div>
      )}
    </div>
  );
}
