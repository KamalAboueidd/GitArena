import { useEffect, useMemo, useRef, useState } from 'react';
import { Bold, Code, Highlighter, Italic, List, Terminal, X } from 'lucide-react';
import { detectCommandsInText } from './NoteRichContent';

function decodeHighlights(encoded) {
  const raw = String(encoded || '');
  const ranges = [];
  let plain = '';
  let lastIdx = 0;
  const re = /==([^=\n]+)==/g;
  let match;

  while ((match = re.exec(raw)) !== null) {
    plain += raw.slice(lastIdx, match.index);
    const start = plain.length;
    plain += match[1];
    const end = plain.length;
    if (end > start) {
      ranges.push({ start, end });
    }
    lastIdx = match.index + match[0].length;
  }

  plain += raw.slice(lastIdx);
  return { plain, ranges };
}

function normalizeRanges(ranges, maxLen) {
  const valid = ranges
    .map((r) => ({
      start: Math.max(0, Math.min(maxLen, r.start)),
      end: Math.max(0, Math.min(maxLen, r.end)),
    }))
    .filter((r) => r.end > r.start)
    .sort((a, b) => a.start - b.start || a.end - b.end);

  const merged = [];
  for (const r of valid) {
    const prev = merged[merged.length - 1];
    if (prev && r.start <= prev.end) {
      prev.end = Math.max(prev.end, r.end);
    } else {
      merged.push({ ...r });
    }
  }
  return merged;
}

function encodeHighlights(plain, ranges) {
  const merged = normalizeRanges(ranges, plain.length);
  if (merged.length === 0) return plain;

  let out = '';
  let pos = 0;
  for (const r of merged) {
    out += plain.slice(pos, r.start);
    const slice = plain.slice(r.start, r.end);
    if (slice.includes('\n')) {
      // Keep ==...== valid per line (NoteRichContent matches single-line ==...==)
      out += slice
        .split('\n')
        .map((line) => (line.trim() ? `==${line}==` : line))
        .join('\n');
    } else {
      out += `==${slice}==`;
    }
    pos = r.end;
  }
  out += plain.slice(pos);
  return out;
}

function shiftRanges(oldPlain, newPlain, ranges) {
  if (!ranges || ranges.length === 0) return [];
  if (oldPlain === newPlain) return ranges;

  let prefix = 0;
  const minLen = Math.min(oldPlain.length, newPlain.length);
  while (prefix < minLen && oldPlain[prefix] === newPlain[prefix]) {
    prefix++;
  }

  let suffix = 0;
  const oldRem = oldPlain.length - prefix;
  const newRem = newPlain.length - prefix;
  const maxSuffix = Math.min(oldRem, newRem);
  while (
    suffix < maxSuffix &&
    oldPlain[oldPlain.length - 1 - suffix] === newPlain[newPlain.length - 1 - suffix]
  ) {
    suffix++;
  }

  const oldEditEnd = oldPlain.length - suffix;
  const delta = newPlain.length - oldPlain.length;

  const shifted = [];
  for (const r of ranges) {
    if (r.end <= prefix) {
      shifted.push({ ...r });
    } else if (r.start >= oldEditEnd) {
      shifted.push({ start: r.start + delta, end: r.end + delta });
    } else {
      const nextStart = Math.min(r.start, prefix);
      const nextEnd = Math.max(nextStart, r.end + delta);
      if (nextEnd > nextStart) {
        shifted.push({ start: nextStart, end: nextEnd });
      }
    }
  }
  return normalizeRanges(shifted, newPlain.length);
}

