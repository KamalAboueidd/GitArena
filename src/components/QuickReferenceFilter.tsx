import { useMemo, useState } from 'react';
import { Search, Terminal } from 'lucide-react';
import CopyButton from './CopyButton';

interface CategoryItem {
  id: string;
  title: string;
}

interface QuickCommandEntry {
  command: string;
  description: string;
  example: string;
  topicNumber: number;
  topicTitle: string;
  topicSlug: string;
  category: string;
}

interface QuickReferenceFilterProps {
  commands: QuickCommandEntry[];
  categories: CategoryItem[];
}

export default function QuickReferenceFilter({
  commands,
  categories,
}: QuickReferenceFilterProps) {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return commands.filter((cmd) => {
      if (selectedCategory !== 'all' && cmd.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        cmd.command.toLowerCase().includes(q) ||
        cmd.description.toLowerCase().includes(q) ||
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
          padding: '1.1rem',
          marginBottom: '1.75rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            padding: '0.65rem 0.9rem',
            border: '2px solid var(--color-border)',
            borderRadius: '2px',
            backgroundColor: 'var(--color-background)',
          }}
        >
          <Search size={18} strokeWidth={2.5} />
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
              fontSize: '0.95rem',
            }}
          />
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.5rem',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`brutal-btn ${selectedCategory === 'all' ? 'brutal-btn-primary' : ''}`}
              style={{ padding: '0.38rem 0.75rem', fontSize: '0.8rem' }}
            >
              All Categories
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`brutal-btn ${selectedCategory === cat.id ? 'brutal-btn-primary' : ''}`}
                style={{ padding: '0.38rem 0.75rem', fontSize: '0.8rem' }}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Count */}
      <div
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.8rem',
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
            padding: '2.5rem',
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
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '1.15rem',
          }}
        >
          {filtered.map((cmd, idx) => (
            <div
              key={`${cmd.topicSlug}-${cmd.command}-${idx}`}
              className="brutal-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: '1.1rem',
                gap: '0.85rem',
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.5rem',
                    marginBottom: '0.65rem',
                  }}
                >
                  <a
                    href={`/topics/${cmd.topicSlug}`}
                    className="brutal-badge"
                    style={{ textDecoration: 'none' }}
                  >
                    #{String(cmd.topicNumber).padStart(2, '0')} {cmd.topicTitle}
                  </a>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.65rem 0.8rem',
                    backgroundColor: 'var(--color-code-bg)',
                    color: 'var(--color-code-fg)',
                    border: '2px solid var(--color-border)',
                    borderRadius: '2px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.88rem',
                    fontWeight: 700,
                    overflowX: 'auto',
                  }}
                >
                  <Terminal size={15} strokeWidth={2.5} style={{ flexShrink: 0, color: 'var(--color-accent-secondary)' }} />
                  <code style={{ whiteSpace: 'nowrap' }}>{cmd.command}</code>
                </div>

                <p
                  style={{
                    marginTop: '0.65rem',
                    fontSize: '0.9rem',
                    color: 'var(--color-foreground)',
                  }}
                >
                  {cmd.description}
                </p>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                  paddingTop: '0.65rem',
                  borderTop: '2px dashed color-mix(in srgb, var(--color-border) 25%, transparent)',
                }}
              >
                <code
                  style={{
                    fontSize: '0.78rem',
                    color: 'var(--color-muted)',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  Ex: {cmd.example}
                </code>
                <CopyButton text={cmd.command} compact />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
