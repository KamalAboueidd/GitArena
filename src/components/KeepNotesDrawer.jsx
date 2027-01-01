import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import clsx from 'clsx';
import {
  Check,
  Cloud,
  ExternalLink,
  ImagePlus,
  Pencil,
  Pin,
  Plus,
  Search,
  StickyNote,
  Trash2,
  X,
} from 'lucide-react';
import TopicDropdown from './TopicDropdown';
import NoteEditorTextarea from './NoteEditorTextarea';
import NoteRichContent from './NoteRichContent';
import {
  compressNoteImage,
  createNote,
  deleteNote,
  getHighlightJumpUrl,
  loadNotes,
  NOTES_EVENT,
  NOTES_OPEN_EVENT,
  parseHighlightNote,
  updateNote,
} from '../utils/notes-storage';
import { AUTH_EVENT, getAuthState, openAuthModal } from '../utils/sync-client';

const NOTE_COLORS = [
  { id: 'default', label: 'Paper' },
  { id: 'yellow', label: 'Amber' },
  { id: 'coral', label: 'Coral' },
];

export default function KeepNotesDrawer({ topics = [], challenges = [] }) {
  const [open, setOpen] = useState(false);
  const [notes, setNotes] = useState([]);
  const [auth, setAuth] = useState({ authenticated: false, user: null, syncing: false });
  const [currentSlug, setCurrentSlug] = useState('general');
  const [scope, setScope] = useState('all'); // 'all' | 'lesson'
  const [sortBy, setSortBy] = useState('newest'); // 'newest' | 'oldest' | 'title'
  const [query, setQuery] = useState('');

  const [isComposing, setIsComposing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editingIsHighlight, setEditingIsHighlight] = useState(false);
  const [draftTitle, setDraftTitle] = useState('');
  const [draftContent, setDraftContent] = useState('');
  const [draftImage, setDraftImage] = useState('');
  const [draftColor, setDraftColor] = useState('default');
  const [draftTopic, setDraftTopic] = useState('general');
  const [draftError, setDraftError] = useState('');
  const [lightboxImg, setLightboxImg] = useState('');
  const [visibleCount, setVisibleCount] = useState(4);
  const [expandedIds, setExpandedIds] = useState({});
  const imgInputRef = useRef(null);

  const topicTitlesMap = useMemo(() => {
    const map = {};
    for (const t of topics) map[t.slug] = `${String(t.number).padStart(2, '0')}. ${t.title}`;
    for (const c of challenges) map[c.id] = `GitLabs #${c.code} · ${c.title}`;
    return map;
  }, [topics, challenges]);

  const topicOptions = useMemo(
    () => [
      { value: 'general', label: 'General' },
      ...topics.map((t) => ({
        value: t.slug,
        label: `Lesson ${String(t.number).padStart(2, '0')} · ${t.title}`,
      })),
      ...challenges.map((c) => ({
        value: c.id,
        label: `Challenge #${c.code} · ${c.title}`,
      })),
    ],
    [topics, challenges]
  );

  useEffect(() => {
    setNotes(loadNotes());
    setAuth(getAuthState());

    const pathMatch = window.location.pathname.match(/^\/topics\/([^/]+)/);
    let detectedSlug = pathMatch ? pathMatch[1] : 'general';
    if (detectedSlug === 'general' && window.location.pathname.startsWith('/arena')) {
      try {
        const rawArena = localStorage.getItem('gitcamp-arena-v1');
        const parsedArena = rawArena ? JSON.parse(rawArena) : null;
        if (parsedArena?.activeId) detectedSlug = parsedArena.activeId;
      } catch {
        // Ignore
      }
    }
    setCurrentSlug(detectedSlug);
    setDraftTopic(detectedSlug);

    const onNotes = (e) => setNotes(Array.isArray(e.detail) ? e.detail : loadNotes());
    const onAuth = (e) => setAuth(e.detail || getAuthState());
    const onOpen = (e) => {
      const liveMatch = window.location.pathname.match(/^\/topics\/([^/]+)/);
      const liveSlug = liveMatch ? liveMatch[1] : detectedSlug;
      const targetSlug = e.detail?.topicSlug || liveSlug;
      setCurrentSlug(targetSlug);
      setDraftTopic(targetSlug);
      if (targetSlug !== 'general' && e.detail?.scope === 'lesson') {
        setScope('lesson');
      }
      setOpen(true);
    };

    window.addEventListener(NOTES_EVENT, onNotes);
    window.addEventListener(AUTH_EVENT, onAuth);
    window.addEventListener(NOTES_OPEN_EVENT, onOpen);
    return () => {
      window.removeEventListener(NOTES_EVENT, onNotes);
      window.removeEventListener(AUTH_EVENT, onAuth);
      window.removeEventListener(NOTES_OPEN_EVENT, onOpen);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (lightboxImg) setLightboxImg('');
        else setOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, lightboxImg]);

  const filteredNotes = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = notes.filter((n) => {
      if (scope === 'lesson' && currentSlug !== 'general' && n.topicSlug !== currentSlug) {
        return false;
      }
      if (!q) return true;
      return (
        (n.title || '').toLowerCase().includes(q) ||
        (n.content || '').toLowerCase().includes(q)
      );
    });
    return [...list].sort((a, b) => {
      if (Boolean(a.pinned) !== Boolean(b.pinned)) return a.pinned ? -1 : 1;
      if (sortBy === 'oldest') return (a.updatedAt || 0) - (b.updatedAt || 0);
      if (sortBy === 'title') {
        return String(a.title || '').localeCompare(String(b.title || ''), undefined, {
          sensitivity: 'base',
        });
      }
      return (b.updatedAt || 0) - (a.updatedAt || 0);
    });
  }, [notes, scope, currentSlug, query, sortBy]);

  const visibleNotes = useMemo(
    () => filteredNotes.slice(0, visibleCount),
    [filteredNotes, visibleCount]
  );

  useEffect(() => {
    setVisibleCount(4);
  }, [scope, query, sortBy]);

  function startCreate() {
    setEditingId(null);
    setEditingIsHighlight(false);
    setDraftTitle('');
    setDraftContent('');
    setDraftImage('');
    setDraftColor('default');
    setDraftTopic(currentSlug || 'general');
    setDraftError('');
    setIsComposing(true);
  }

  function startEdit(note) {
    const isHl = parseHighlightNote(note).isHighlight;
    setEditingId(note.id);
    setEditingIsHighlight(isHl);
    setDraftTitle(note.title || '');
    setDraftContent(note.content || '');
    setDraftImage(note.imageData || '');
    setDraftColor(isHl ? 'mint' : note.color === 'mint' ? 'default' : note.color || 'default');
    setDraftTopic(note.topicSlug || 'general');
    setDraftError('');
    setIsComposing(true);
  }

  async function handleImageFile(file) {
    if (!file) return;
    try {
      const compressed = await compressNoteImage(file);
      setDraftImage(compressed);
    } catch {
      // Ignore invalid image
    }
  }

  function handleSaveDraft(e) {
    e.preventDefault();
    if (!draftTitle.trim() && !draftContent.trim() && !draftImage) {
      setDraftError('Please write a title, a note, or attach an image before saving.');
      return;
    }
    setDraftError('');
    if (editingId) {
      updateNote(editingId, {
        title: draftTitle.trim() || 'Untitled Note',
        content: draftContent.trim(),
        imageData: draftImage,
        color: editingIsHighlight ? 'mint' : draftColor,
        topicSlug: draftTopic,
      });
    } else {
      createNote({
        topicSlug: draftTopic,
        title: draftTitle,
        content: draftContent,
        imageData: draftImage,
        color: draftColor,
      });
    }
    setIsComposing(false);
    setEditingId(null);
    setEditingIsHighlight(false);
  }

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="kn-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Keep Notes"
      onClick={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
    >
      <aside className="kn-drawer">
        <div className="kn-drawer-header">
          <div className="kn-drawer-title">
            <StickyNote size={18} strokeWidth={2.5} style={{ color: 'var(--color-accent-primary)' }} />
            <span>Keep Notes</span>
            <span className="kn-count-badge">{notes.length}</span>
          </div>

          <div className="kn-header-actions">
            <a
              href="/notes"
              className="kn-icon-btn"
              title="Open full Keep Notes page"
              aria-label="Open full Keep Notes page"
            >
              <ExternalLink size={15} strokeWidth={2.4} />
            </a>
            <button
              type="button"
              className="kn-icon-btn"
              onClick={() => setOpen(false)}
              aria-label="Close Keep Notes"
            >
              <X size={17} strokeWidth={2.5} />
            </button>
          </div>
        </div>

        <div className="kn-toolbar">
          <div className="kn-search-box">
            <Search size={14} strokeWidth={2.3} style={{ color: 'var(--color-muted)' }} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search notes or commands..."
              className="kn-search-input"
            />
          </div>

          <button
            type="button"
            className={clsx('brutal-btn', 'brutal-btn-primary', 'kn-new-btn')}
            onClick={startCreate}
          >
            <Plus size={15} strokeWidth={2.6} />
            <span>New</span>
          </button>
        </div>

        {currentSlug !== 'general' && (
          <div className="kn-scope-tabs">
            <button
              type="button"
              className={`kn-scope-tab ${scope === 'lesson' ? 'is-active' : ''}`}
              onClick={() => setScope('lesson')}
            >
              {currentSlug.startsWith('arena-') ? 'This Challenge' : 'This Lesson'}
            </button>
            <button
              type="button"
              className={`kn-scope-tab ${scope === 'all' ? 'is-active' : ''}`}
              onClick={() => setScope('all')}
            >
              All Notes ({notes.length})
            </button>
          </div>
        )}

        <div className="kn-sort-bar" role="group" aria-label="Sort notes">
          <span className="kn-sort-label">Sort:</span>
          {[
            { id: 'newest', label: 'Newest' },
            { id: 'oldest', label: 'Oldest' },
            { id: 'title', label: 'A–Z' },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              className={`kn-sort-pill ${sortBy === opt.id ? 'is-active' : ''}`}
              onClick={() => setSortBy(opt.id)}
              aria-pressed={sortBy === opt.id}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="kn-drawer-body">
          {isComposing && (
            <form onSubmit={handleSaveDraft} className={`brutal-card kn-editor kn-color-${draftColor}`}>
              <input
                type="text"
                value={draftTitle}
                onChange={(e) => {
                  setDraftTitle(e.target.value);
                  if (draftError) setDraftError('');
                }}
                placeholder="Note title..."
                className="kn-editor-title"
                autoFocus
              />
              <NoteEditorTextarea
                rows={4}
                value={draftContent}
                onChange={(val) => {
                  setDraftContent(val);
                  if (draftError) setDraftError('');
                }}
                onPaste={(e) => {
                  const item = Array.from(e.clipboardData?.items || []).find((i) =>
                    i.type.startsWith('image/')
                  );
                  if (item) {
                    const f = item.getAsFile();
                    if (f) handleImageFile(f);
                  }
                }}
              />

              {draftImage && (
                <div className="kn-editor-img-wrap">
                  <div className="kn-note-media-frame">
                    <img src={draftImage} alt="Note attachment" className="kn-note-media-img" />
                  </div>
                  <button
                    type="button"
                    className="kn-img-remove-btn"
                    onClick={() => setDraftImage('')}
                    aria-label="Remove image"
                    title="Remove image"
                  >
                    <X size={13} strokeWidth={2.6} />
                  </button>
                </div>
              )}

              <div className="kn-editor-meta">
                <TopicDropdown
                  value={draftTopic}
                  onChange={setDraftTopic}
                  options={topicOptions}
                  ariaLabel="Select topic"
                  compact
                />

                <div className="kn-editor-tools">
                  <button
                    type="button"
                    className="kn-img-attach-btn"
                    onClick={() => imgInputRef.current?.click()}
                    title="Attach image"
                    aria-label="Attach image"
                  >
                    <ImagePlus size={14} strokeWidth={2.4} />
                    <span>Image</span>
                  </button>
                  <input
                    ref={imgInputRef}
                    type="file"
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleImageFile(file);
                      e.target.value = '';
                    }}
                  />

                  {editingIsHighlight ? (
                    <span className="kn-hl-badge">NOTE HIGHLIGHTED</span>
                  ) : (
                    <div className="kn-color-dots">
                      {NOTE_COLORS.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          className={`kn-color-dot kn-dot-${c.id} ${draftColor === c.id ? 'is-selected' : ''}`}
                          onClick={() => setDraftColor(c.id)}
                          title={c.label}
                          aria-label={c.label}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="kn-editor-actions">
                <button
                  type="button"
                  className={clsx('brutal-btn', 'kn-sm-btn')}
                  onClick={() => {
                    setIsComposing(false);
                    setEditingId(null);
                    setEditingIsHighlight(false);
                    setDraftError('');
                  }}
                >
                  Cancel
                </button>
                <button type="submit" className={clsx('brutal-btn', 'brutal-btn-primary', 'kn-sm-btn')}>
                  <Check size={14} strokeWidth={2.5} />
                  <span>Save</span>
                </button>
              </div>
              {draftError && <p className="kn-draft-error">{draftError}</p>}
            </form>
          )}

          {filteredNotes.length === 0 ? (
            <div className="kn-empty">
              <p>No notes match yet.</p>
              <button type="button" className={clsx('brutal-btn', 'kn-sm-btn')} onClick={startCreate}>
                <Plus size={14} strokeWidth={2.5} />
                <span>Create Note</span>
              </button>
            </div>
          ) : (
            <div className="kn-notes-list">
              {visibleNotes
                .filter((note) => !(isComposing && editingId && note.id === editingId))
                .map((note) => {
                const isLong =
                  (note.content && (note.content.length > 180 || note.content.split('\n').length > 4)) ||
                  (note.imageData && note.content && note.content.length > 60);
                const isExpanded = Boolean(expandedIds[note.id]);
                const hlInfo = parseHighlightNote(note);
                const jumpUrl = getHighlightJumpUrl(note);
                const cardColor = hlInfo.isHighlight
                  ? 'mint'
                  : note.color === 'mint'
                    ? 'default'
                    : note.color || 'default';

                return (
                  <article
                    key={note.id}
                    className={`brutal-card kn-note-card kn-color-${cardColor} ${
                      note.pinned ? 'is-pinned-card' : ''
                    }`}
                  >
                    <div className="kn-note-head">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap', minWidth: 0 }}>
                        <h4 className="kn-note-title">{note.title}</h4>
                        {hlInfo.isHighlight && <span className="kn-hl-badge">NOTE HIGHLIGHTED</span>}
                      </div>
                      <div className="kn-note-actions">
                        <button
                          type="button"
                          className={`kn-mini-btn ${note.pinned ? 'is-pinned' : ''}`}
                          onClick={() => updateNote(note.id, { pinned: !note.pinned })}
                          title={note.pinned ? 'Unpin' : 'Pin to top'}
                          aria-label="Pin note"
                        >
                          <Pin size={13} strokeWidth={2.4} />
                        </button>
                        <button
                          type="button"
                          className="kn-mini-btn"
                          onClick={() => startEdit(note)}
                          title="Edit note"
                          aria-label="Edit note"
                        >
                          <Pencil size={13} strokeWidth={2.4} />
                        </button>
                        <button
                          type="button"
                          className={clsx('kn-mini-btn', 'kn-del-btn')}
                          onClick={() => deleteNote(note.id)}
                          title="Delete note"
                          aria-label="Delete note"
                        >
                          <Trash2 size={13} strokeWidth={2.4} />
                        </button>
                      </div>
                    </div>

                    {(note.imageData || note.content) && (
                      <div
                        className={`kn-note-content ${
                          isLong && !isExpanded ? 'is-clamped-drawer' : ''
                        }`}
                      >
                        <NoteRichContent
                          content={note.content}
                          imageData={note.imageData}
                          imageAlt={note.title || 'Note image'}
                          onImageClick={() => setLightboxImg(note.imageData)}
                          onReorder={(nextContent) => updateNote(note.id, { content: nextContent })}
                        />
                      </div>
                    )}

                    {isLong && (
                      <button
                        type="button"
                        className="kn-read-more-btn"
                        onClick={() =>
                          setExpandedIds((prev) => ({ ...prev, [note.id]: !prev[note.id] }))
                        }
                      >
                        {isExpanded ? 'Show less ↑' : 'Read more ↓'}
                      </button>
                    )}

                    <div className="kn-note-foot">
                      {jumpUrl ? (
                        <a
                          href={jumpUrl}
                          className={clsx('kn-note-topic-pill', 'is-link')}
                          onClick={() => setOpen(false)}
                          title={hlInfo.isHighlight ? 'Go to highlighted line in lesson' : 'Open lesson'}
                        >
                          {topicTitlesMap[note.topicSlug] || note.topicSlug} {hlInfo.isHighlight ? '↗' : ''}
                        </a>
                      ) : (
                        <span className="kn-note-topic-pill">General</span>
                      )}
                    </div>
                  </article>
                );
              })}

              {filteredNotes.length > visibleCount && (
                <button
                  type="button"
                  className={clsx('brutal-btn', 'kn-load-more-btn')}
                  onClick={() => setVisibleCount((c) => c + 4)}
                >
                  Load More ({filteredNotes.length - visibleCount} remaining)
                </button>
              )}
            </div>
          )}
        </div>

        <div className="kn-drawer-footer">
          {auth.authenticated && auth.user ? (
            <button
              type="button"
              className={clsx('kn-sync-bar', 'is-synced')}
              onClick={() => openAuthModal()}
            >
              <Cloud size={14} strokeWidth={2.4} />
              <span>Synced · {auth.user.email}</span>
            </button>
          ) : (
            <button
              type="button"
              className="kn-sync-bar"
              onClick={() =>
                openAuthModal('Sign in with your email to sync your Keep Notes across devices.')
              }
            >
              <Cloud size={14} strokeWidth={2.4} />
              <span>Saved locally · Sign in to sync across devices</span>
            </button>
          )}
        </div>
      </aside>

      {lightboxImg && (
        <div
          className="kn-lightbox"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxImg('')}
        >
          <div className="kn-lightbox-frame" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="kn-lightbox-close"
              onClick={() => setLightboxImg('')}
              aria-label="Close image preview"
            >
              <X size={18} strokeWidth={2.5} />
            </button>
            <img src={lightboxImg} alt="Full note preview" className="kn-lightbox-img" />
          </div>
        </div>
      )}
    </div>,
    document.body
  );
}
