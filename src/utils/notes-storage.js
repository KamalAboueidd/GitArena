export const NOTES_STORAGE_KEY = 'gitarena-keep-notes-v1';
export const NOTES_EVENT = 'gitarena-notes-changed';
export const NOTES_OPEN_EVENT = 'gitarena-notes-open';

const STARTER_NOTE = {
  id: 'starter-welcome',
  topicSlug: 'general',
  title: 'My Git Cheatsheet',
  content: [
    'Use Keep Notes to save commands, mistakes to avoid, and team workflows while studying.',
    '',
    'Useful daily commands:',
    '`git status -sb` — short branch & file status',
    '`git switch -c feat/my-task` — create & switch branch',
    '`git log --oneline -n 10` — compact recent history',
    '',
    'Tip: Click "Save to Notes" on any lesson command to pin it here automatically.',
  ].join('\n'),
  color: 'yellow',
  pinned: true,
  updatedAt: 1700000000000,
  deleted: false,
};

function createSeededStore() {
  return {
    version: 1,
    seeded: true,
    items: [{ ...STARTER_NOTE, updatedAt: Date.now() }],
  };
}

function readStore() {
  if (typeof window === 'undefined') {
    return { version: 1, seeded: true, items: [] };
  }
  try {
    const raw = localStorage.getItem(NOTES_STORAGE_KEY);
    if (!raw) {
      const seeded = createSeededStore();
      localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(seeded));
      return seeded;
    }
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.items)) {
      return createSeededStore();
    }
    return {
      version: 1,
      seeded: Boolean(parsed.seeded),
      items: parsed.items,
    };
  } catch {
    return { version: 1, seeded: true, items: [] };
  }
}

function writeStore(store) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(store));
    window.dispatchEvent(new CustomEvent(NOTES_EVENT, { detail: getActiveNotesFromStore(store) }));
  } catch {
    // Ignore storage quota/private mode errors
  }
}

function getActiveNotesFromStore(store) {
  return store.items
    .filter((n) => !n.deleted)
    .sort((a, b) => {
      if (Boolean(a.pinned) !== Boolean(b.pinned)) return a.pinned ? -1 : 1;
      return (b.updatedAt || 0) - (a.updatedAt || 0);
    });
}

export function loadNotes() {
  return getActiveNotesFromStore(readStore());
}

export function loadAllNotesIncludingDeleted() {
  return readStore().items;
}

export function replaceAllNotes(items) {
  const store = {
    version: 1,
    seeded: true,
    items: Array.isArray(items) ? items : [],
  };
  writeStore(store);
  return getActiveNotesFromStore(store);
}

export function createNote({
  topicSlug = 'general',
  title = '',
  content = '',
  imageData = '',
  color = 'default',
  pinned = false,
}) {
  const store = readStore();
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

  store.items = [note, ...store.items];
  writeStore(store);
  return note;
}

export function updateNote(id, patch) {
  const store = readStore();
  let updated = null;
  store.items = store.items.map((item) => {
    if (item.id !== id) return item;
    updated = {
      ...item,
      ...patch,
      updatedAt: Date.now(),
    };
    return updated;
  });
  writeStore(store);
  return updated;
}

export function deleteNote(id) {
  const store = readStore();
  store.items = store.items.map((item) =>
    item.id === id ? { ...item, deleted: true, updatedAt: Date.now() } : item
  );
  writeStore(store);
}

export function pinCommandToNotes({ topicSlug = 'general', topicTitle = '', command, description = '' }) {
  const store = readStore();
  const line = description ? `\`${command}\` — ${description}` : `\`${command}\``;
  const existing = store.items.find(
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
  for (const note of notes) {
    const key = note.topicSlug || 'general';
    if (!grouped.has(key)) grouped.set(key, []);
    grouped.get(key).push(note);
  }

  const lines = ['# GitArena — Keep Notes', ''];
  for (const [slug, groupNotes] of grouped.entries()) {
    const sectionTitle = slug === 'general' ? 'General Notes' : topicTitlesBySlug[slug] || slug;
    lines.push(`## ${sectionTitle}`, '');
    for (const note of groupNotes) {
      lines.push(`### ${note.title || 'Untitled Note'}`);
      if (note.content) {
        lines.push('', note.content);
      }
      lines.push('');
    }
  }
  return lines.join('\n');
}

export function compressNoteImage(file, maxWidth = 880, quality = 0.8) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type?.startsWith('image/')) {
      reject(new Error('Please select a valid image file.'));
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file.'));
      img.onload = () => {
        const ratio = img.width > maxWidth ? maxWidth / img.width : 1;
        const w = Math.max(1, Math.round(img.width * ratio));
        const h = Math.max(1, Math.round(img.height * ratio));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result || ''));
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        const webp = canvas.toDataURL('image/webp', quality);
        if (webp.startsWith('data:image/webp')) {
          resolve(webp);
        } else {
          resolve(canvas.toDataURL('image/jpeg', quality));
        }
      };
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
  });
}
