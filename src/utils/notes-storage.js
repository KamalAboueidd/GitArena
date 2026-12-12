import { getCloudStore } from './cloud-store';
import { AUTH_OPEN_EVENT } from './sync-client';

export const NOTES_STORAGE_KEY = 'gitarena-keep-notes-v1';
export const NOTES_EVENT = 'gitarena-notes-changed';
export const NOTES_OPEN_EVENT = 'gitarena-notes-open';
export const HIGHLIGHT_NOTE_TITLE = 'Note Highlighted';

export function parseHighlightNote(note) {
  const raw = String(note?.content || '');
  const match = raw.match(/^«([\s\S]+?)»(?:\s*([\s\S]*))?$/);
  if (match) {
    return {
      isHighlight: true,
      quote: match[1].trim(),
      comment: (match[2] || '').trim(),
    };
  }
  return {
    isHighlight: note?.title === HIGHLIGHT_NOTE_TITLE,
    quote: '',
    comment: raw,
  };
}

export function isPureHighlightNote(note) {
  const { isHighlight, comment } = parseHighlightNote(note);
  return isHighlight && !comment;
}

export function getHighlightJumpUrl(note) {
  if (!note?.topicSlug || note.topicSlug === 'general') return '';
  if (note.topicSlug.startsWith('arena-')) return `/arena?challenge=${note.topicSlug}`;
  const { isHighlight, quote } = parseHighlightNote(note);
  if (isHighlight && quote) {
    return `/topics/${note.topicSlug}?highlight=${encodeURIComponent(quote)}`;
  }
  return `/topics/${note.topicSlug}`;
}

function promptSignIn(reason) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(AUTH_OPEN_EVENT, { detail: { reason } }));
}

function getActiveNotesFromList(items) {
  return (Array.isArray(items) ? items : [])
    .filter((n) => n && !n.deleted && !isPureHighlightNote(n))
    .sort((a, b) => {
      if (Boolean(a.pinned) !== Boolean(b.pinned)) return a.pinned ? -1 : 1;
      return (b.updatedAt || 0) - (a.updatedAt || 0);
    });
}

function emitNotesUpdate() {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent(NOTES_EVENT, { detail: getActiveNotesFromList(getCloudStore().notes) })
  );
}

export function loadNotes() {
  return getActiveNotesFromList(getCloudStore().notes);
}

export function loadAllNotesIncludingDeleted() {
  return getCloudStore().notes || [];
}

export function replaceAllNotes(items) {
  const store = getCloudStore();
  store.notes = Array.isArray(items) ? items : [];
  emitNotesUpdate();
  return getActiveNotesFromList(store.notes);
}

export function createNote({
  topicSlug = 'general',
  title = '',
  content = '',
  imageData = '',
  color = 'default',
  pinned = false,
}) {
  const store = getCloudStore();
  if (!store.authenticated) {
    promptSignIn('سجل دخول بحسابك عشان تحفظ الـ Notes في قاعدة البيانات.');
    return null;
  }

  const id =
    typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID()
      : `note-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

  const note = {
    id,
    topicSlug: topicSlug || 'general',
    title: title.trim() || 'Untitled Note',
    content: content.trim(),
    imageData: imageData || '',
    color,
    pinned: Boolean(pinned),
    updatedAt: Date.now(),
    deleted: false,
  };

  store.notes = [note, ...store.notes];
  emitNotesUpdate();
  return note;
}

export function updateNote(id, patch) {
  const store = getCloudStore();
  if (!store.authenticated) {
    promptSignIn('سجل دخول بحسابك عشان تعدل الـ Notes في قاعدة البيانات.');
    return null;
  }
  let updated = null;
  store.notes = store.notes.map((item) => {
    if (item.id !== id) return item;
    updated = {
      ...item,
      ...patch,
      updatedAt: Date.now(),
    };
    return updated;
  });
  emitNotesUpdate();
  return updated;
}

export function deleteNote(id) {
  const store = getCloudStore();
  if (!store.authenticated) {
    promptSignIn('سجل دخول بحسابك عشان تعدل الـ Notes.');
    return;
  }
  store.notes = store.notes.map((item) =>
    item.id === id ? { ...item, deleted: true, updatedAt: Date.now() } : item
  );
  emitNotesUpdate();
}

export function pinCommandToNotes({ topicSlug = 'general', topicTitle = '', command, description = '' }) {
  const store = getCloudStore();
  if (!store.authenticated) {
    promptSignIn('سجل دخول بحسابك عشان تحفظ الأوامر في الـ Notes.');
    return null;
  }

  const line = description ? `\`${command}\` — ${description}` : `\`${command}\``;
  const existing = store.notes.find(
    (item) => !item.deleted && item.topicSlug === topicSlug && item.title === `${topicTitle || 'Lesson'} Commands`
  );

  if (existing) {
    if (!existing.content.includes(command)) {
      const nextContent = existing.content ? `${existing.content}\n${line}` : line;
      return updateNote(existing.id, { content: nextContent });
    }
    return existing;
  }

  return createNote({
    topicSlug,
    title: `${topicTitle || 'Lesson'} Commands`,
    content: line,
    color: 'mint',
    pinned: false,
  });
}

export function openKeepNotes(detail = {}) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(NOTES_OPEN_EVENT, { detail }));
}

export function exportNotesAsMarkdown(notes, topicTitlesBySlug = {}) {
  const grouped = new Map();
  for (const n of notes) {
    const key = n.topicSlug || 'general';
    if (!grouped.has(key)) grouped.set(key, []);
    grouped.get(key).push(n);
  }

  const lines = ['# GitArena — My Keep Notes', ''];
  for (const [slug, items] of grouped.entries()) {
    const heading = slug === 'general' ? 'General Notes' : topicTitlesBySlug[slug] || slug;
    lines.push(`## ${heading}`, '');
    for (const item of items) {
      lines.push(`### ${item.title || 'Untitled Note'}${item.pinned ? ' (Pinned)' : ''}`);
      if (item.content) lines.push('', item.content);
      if (item.imageData) lines.push('', '*(Attached screenshot saved in GitArena)*');
      lines.push('');
    }
  }
  return lines.join('\n');
}

export function compressNoteImage(file, maxWidth = 900, quality = 0.78) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith('image/')) {
      reject(new Error('Please choose a valid image file.'));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/webp', quality));
      };
      img.onerror = () => reject(new Error('Could not process image.'));
      img.src = String(reader.result || '');
    };
    reader.onerror = () => reject(new Error('Could not read file.'));
    reader.readAsDataURL(file);
  });
}
