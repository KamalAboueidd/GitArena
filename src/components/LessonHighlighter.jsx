import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Highlighter, Lock, Send, StickyNote, Undo2, X } from 'lucide-react';
import {
  createNote,
  deleteNote,
  HIGHLIGHT_NOTE_TITLE,
  isPureHighlightNote,
  loadAllNotesIncludingDeleted,
  NOTES_EVENT,
  openKeepNotes,
  parseHighlightNote,
  updateNote,
} from '../utils/notes-storage';
import { AUTH_EVENT, getAuthState } from '../utils/sync-client';

const DEFAULT_HIGHLIGHT_COLOR = 'yellow';

const HIGHLIGHT_COLORS = [
  { id: 'yellow', bg: '#fef08a', label: 'Yellow' },
  { id: 'mint', bg: '#bbf7d0', label: 'Green' },
  { id: 'blue', bg: '#bfdbfe', label: 'Blue' },
  { id: 'pink', bg: '#fbcfe8', label: 'Pink' },
];

function clearDomHighlights(container) {
  const marks = container.querySelectorAll('mark.ga-user-highlight');
  marks.forEach((mark) => {
    const parent = mark.parentNode;
    if (!parent) return;
    while (mark.firstChild) {
      parent.insertBefore(mark.firstChild, mark);
    }
    parent.removeChild(mark);
    parent.normalize();
  });
}

function highlightQuoteInContainer(container, quote, noteId, hlColor = 'green') {
  const needle = quote.replace(/\s+/g, ' ').trim();
  if (!needle || needle.length < 2) return null;

  const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue) return NodeFilter.FILTER_REJECT;
      const el = node.parentElement;
      if (!el) return NodeFilter.FILTER_REJECT;
      if (
        el.closest(
          'mark.ga-user-highlight, script, style, textarea, input, button, .pl-section, .ls-sim-card'
        )
      ) {
        return NodeFilter.FILTER_REJECT;
      }
      return NodeFilter.FILTER_ACCEPT;
    },
  });

  // Build normalized text stream with char -> { node, offset } mapping across inline elements (<code>, <strong>, etc.)
  const charMap = [];
  let normalized = '';
  let lastWasSpace = true;

  let textNode;
  while ((textNode = walker.nextNode())) {
    const raw = textNode.nodeValue || '';
    for (let i = 0; i < raw.length; i++) {
      const ch = raw[i];
      if (/\s/.test(ch)) {
        if (!lastWasSpace) {
          normalized += ' ';
          charMap.push({ node: textNode, offset: i });
          lastWasSpace = true;
        }
      } else {
        normalized += ch;
        charMap.push({ node: textNode, offset: i });
        lastWasSpace = false;
      }
    }
  }

  const matchIdx = normalized.indexOf(needle);
  if (matchIdx === -1) return null;

  const matchEnd = matchIdx + needle.length;
  const segments = [];
  for (let p = matchIdx; p < matchEnd; p++) {
    const entry = charMap[p];
    if (!entry) continue;
    const prev = segments[segments.length - 1];
    if (prev && prev.node === entry.node) {
      prev.end = entry.offset + 1;
    } else {
      segments.push({ node: entry.node, start: entry.offset, end: entry.offset + 1 });
    }
  }

  let firstMark = null;
  // Wrap in reverse order so earlier node offsets remain valid
  for (let s = segments.length - 1; s >= 0; s--) {
    const seg = segments[s];
    try {
      const range = document.createRange();
      range.setStart(seg.node, seg.start);
      range.setEnd(seg.node, seg.end);
      const mark = document.createElement('mark');
      mark.className = 'ga-user-highlight';
      mark.dataset.hlColor = hlColor;
      mark.dataset.hlQuote = needle;
      if (noteId) mark.dataset.hlId = noteId;
      range.surroundContents(mark);
      firstMark = mark;
    } catch {
      // Skip any invalid split
    }
  }
  return firstMark;
}

