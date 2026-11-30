import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, BookOpen, Search, Terminal, X } from 'lucide-react';

export interface SearchableTopic {
  number: number;
  slug: string;
  title: string;
  summary: string;
  difficulty: string;
}

export interface SearchableCommand {
  command: string;
  description: string;
  topicSlug: string;
  topicTitle: string;
  topicNumber: number;
}

interface SearchModalProps {
  topics: SearchableTopic[];
  commands: SearchableCommand[];
}

interface SearchResult {
  kind: 'topic' | 'command';
  title: string;
  subtitle: string;
  href: string;
  badge: string;
}

export default function SearchModal({ topics, commands }: SearchModalProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (
        e.key === '/' &&
        !open &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        setOpen(true);
      } else if (e.key === 'Escape' && open) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const results = useMemo<SearchResult[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return topics.slice(0, 6).map((t) => ({
        kind: 'topic',
        title: `${String(t.number).padStart(2, '0')}. ${t.title}`,
        subtitle: t.summary,
        href: `/topics/${t.slug}`,
        badge: t.difficulty,
      }));
    }

    const matchedCommands: SearchResult[] = commands
      .filter(
        (c) =>
          c.command.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q)
      )
      .slice(0, 6)
      .map((c) => ({
        kind: 'command',
        title: c.command,
        subtitle: `${c.description} · Topic ${c.topicNumber}: ${c.topicTitle}`,
        href: `/topics/${c.topicSlug}#commands`,
        badge: 'COMMAND',
      }));

    const matchedTopics: SearchResult[] = topics
      .filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.summary.toLowerCase().includes(q) ||
          String(t.number) === q
      )
      .slice(0, 6)
      .map((t) => ({
        kind: 'topic',
        title: `${String(t.number).padStart(2, '0')}. ${t.title}`,
        subtitle: t.summary,
        href: `/topics/${t.slug}`,
        badge: t.difficulty,
      }));

    return [...matchedCommands, ...matchedTopics].slice(0, 10);
  }, [query, topics, commands]);

  useEffect(() => {
    setActiveIndex(0);
  }, [results.length]);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (results.length > 0 ? (prev + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) =>
        results.length > 0 ? (prev - 1 + results.length) % results.length : 0
      );
    } else if (e.key === 'Enter' && results[activeIndex]) {
      e.preventDefault();
      window.location.href = results[activeIndex].href;
      setOpen(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="brutal-btn"
        aria-label="Search topics and commands"
        style={{
          padding: '0.5rem 0.85rem',
          fontSize: '0.85rem',
          gap: '0.6rem',
        }}
      >
        <Search size={16} strokeWidth={2.5} />
        <span className="search-btn-text">Search</span>
        <kbd
          className="search-kbd"
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.7rem',
            padding: '0.1rem 0.35rem',
            border: '1.5px solid var(--color-border)',
            borderRadius: '2px',
            backgroundColor: 'var(--color-surface-alt)',
          }}
        >
          Ctrl K
        </kbd>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search GitCamp"
          onClick={() => setOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100,
            backgroundColor: 'rgba(17, 17, 17, 0.68)',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'center',
            padding: '10vh 1rem 1rem',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="brutal-card"
            style={{
              width: '100%',
              maxWidth: '640px',
              boxShadow: '8px 8px 0px var(--color-border)',
              overflow: 'hidden',
            }}
          >
            {/* Search Input Header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '0.9rem 1.1rem',
                borderBottom: '2.5px solid var(--color-border)',
                backgroundColor: 'var(--color-surface)',
              }}
            >
              <Search size={20} strokeWidth={2.5} />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Search Git commands (e.g. git switch, stash) or topics..."
                style={{
                  flex: 1,
                  border: 'none',
                  outline: 'none',
                  background: 'transparent',
                  color: 'var(--color-foreground)',
                  fontFamily: 'var(--font-body)',
                  fontSize: '1rem',
                  fontWeight: 500,
                }}
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close search"
                style={{
                  padding: '0.25rem',
                  border: '2px solid var(--color-border)',
                  borderRadius: '2px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <X size={16} strokeWidth={2.5} />
              </button>
            </div>

            {/* Results */}
            <div
              style={{
                maxHeight: '56vh',
                overflowY: 'auto',
                padding: '0.65rem',
                backgroundColor: 'var(--color-background)',
              }}
            >
              {results.length === 0 ? (
                <div
                  style={{
                    padding: '2.25rem 1rem',
                    textAlign: 'center',
                    color: 'var(--color-muted)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.875rem',
                  }}
                >
                  No commands or topics matched "{query}".
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                  {results.map((item, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <a
                        key={`${item.kind}-${item.title}-${idx}`}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        onMouseEnter={() => setActiveIndex(idx)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '0.75rem',
                          padding: '0.75rem 0.9rem',
                          border: '2px solid var(--color-border)',
                          borderRadius: '2px',
                          backgroundColor: isActive
                            ? 'var(--color-surface-alt)'
                            : 'var(--color-surface)',
                          boxShadow: isActive ? '3px 3px 0px var(--color-border)' : 'none',
                          transition: 'background-color 0.1s ease',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', minWidth: 0 }}>
                          <div
                            style={{
                              marginTop: '2px',
                              padding: '0.35rem',
                              border: '2px solid var(--color-border)',
                              backgroundColor:
                                item.kind === 'command'
                                  ? 'var(--color-accent-primary)'
                                  : 'var(--color-accent-secondary)',
                              color:
                                item.kind === 'command'
                                  ? 'var(--color-accent-primary-fg)'
                                  : 'var(--color-accent-secondary-fg)',
                              flexShrink: 0,
                            }}
                          >
                            {item.kind === 'command' ? (
                              <Terminal size={15} strokeWidth={2.5} />
                            ) : (
                              <BookOpen size={15} strokeWidth={2.5} />
                            )}
                          </div>
                          <div style={{ minWidth: 0 }}>
                            <div
                              style={{
                                fontFamily:
                                  item.kind === 'command'
                                    ? 'var(--font-mono)'
                                    : 'var(--font-display)',
                                fontWeight: 800,
                                fontSize: '0.94rem',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap',
                              }}
                            >
                              {item.title}
                            </div>
                            <div
                              style={{
                                fontSize: '0.8rem',
                                color: 'var(--color-muted)',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap',
                              }}
                            >
                              {item.subtitle}
                            </div>
                          </div>
                        </div>
                        <ArrowRight size={16} strokeWidth={2.5} style={{ flexShrink: 0 }} />
                      </a>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer Hints */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '0.55rem 1rem',
                borderTop: '2px solid var(--color-border)',
                backgroundColor: 'var(--color-surface-alt)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                color: 'var(--color-muted)',
              }}
            >
              <span>↑↓ Navigate · Enter Open · Esc Close</span>
              <span>17 Topics · {commands.length} Commands</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
