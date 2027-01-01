import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Cloud,
  Download,
  FileJson,
  ImagePlus,
  Pencil,
  Pin,
  Plus,
  Search,
  StickyNote,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import TopicDropdown from './TopicDropdown';
import NoteEditorTextarea from './NoteEditorTextarea';
import NoteRichContent from './NoteRichContent';
import {
  compressNoteImage,
  createNote,
  deleteNote,
  exportNotesAsMarkdown,
  getHighlightJumpUrl,
  loadNotes,
  NOTES_EVENT,
  parseHighlightNote,
  replaceAllNotes,
  updateNote,
} from '../utils/notes-storage';
import { AUTH_EVENT, getAuthState, openAuthModal } from '../utils/sync-client';

const NOTE_COLORS = [
  { id: 'default', label: 'Paper' },
  { id: 'yellow', label: 'Amber' },
  { id: 'coral', label: 'Coral' },
];

export default function NotesHub({ topics = [], challenges = [] }) {
  const [notes, setNotes] = useState([]);
  const [auth, setAuth] = useState({ authenticated: false, user: null, syncing: false });
  const [topicFilter, setTopicFilter] = useState('all');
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
  const [importError, setImportError] = useState('');
  const [lightboxImg, setLightboxImg] = useState('');

  const [readingNoteId, setReadingNoteId] = useState(null);
  const fileInputRef = useRef(null);
  const imgInputRef = useRef(null);

  const readingNote = useMemo(
    () => notes.find((n) => n.id === readingNoteId) || null,
    [notes, readingNoteId]
  );

  useEffect(() => {
    if (!readingNote) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setReadingNoteId(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [readingNote]);

  const topicTitlesMap = useMemo(() => {
    const map = {};
    for (const t of topics) map[t.slug] = `${String(t.number).padStart(2, '0')}. ${t.title}`;
    for (const c of challenges) map[c.id] = `GitLabs #${c.code} · ${c.title}`;
    return map;
  }, [topics, challenges]);

  const filterOptions = useMemo(
    () => [
      { value: 'all', label: `All Topics (${notes.length})` },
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
    [topics, challenges, notes.length]
  );

  const editorTopicOptions = useMemo(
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
    const onNotes = (e) => setNotes(Array.isArray(e.detail) ? e.detail : loadNotes());
    const onAuth = (e) => setAuth(e.detail || getAuthState());
    window.addEventListener(NOTES_EVENT, onNotes);
    window.addEventListener(AUTH_EVENT, onAuth);
    return () => {
      window.removeEventListener(NOTES_EVENT, onNotes);
      window.removeEventListener(AUTH_EVENT, onAuth);
    };
  }, []);

  useEffect(() => {
    if (!lightboxImg) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxImg('');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxImg]);

  const filteredNotes = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = notes.filter((n) => {
      if (topicFilter !== 'all' && n.topicSlug !== topicFilter) return false;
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
  }, [notes, topicFilter, query, sortBy]);

  function startCreate() {
    setEditingId(null);
    setEditingIsHighlight(false);
    setDraftTitle('');
    setDraftContent('');
    setDraftImage('');
    setDraftColor('default');
    setDraftTopic(topicFilter !== 'all' ? topicFilter : 'general');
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

  function handleExportMarkdown() {
    const md = exportNotesAsMarkdown(notes, topicTitlesMap);
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'gitarena-keep-notes.md';
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleExportJson() {
    const blob = new Blob([JSON.stringify({ version: 1, items: notes }, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'gitarena-keep-notes.json';
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleImportJson(e) {
    setImportError('');
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        const items = Array.isArray(parsed) ? parsed : parsed.items;
        if (!Array.isArray(items)) {
          setImportError('Invalid JSON format.');
          return;
        }
        const merged = [...notes];
        const seen = new Set(merged.map((n) => n.id));
        for (const item of items) {
          if (!item || !item.id || seen.has(item.id)) continue;
          merged.push({ ...item, deleted: false, updatedAt: item.updatedAt || Date.now() });
          seen.add(item.id);
        }
        replaceAllNotes(merged);
      } catch {
        setImportError('Could not parse JSON file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  }

  return (
    <div className="container kn-hub-wrap">
      <div className="kn-hub-hero">
        <div>
          <div className="kn-hub-title-row">
            <StickyNote size={24} strokeWidth={2.5} style={{ color: 'var(--color-accent-primary)' }} />
            <h1>Keep Notes</h1>
          </div>
          <p className="kn-hub-sub">
            Your personal Git &amp; GitHub notebook — pin lesson commands, attach screenshots, and export anytime.
          </p>
        </div>

        <div className="kn-hub-top-actions">
          <button type="button" className="brutal-btn brutal-btn-primary" onClick={startCreate}>
            <Plus size={16} strokeWidth={2.6} />
            <span>New Note</span>
          </button>
        </div>
      </div>

      <div className="brutal-card kn-hub-sync-banner">
        <div className="kn-hub-sync-left">
          <Cloud
            size={17}
            strokeWidth={2.4}
            style={{ color: auth.authenticated ? '#16a34a' : 'var(--color-accent-primary)' }}
          />
          {auth.authenticated && auth.user ? (
            <span>
              Synced to <strong>{auth.user.email}</strong> — your notes, topic progress, and quiz scores follow you everywhere.
            </span>
          ) : (
            <span>
              Notes are saved locally in this browser. Sign in with your email to sync across devices.
            </span>
          )}
        </div>
        <button
          type="button"
          className={`brutal-btn ${auth.authenticated ? '' : 'brutal-btn-secondary'}`}
          onClick={() =>
            openAuthModal('Sign in with your email to sync Keep Notes, progress, and GitLabs scores.')
          }
        >
          {auth.authenticated ? 'Account' : 'Sign in to Sync'}
        </button>
      </div>

      {importError && <div className="ga-form-error" style={{ marginBottom: '1rem' }}>{importError}</div>}

      <div className="kn-hub-controls">
        <div className="kn-search-box kn-hub-search">
          <Search size={15} strokeWidth={2.3} style={{ color: 'var(--color-muted)' }} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search notes, snippets, or commands..."
            className="kn-search-input"
          />
        </div>

        <div className="kn-hub-dd-wrap">
          <TopicDropdown
            value={topicFilter}
            onChange={setTopicFilter}
            options={filterOptions}
            ariaLabel="Filter by topic"
          />
        </div>

        <div className="kn-sort-bar kn-hub-sort-bar" role="group" aria-label="Sort notes">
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
      </div>

      {isComposing && (
        <form onSubmit={handleSaveDraft} className={`brutal-card kn-editor kn-hub-editor kn-color-${draftColor}`}>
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
            rows={5}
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
              options={editorTopicOptions}
              ariaLabel="Select topic"
              compact
              dropUp
            />

            <div className="kn-editor-tools">
              <button
                type="button"
                className="kn-img-attach-btn"
                onClick={() => imgInputRef.current?.click()}
                title="Attach image"
              >
                <ImagePlus size={14} strokeWidth={2.4} />
                <span>Attach Image</span>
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
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="kn-editor-actions">
            <button
              type="button"
              className="brutal-btn kn-sm-btn"
              onClick={() => {
                setIsComposing(false);
                setEditingId(null);
                setEditingIsHighlight(false);
                setDraftError('');
              }}
            >
              Cancel
            </button>
            <button type="submit" className="brutal-btn brutal-btn-primary kn-sm-btn">
              <Check size={14} strokeWidth={2.5} />
              <span>Save Note</span>
            </button>
          </div>
          {draftError && <p className="kn-draft-error">{draftError}</p>}
        </form>
      )}

      {filteredNotes.length === 0 ? (
        <div className="brutal-card kn-hub-empty">
          <p>No notes found for this filter.</p>
          <button type="button" className="brutal-btn brutal-btn-primary" onClick={startCreate}>
            <Plus size={15} strokeWidth={2.5} />
            <span>Create your first note</span>
          </button>
        </div>
      ) : (
        <div className="kn-hub-grid">
          {filteredNotes
            .filter((note) => !(isComposing && editingId && note.id === editingId))
            .map((note) => (
            <article
              key={note.id}
              onClick={(e) => {
                if (e.target.closest('button, a')) return;
                setReadingNoteId(note.id);
              }}
              className={`brutal-card kn-note-card kn-hub-compact-card kn-color-${
                parseHighlightNote(note).isHighlight
                  ? 'mint'
                  : note.color === 'mint'
                    ? 'default'
                    : note.color || 'default'
              } ${
                note.pinned ? 'is-pinned-card' : ''
              }`}
              title="Click to open full note"
            >
              <div className="kn-note-head">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap', minWidth: 0 }}>
                  <h3 className="kn-note-title">{note.title}</h3>
                  {parseHighlightNote(note).isHighlight && <span className="kn-hl-badge">NOTE HIGHLIGHTED</span>}
                </div>
                <div className="kn-note-actions">
                  <button
                    type="button"
                    className={`kn-mini-btn ${note.pinned ? 'is-pinned' : ''}`}
                    onClick={() => updateNote(note.id, { pinned: !note.pinned })}
                    title={note.pinned ? 'Unpin' : 'Pin to top'}
                  >
                    <Pin size={14} strokeWidth={2.4} />
                  </button>
                  <button
                    type="button"
                    className="kn-mini-btn"
                    onClick={() => startEdit(note)}
                    title="Edit note"
                  >
                    <Pencil size={14} strokeWidth={2.4} />
                  </button>
                  <button
                    type="button"
                    className="kn-mini-btn kn-del-btn"
                    onClick={() => deleteNote(note.id)}
                    title="Delete note"
                  >
                    <Trash2 size={14} strokeWidth={2.4} />
                  </button>
                </div>
              </div>

              {(note.imageData || note.content) && (
                <div className="kn-note-content kn-hub-compact-body">
                  <NoteRichContent
                    content={note.content}
                    imageData={note.imageData}
                    imageAlt={note.title || 'Note attachment'}
                    onImageClick={() => setReadingNoteId(note.id)}
                  />
                </div>
              )}

              <div className="kn-note-foot">
                {note.topicSlug === 'general' ? (
                  <span className="kn-note-topic-pill">General</span>
                ) : note.topicSlug?.startsWith('arena-') ? (
                  <a href={`/arena?challenge=${note.topicSlug}`} className="kn-note-topic-pill is-link">
                    {topicTitlesMap[note.topicSlug] || note.topicSlug}
                  </a>
                ) : (
                  <a
                    href={getHighlightJumpUrl(note) || `/topics/${note.topicSlug}`}
                    className="kn-note-topic-pill is-link"
                    title={parseHighlightNote(note).isHighlight ? 'Jump to highlighted line' : 'Open lesson'}
                  >
                    {topicTitlesMap[note.topicSlug] || note.topicSlug}{' '}
                    {parseHighlightNote(note).isHighlight ? '↗' : ''}
                  </a>
                )}
                <button
                  type="button"
                  className="kn-open-note-link"
                  onClick={() => setReadingNoteId(note.id)}
                >
                  Open →
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {readingNote && (
        <div
          className="ga-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={readingNote.title || 'Note details'}
          onClick={(e) => {
            if (e.target === e.currentTarget) setReadingNoteId(null);
          }}
        >
          <article
            className={`brutal-card kn-reader-modal kn-color-${
              parseHighlightNote(readingNote).isHighlight
                ? 'mint'
                : readingNote.color === 'mint'
                  ? 'default'
                  : readingNote.color || 'default'
            }`}
          >
            <div className="kn-note-head kn-reader-head">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap', minWidth: 0 }}>
                <h3 className="kn-note-title" style={{ fontSize: '1.05rem' }}>
                  {readingNote.title}
                </h3>
                {parseHighlightNote(readingNote).isHighlight && <span className="kn-hl-badge">NOTE HIGHLIGHTED</span>}
              </div>
              <div className="kn-note-actions">
                <button
                  type="button"
                  className={`kn-mini-btn ${readingNote.pinned ? 'is-pinned' : ''}`}
                  onClick={() => updateNote(readingNote.id, { pinned: !readingNote.pinned })}
                  title={readingNote.pinned ? 'Unpin' : 'Pin to top'}
                >
                  <Pin size={14} strokeWidth={2.4} />
                </button>
                <button
                  type="button"
                  className="kn-mini-btn"
                  onClick={() => {
                    setReadingNoteId(null);
                    startEdit(readingNote);
                  }}
                  title="Edit note"
                >
                  <Pencil size={14} strokeWidth={2.4} />
                </button>
                <button
                  type="button"
                  className="kn-mini-btn kn-del-btn"
                  onClick={() => {
                    deleteNote(readingNote.id);
                    setReadingNoteId(null);
                  }}
                  title="Delete note"
                >
                  <Trash2 size={14} strokeWidth={2.4} />
                </button>
                <button
                  type="button"
                  className="kn-mini-btn"
                  onClick={() => setReadingNoteId(null)}
                  title="Close"
                  aria-label="Close note"
                >
                  <X size={15} strokeWidth={2.6} />
                </button>
              </div>
            </div>

            <div className="kn-reader-body">
              <NoteRichContent
                content={readingNote.content}
                imageData={readingNote.imageData}
                imageAlt={readingNote.title || 'Note attachment'}
                onImageClick={() => setLightboxImg(readingNote.imageData)}
                onReorder={(nextContent) => updateNote(readingNote.id, { content: nextContent })}
              />
            </div>

            <div className="kn-note-foot">
              {readingNote.topicSlug === 'general' ? (
                <span className="kn-note-topic-pill">General</span>
              ) : readingNote.topicSlug?.startsWith('arena-') ? (
                <a href="/arena" className="kn-note-topic-pill is-link">
                  {topicTitlesMap[readingNote.topicSlug] || readingNote.topicSlug}
                </a>
              ) : (
                <a href={`/topics/${readingNote.topicSlug}`} className="kn-note-topic-pill is-link">
                  {topicTitlesMap[readingNote.topicSlug] || readingNote.topicSlug}
                </a>
              )}
            </div>
          </article>
        </div>
      )}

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
    </div>
  );
}
