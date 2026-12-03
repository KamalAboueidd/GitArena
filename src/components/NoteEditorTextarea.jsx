import { useMemo, useRef, useState } from 'react';
import { Bold, Code, Highlighter, Italic, List, Terminal } from 'lucide-react';
import { detectCommandsInText } from './NoteRichContent';

export default function NoteEditorTextarea({
  value,
  onChange,
  onPaste,
  rows = 4,
  placeholder = 'Write a note, type a git command (auto-styled), or select text to format...',
}) {
  const textareaRef = useRef(null);
  const [selection, setSelection] = useState({ start: 0, end: 0, text: '' });

  const detectedCommands = useMemo(() => detectCommandsInText(value), [value]);

  function syncSelection() {
    const el = textareaRef.current;
    if (!el) return;
    const start = el.selectionStart || 0;
    const end = el.selectionEnd || 0;
    const text = start < end ? value.slice(start, end) : '';
    setSelection({ start, end, text });
  }

  function applyFormat(kind) {
    const el = textareaRef.current;
    if (!el) return;
    const start = el.selectionStart ?? selection.start;
    const end = el.selectionEnd ?? selection.end;
    if (start >= end) return;

    const selected = value.slice(start, end);
    let replacement = selected;

    if (kind === 'bold') {
      replacement = `**${selected}**`;
    } else if (kind === 'italic') {
      replacement = `*${selected}*`;
    } else if (kind === 'highlight') {
      replacement = `==${selected}==`;
    } else if (kind === 'code') {
      replacement = `\`${selected}\``;
    } else if (kind === 'command') {
      const lines = selected
        .split('\n')
        .map((l) => {
          const t = l.trim();
          if (!t) return '';
          return t.startsWith('$ ') ? t : `$ ${t}`;
        })
        .join('\n');
      replacement = lines;
    } else if (kind === 'list') {
      replacement = selected
        .split('\n')
        .map((l) => (l.trim() && !l.trim().startsWith('- ') ? `- ${l.trim()}` : l))
        .join('\n');
    }

    const nextValue = value.slice(0, start) + replacement + value.slice(end);
    onChange(nextValue);

    requestAnimationFrame(() => {
      if (!textareaRef.current) return;
      textareaRef.current.focus();
      const caret = start + replacement.length;
      textareaRef.current.setSelectionRange(caret, caret);
      setSelection({ start: caret, end: caret, text: '' });
    });
  }

  const hasSelection = selection.text.trim().length > 0;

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
            className="kn-sel-btn"
            onClick={() => applyFormat('highlight')}
            title="Highlight"
            aria-label="Highlight"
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
        value={value}
        onChange={(e) => {
          onChange(e.target.value);
          requestAnimationFrame(syncSelection);
        }}
        onSelect={syncSelection}
        onKeyUp={syncSelection}
        onMouseUp={syncSelection}
        onPaste={onPaste}
        placeholder={placeholder}
        className="kn-editor-textarea"
      />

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