export default function LessonHighlighter({ slug }) {
  const [toolbar, setToolbar] = useState(null); // { quote, top, left }
  const [composer, setComposer] = useState(null); // { quote, top }
  const [comment, setComment] = useState('');
  const [auth, setAuth] = useState({ authenticated: false, user: null, syncing: false });
  const inputRef = useRef(null);
  const jumpedRef = useRef(false);

  const applySavedHighlights = () => {
    const container = document.querySelector('.lesson-main');
    if (!container) return;
    clearDomHighlights(container);

    const notes = loadAllNotesIncludingDeleted().filter((n) => n && !n.deleted && n.topicSlug === slug);
    const createdMarks = [];
    for (const note of notes) {
      const { isHighlight, quote } = parseHighlightNote(note);
      if (isHighlight && quote) {
        const hlColor = note.color === 'yellow' || note.color === 'blue' || note.color === 'pink' ? note.color : 'green';
        const mark = highlightQuoteInContainer(container, quote, note.id, hlColor);
        if (mark) createdMarks.push({ mark, quote });
      }
    }

    if (!jumpedRef.current && typeof window !== 'undefined') {
      const targetQuote = new URLSearchParams(window.location.search).get('highlight');
      if (targetQuote) {
        const normTarget = targetQuote.replace(/\s+/g, ' ').trim();
        let targetEl = createdMarks.find((m) => m.quote === normTarget)?.mark || null;
        if (!targetEl) {
          targetEl = highlightQuoteInContainer(container, normTarget, 'jump-preview');
        }
        if (targetEl) {
          jumpedRef.current = true;
          setTimeout(() => {
            targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
            targetEl.classList.add('is-jump-pulse');
            setTimeout(() => targetEl.classList.remove('is-jump-pulse'), 2800);
          }, 180);
        }
      }
    }
  };

  useEffect(() => {
    setAuth(getAuthState());
    jumpedRef.current = false;
    applySavedHighlights();

    const onAuth = (e) => setAuth(e.detail || getAuthState());
    const onNotes = () => applySavedHighlights();
    window.addEventListener(AUTH_EVENT, onAuth);
    window.addEventListener(NOTES_EVENT, onNotes);
    return () => {
      window.removeEventListener(AUTH_EVENT, onAuth);
      window.removeEventListener(NOTES_EVENT, onNotes);
    };
  }, [slug]);

  useEffect(() => {
    const findExistingHighlight = (noteId, quoteText) => {
      const notes = loadAllNotesIncludingDeleted().filter(
        (n) => n && !n.deleted && n.topicSlug === slug
      );
      if (noteId) {
        const byId = notes.find((n) => n.id === noteId);
        if (byId) return byId;
      }
      const norm = (quoteText || '').replace(/\s+/g, ' ').trim();
      if (!norm) return null;
      return (
        notes.find((n) => {
          const parsed = parseHighlightNote(n);
          if (!parsed.isHighlight || !parsed.quote) return false;
          const q = parsed.quote.replace(/\s+/g, ' ').trim();
          return q === norm || q.includes(norm) || norm.includes(q);
        }) || null
      );
    };

    const handleSelectionCheck = (e) => {
      if (e?.target?.closest?.('.ga-hl-toolbar, .ga-private-note-card')) {
        return;
      }
      const container = document.querySelector('.lesson-main');
      if (!container) return;
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed || sel.rangeCount === 0) {
        setToolbar(null);
        return;
      }
      const range = sel.getRangeAt(0);
      if (!container.contains(range.commonAncestorContainer)) {
        setToolbar(null);
        return;
      }
      const ancestorEl =
        range.commonAncestorContainer.nodeType === 1
          ? range.commonAncestorContainer
          : range.commonAncestorContainer.parentElement;
      if (ancestorEl?.closest('input, textarea, button, .pl-section, .ls-sim-card')) {
        setToolbar(null);
        return;
      }

      const quote = sel.toString().replace(/\s+/g, ' ').trim();
      if (quote.length < 3 || quote.length > 420) {
        setToolbar(null);
        return;
      }

      const rect = range.getBoundingClientRect();
      if (!rect || (rect.width === 0 && rect.height === 0)) {
        setToolbar(null);
        return;
      }

      const markInside =
        ancestorEl?.closest?.('mark.ga-user-highlight') ||
        (() => {
          const marks = container.querySelectorAll('mark.ga-user-highlight');
          for (const m of marks) {
            if (sel.containsNode(m, true)) return m;
          }
          return null;
        })();

      const matchedNote = findExistingHighlight(
        markInside?.dataset?.hlId || null,
        markInside?.dataset?.hlQuote || quote
      );

      const centerX = Math.min(Math.max(rect.left + rect.width / 2, 130), window.innerWidth - 130);
      const topY = Math.max(rect.top - 48, 12);
      setToolbar({
        quote,
        top: topY,
        left: centerX,
        existingNoteId: matchedNote?.id || null,
        existingColor: matchedNote?.color || null,
        existingIsPureHighlight: matchedNote ? isPureHighlightNote(matchedNote) : true,
        editOnly: false,
      });
    };

    const onDocClick = (e) => {
      const mark = e.target?.closest?.('mark.ga-user-highlight');
      if (mark) {
        const matchedNote = findExistingHighlight(mark.dataset.hlId, mark.dataset.hlQuote);
        if (matchedNote) {
          const rect = mark.getBoundingClientRect();
          const centerX = Math.min(Math.max(rect.left + rect.width / 2, 130), window.innerWidth - 130);
          const topY = Math.max(rect.top - 48, 12);
          setToolbar({
            quote: mark.dataset.hlQuote || mark.textContent || '',
            top: topY,
            left: centerX,
            existingNoteId: matchedNote.id,
            existingColor: matchedNote.color || DEFAULT_HIGHLIGHT_COLOR,
            existingIsPureHighlight: isPureHighlightNote(matchedNote),
            editOnly: true,
          });
          return;
        }
        openKeepNotes({ topicSlug: slug, scope: 'lesson' });
        return;
      }
      if (!e.target?.closest?.('.ga-hl-toolbar, .ga-private-note-card')) {
        setTimeout(handleSelectionCheck, 10);
      }
    };

    const onTouchEnd = (e) => {
      if (e?.target?.closest?.('.ga-hl-toolbar, .ga-private-note-card')) return;
      setTimeout(() => handleSelectionCheck(), 60);
    };
    document.addEventListener('mouseup', handleSelectionCheck);
    document.addEventListener('touchend', onTouchEnd);
    document.addEventListener('click', onDocClick);
    return () => {
      document.removeEventListener('mouseup', handleSelectionCheck);
      document.removeEventListener('touchend', onTouchEnd);
      document.removeEventListener('click', onDocClick);
    };
  }, [slug]);

  const handleHighlightOnly = (hlColor = DEFAULT_HIGHLIGHT_COLOR) => {
    if (toolbar?.existingNoteId) {
      updateNote(toolbar.existingNoteId, { color: hlColor });
      window.getSelection()?.removeAllRanges();
      setToolbar(null);
      applySavedHighlights();
      return;
    }
    if (!toolbar?.quote) return;
    const saved = createNote({
      topicSlug: slug,
      title: HIGHLIGHT_NOTE_TITLE,
      content: `«${toolbar.quote}»`,
      color: hlColor,
    });
    if (saved) {
      window.getSelection()?.removeAllRanges();
      setToolbar(null);
      applySavedHighlights();
    }
  };

  const handleUndoHighlight = () => {
    if (!toolbar?.existingNoteId) return;
    const normTargetQuote = (toolbar.quote || '').replace(/\s+/g, ' ').trim();
    deleteNote(toolbar.existingNoteId);

    // Also clear any accidental duplicate pure-highlight notes for the exact same quote on this lesson
    if (normTargetQuote) {
      const dupes = loadAllNotesIncludingDeleted().filter((n) => {
        if (!n || n.deleted || n.id === toolbar.existingNoteId || n.topicSlug !== slug) return false;
        if (!isPureHighlightNote(n)) return false;
        const parsed = parseHighlightNote(n);
        return parsed.isHighlight && parsed.quote.replace(/\s+/g, ' ').trim() === normTargetQuote;
      });
      dupes.forEach((d) => deleteNote(d.id));
    }

    window.getSelection()?.removeAllRanges();
    setToolbar(null);
    applySavedHighlights();
  };

  const handleOpenPrivateNote = () => {
    if (!toolbar?.quote) return;
    setComposer({
      quote: toolbar.quote,
      top: Math.min(Math.max(toolbar.top + 54, 80), window.innerHeight - 230),
    });
    setComment('');
    setToolbar(null);
    setTimeout(() => inputRef.current?.focus(), 40);
  };

  const handleSavePrivateNote = (e) => {
    e.preventDefault();
    if (!composer?.quote) return;
    const body = comment.trim()
      ? `«${composer.quote}»\n\n${comment.trim()}`
      : `«${composer.quote}»`;
    const saved = createNote({
      topicSlug: slug,
      title: HIGHLIGHT_NOTE_TITLE,
      content: body,
      color: DEFAULT_HIGHLIGHT_COLOR,
    });
    if (saved) {
      window.getSelection()?.removeAllRanges();
      setComposer(null);
      setComment('');
      applySavedHighlights();
    }
  };

  if ((!toolbar && !composer) || typeof document === 'undefined') return null;

  const email = auth.user?.email || '';
  const displayName = auth.user?.username || (email ? email.split('@')[0] : 'Your Note');
  const avatarUrl = auth.user?.avatarUrl || '';
  const initial = displayName[0]?.toUpperCase() || 'U';

  return createPortal(
    <>
      {toolbar && (
        <div
          className="ga-hl-toolbar"
          style={{ top: `${toolbar.top}px`, left: `${toolbar.left}px` }}
          role="toolbar"
          aria-label="Highlight or add private note"
          onMouseDown={(e) => e.preventDefault()}
        >
          {!toolbar.existingNoteId ? (
            <button
              type="button"
              className="ga-hl-btn"
              onClick={() => handleHighlightOnly(DEFAULT_HIGHLIGHT_COLOR)}
              title="Highlight with default yellow color"
            >
              <Highlighter size={14} strokeWidth={2.5} />
              <span>Highlight</span>
            </button>
          ) : (
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '0 6px' }}>
              {HIGHLIGHT_COLORS.map((c) => {
                const activeColor =
                  toolbar.existingColor === 'yellow' ||
                  toolbar.existingColor === 'blue' ||
                  toolbar.existingColor === 'pink' ||
                  toolbar.existingColor === 'mint'
                    ? toolbar.existingColor
                    : 'mint';
                const isActive = activeColor === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    aria-label={`Highlight ${c.label}`}
                    title={`Highlight ${c.label}`}
                    onClick={() => handleHighlightOnly(c.id)}
                    style={{
                      width: '16px',
                      height: '16px',
                      borderRadius: '999px',
                      backgroundColor: c.bg,
                      border: isActive ? '2px solid #ffffff' : '1.5px solid #111',
                      boxShadow: isActive ? '0 0 0 1.5px #111' : 'none',
                      cursor: 'pointer',
                      padding: 0,
                    }}
                  />
                );
              })}
            </div>
          )}
          {toolbar.existingNoteId && (
            <>
              <span className="ga-hl-sep" aria-hidden="true" />
              <button
                type="button"
                className="ga-hl-btn is-undo"
                onClick={handleUndoHighlight}
                title="Remove highlight"
                aria-label="Undo highlight"
              >
                <Undo2 size={14} strokeWidth={2.5} />
                <span>Undo highlight</span>
              </button>
            </>
          )}
          {toolbar.existingNoteId && !toolbar.existingIsPureHighlight && (
            <>
              <span className="ga-hl-sep" aria-hidden="true" />
              <button
                type="button"
                className="ga-hl-btn"
                onClick={() => {
                  setToolbar(null);
                  openKeepNotes({ topicSlug: slug, scope: 'lesson' });
                }}
              >
                <StickyNote size={14} strokeWidth={2.5} />
                <span>Open note</span>
              </button>
            </>
          )}
          {!toolbar.editOnly && (
            <>
              <span className="ga-hl-sep" aria-hidden="true" />
              <button type="button" className="ga-hl-btn" onClick={handleOpenPrivateNote}>
                <Lock size={14} strokeWidth={2.5} />
                <span>Private note</span>
              </button>
            </>
          )}
        </div>
      )}

      {composer && (
        <aside
          className="brutal-card ga-private-note-card"
          style={{ top: `${composer.top}px` }}
          aria-label="Add a private note"
        >
          <div className="ga-pn-head">
            <div className="ga-pn-user">
              {avatarUrl ? (
                <img src={avatarUrl} alt="" className="ga-pn-avatar" />
              ) : (
                <span className="ga-pn-avatar-fallback">{initial}</span>
              )}
              <div className="ga-pn-user-meta">
                <div className="ga-pn-username">{displayName}</div>
                <div className="ga-pn-quote">
                  On “{composer.quote.length > 52 ? `${composer.quote.slice(0, 52)}…` : composer.quote}”
                </div>
              </div>
            </div>
            <button
              type="button"
              className="ga-icon-close"
              onClick={() => setComposer(null)}
              aria-label="Close private note"
            >
              <X size={15} strokeWidth={2.5} />
            </button>
          </div>

          <form onSubmit={handleSavePrivateNote} className="ga-pn-form">
            <textarea
              ref={inputRef}
              rows={2}
              className="ga-pn-input"
              placeholder="Add a private note..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
            <div className="ga-pn-foot">
              <span className="ga-pn-tag">Note Highlighted</span>
              <button type="submit" className="brutal-btn brutal-btn-primary ga-pn-save-btn">
                <Send size={13} strokeWidth={2.5} />
                <span>Save</span>
              </button>
            </div>
          </form>
        </aside>
      )}
    </>,
    document.body
  );
}