export default function NoteEditorTextarea({
  value,
  onChange,
  onPaste,
  rows = 4,
  placeholder = 'Write a note, type a git command (auto-styled), or select text to format...',
}) {
  const textareaRef = useRef(null);
  const lastEncodedRef = useRef(value || '');
  const [{ plain, ranges }, setEditorState] = useState(() => decodeHighlights(value || ''));
  const [selection, setSelection] = useState({ start: 0, end: 0, text: '' });

  useEffect(() => {
    const incoming = value || '';
    if (incoming !== lastEncodedRef.current) {
      lastEncodedRef.current = incoming;
      setEditorState(decodeHighlights(incoming));
    }
  }, [value]);

  const detectedCommands = useMemo(() => detectCommandsInText(plain), [plain]);

  function commitPlainAndRanges(nextPlain, nextRanges) {
    const cleanRanges = normalizeRanges(nextRanges, nextPlain.length);
    const encoded = encodeHighlights(nextPlain, cleanRanges);
    lastEncodedRef.current = encoded;
    setEditorState({ plain: nextPlain, ranges: cleanRanges });
    onChange(encoded);
  }

  function syncSelection(srcPlain = plain) {
    const el = textareaRef.current;
    if (!el) return;
    const start = el.selectionStart || 0;
    const end = el.selectionEnd || 0;
    const text = start < end ? srcPlain.slice(start, end) : '';
    setSelection({ start, end, text });
  }

  function applyFormat(kind) {
    const el = textareaRef.current;
    if (!el) return;
    const start = el.selectionStart ?? selection.start;
    const end = el.selectionEnd ?? selection.end;
    if (start >= end) return;

    if (kind === 'highlight') {
      const overlaps = ranges.some((r) => r.start < end && r.end > start);
      let nextRanges;
      if (overlaps) {
        // Toggle off overlapping highlight cleanly
        nextRanges = ranges.filter((r) => !(r.start < end && r.end > start));
      } else {
        nextRanges = [...ranges, { start, end }];
      }
      commitPlainAndRanges(plain, nextRanges);
      requestAnimationFrame(() => {
        if (!textareaRef.current) return;
        textareaRef.current.focus();
        textareaRef.current.setSelectionRange(end, end);
        setSelection({ start: end, end, text: '' });
      });
      return;
    }

    const selected = plain.slice(start, end);
    let replaceFrom = start;
    let replaceTo = end;
    let replacement = selected;

    if (kind === 'bold') {
      replacement = `**${selected}**`;
    } else if (kind === 'italic') {
      replacement = `*${selected}*`;
    } else if (kind === 'code') {
      replacement = `\`${selected}\``;
    } else if (kind === 'command') {
      const cmdLines = selected
        .split('\n')
        .map((l) => l.trim().replace(/^(?:\$\s*)+/, ''))
        .filter(Boolean)
        .map((l) => `$ ${l}`);
      if (cmdLines.length === 0) return;

      const formatted = cmdLines.join('\n');
      const lineStart = plain.lastIndexOf('\n', start - 1) + 1;
      const beforeRaw = plain.slice(lineStart, start);
      const beforeCleaned = beforeRaw.replace(/(?:\$\s*)+$/, '').trimEnd();

      const rawLineEnd = plain.indexOf('\n', end);
      const lineEnd = rawLineEnd === -1 ? plain.length : rawLineEnd;
      const afterRaw = plain.slice(end, lineEnd).trimStart();

      replaceFrom = lineStart;
      replaceTo = end;

      const prefix = beforeCleaned ? `${beforeCleaned}\n` : '';
      const suffix = afterRaw ? '\n' : '';
      replacement = `${prefix}${formatted}${suffix}`;
    } else if (kind === 'list') {
      replacement = selected
        .split('\n')
        .map((l) => (l.trim() && !l.trim().startsWith('- ') ? `- ${l.trim()}` : l))
        .join('\n');
    }

    const nextPlain = plain.slice(0, replaceFrom) + replacement + plain.slice(replaceTo);
    const nextRanges = shiftRanges(plain, nextPlain, ranges);
    commitPlainAndRanges(nextPlain, nextRanges);

    requestAnimationFrame(() => {
      if (!textareaRef.current) return;
      textareaRef.current.focus();
      const caret = replaceFrom + replacement.length;
      textareaRef.current.setSelectionRange(caret, caret);
      setSelection({ start: caret, end: caret, text: '' });
    });
  }

  function removeHighlightRange(idxToRemove) {
    const nextRanges = ranges.filter((_, i) => i !== idxToRemove);
    commitPlainAndRanges(plain, nextRanges);
  }

  const hasSelection = selection.text.trim().length > 0;
  const selectionIsHighlighted =
    hasSelection && ranges.some((r) => r.start < selection.end && r.end > selection.start);

  return (
    <div className="kn-editor-field-wrap">
      {hasSelection && (
        <div
          className="kn-selection-toolbar"
          role="toolbar"
          aria-label="Text formatting options"
          onMouseDown={(e) => e.preventDefault()}
        >
          <button
            type="button"
            className="kn-sel-btn"
            onClick={() => applyFormat('bold')}
            title="Bold"
            aria-label="Bold"
          >
            <Bold size={13} strokeWidth={2.7} />
            <span>Bold</span>
          </button>
          <button
            type="button"
            className="kn-sel-btn"
            onClick={() => applyFormat('italic')}
            title="Italic"
            aria-label="Italic"
          >
            <Italic size={13} strokeWidth={2.5} />
          </button>
          <button
            type="button"
            className={`kn-sel-btn ${selectionIsHighlighted ? 'is-cmd' : ''}`}
            onClick={() => applyFormat('highlight')}
            title={selectionIsHighlighted ? 'Remove highlight' : 'Highlight'}
            aria-label={selectionIsHighlighted ? 'Remove highlight' : 'Highlight'}
          >
            <Highlighter size={13} strokeWidth={2.5} />
          </button>
          <button
            type="button"
            className="kn-sel-btn"
            onClick={() => applyFormat('code')}
            title="Inline Code"
            aria-label="Inline Code"
          >
            <Code size={13} strokeWidth={2.5} />
          </button>
          <button
            type="button"
            className="kn-sel-btn is-cmd"
            onClick={() => applyFormat('command')}
            title="Format as Command Field"
            aria-label="Format as Command Field"
          >
            <Terminal size={13} strokeWidth={2.5} />
            <span>Command</span>
          </button>
          <button
            type="button"
            className="kn-sel-btn"
            onClick={() => applyFormat('list')}
            title="Bullet List"
            aria-label="Bullet List"
          >
            <List size={13} strokeWidth={2.5} />
          </button>
        </div>
      )}

      <textarea
        ref={textareaRef}
        rows={rows}
        value={plain}
        onChange={(e) => {
          const nextPlain = e.target.value;
          const nextRanges = shiftRanges(plain, nextPlain, ranges);
          commitPlainAndRanges(nextPlain, nextRanges);
          requestAnimationFrame(() => syncSelection(nextPlain));
        }}
        onSelect={() => syncSelection()}
        onKeyUp={() => syncSelection()}
        onMouseUp={() => syncSelection()}
        onPaste={onPaste}
        placeholder={placeholder}
        className="kn-editor-textarea"
      />

      {ranges.length > 0 && (
        <div className="kn-hl-pills-row" aria-live="polite">
          {ranges.map((r, idx) => {
            const label = plain.slice(r.start, r.end).trim();
            if (!label) return null;
            return (
              <span key={`${r.start}-${r.end}-${idx}`} className="kn-hl-chip">
                <Highlighter size={11} strokeWidth={2.5} />
                <span>{label.length > 28 ? `${label.slice(0, 28)}…` : label}</span>
                <button
                  type="button"
                  onClick={() => removeHighlightRange(idx)}
                  className="kn-hl-chip-x"
                  title="Remove highlight"
                  aria-label={`Remove highlight for ${label}`}
                >
                  <X size={11} strokeWidth={2.6} />
                </button>
              </span>
            );
          })}
        </div>
      )}

      {detectedCommands.length > 0 && (
        <div className="kn-cmd-detect-pill" aria-live="polite">
          <Terminal size={12} strokeWidth={2.6} />
          <span>
            {detectedCommands.length === 1
              ? 'Command detected — will render as a Command field'
              : `${detectedCommands.length} commands detected — will render as Command fields`}
          </span>
        </div>
      )}
    </div>
  );
}
