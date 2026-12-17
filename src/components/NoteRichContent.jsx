import { useState } from 'react';
import { Check, Copy, GripVertical } from 'lucide-react';
import { getAllCommands } from '../data/topics';

const IMAGE_MARKER = '[[IMAGE]]';
const ARABIC_RE = /[\u0600-\u06FF]/;

const STANDARD_GIT_SUBCOMMANDS = [
  'init', 'clone', 'status', 'add', 'commit', 'push', 'pull', 'fetch',
  'branch', 'checkout', 'switch', 'merge', 'rebase', 'stash', 'tag', 'log',
  'diff', 'reset', 'revert', 'restore', 'remote', 'config', 'show', 'blame',
  'cherry-pick', 'bisect', 'rm', 'mv', 'clean', 'reflog', 'submodule',
  'worktree', 'shortlog', 'describe', 'archive', 'help', 'version',
  '--version', '-v', 'grep', 'rev-parse', 'ls-files', 'gc', 'fsck',
];

const KNOWN_GH_SUBCOMMANDS = new Set([
  'pr', 'issue', 'repo', 'auth', 'clone', 'gist', 'release', 'run',
  'workflow', 'status', 'browse', 'api', '--version', 'version',
]);

const KNOWN_NPM_TOOLS = new Set(['npm', 'npx', 'yarn', 'pnpm', 'bun']);

const KNOWN_SHELL_COMMANDS = new Set([
  'cd', 'mkdir', 'rmdir', 'ls', 'dir', 'pwd', 'rm', 'cp', 'mv',
  'touch', 'cat', 'echo', 'grep', 'rg', 'curl', 'ssh', 'ssh-keygen',
  'scp', 'wrangler', 'node', 'clear',
]);

const KNOWN_GIT_SUBCOMMANDS = (() => {
  const set = new Set(STANDARD_GIT_SUBCOMMANDS);
  try {
    for (const entry of getAllCommands()) {
      const cmd = String(entry?.command || '').trim();
      const parts = cmd.split(/\s+/);
      if (parts[0]?.toLowerCase() === 'git' && parts[1]) {
        set.add(parts[1].toLowerCase());
      }
    }
  } catch {
    // Fallback to STANDARD_GIT_SUBCOMMANDS
  }
  return set;
})();

export function isCommandLine(rawLine) {
  const trimmed = String(rawLine || '').trim();
  if (!trimmed || trimmed === IMAGE_MARKER) return false;

  // Explicit command prompt `$ ...`
  if (trimmed.startsWith('$ ') && trimmed.length > 2) return true;

  // Explicit inline-code line `` `...` ``
  if (
    trimmed.startsWith('`') &&
    trimmed.endsWith('`') &&
    trimmed.length > 2 &&
    !trimmed.slice(1, -1).includes('`')
  ) {
    const inner = trimmed.slice(1, -1).trim();
    if (!ARABIC_RE.test(inner) && inner.length <= 140) return true;
  }

  if (ARABIC_RE.test(trimmed)) return false;

  const tokens = trimmed.split(/\s+/);
  const head = (tokens[0] || '').toLowerCase();
  const sub = (tokens[1] || '').toLowerCase();

  if (head === 'git') {
    return Boolean(sub && KNOWN_GIT_SUBCOMMANDS.has(sub));
  }
  if (head === 'gh') {
    return Boolean(sub && KNOWN_GH_SUBCOMMANDS.has(sub));
  }
  if (KNOWN_NPM_TOOLS.has(head)) {
    return tokens.length >= 2;
  }
  if (KNOWN_SHELL_COMMANDS.has(head)) {
    return true;
  }

  return false;
}

export function stripCommandPrefix(rawLine) {
  let s = String(rawLine || '').trim();
  if (s.startsWith('`') && s.endsWith('`') && s.length > 2) {
    s = s.slice(1, -1).trim();
  }
  while (/^\$\s*/.test(s)) {
    s = s.replace(/^\$\s*/, '');
  }
  return s.trim();
}

function CommandField({ command }) {
  const [copied, setCopied] = useState(false);

  function handleCopy(e) {
    e.stopPropagation();
    if (!command || typeof navigator === 'undefined') return;
    navigator.clipboard?.writeText(command).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    });
  }

  return (
    <div className="kn-cmd-field" role="region" aria-label="Command">
      <span className="kn-cmd-prompt" aria-hidden="true">
        $
      </span>
      <code className="kn-cmd-text">{command}</code>
      <button
        type="button"
        className="kn-cmd-copy-btn"
        onClick={handleCopy}
        title={copied ? 'Copied!' : 'Copy command'}
        aria-label={copied ? 'Copied command' : 'Copy command'}
      >
        {copied ? <Check size={12} strokeWidth={2.7} /> : <Copy size={12} strokeWidth={2.4} />}
      </button>
    </div>
  );
}

function renderInlineRich(text) {
  if (!text) return null;
  const tokenRe = /(\*\*[^*]+\*\*|\*[^*]+\*|==[^=]+==|`[^`]+`)/g;
  const parts = text.split(tokenRe);

  return parts.map((part, idx) => {
    if (!part) return null;
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={idx}>{part.slice(1, -1)}</em>;
    }
    if (part.startsWith('==') && part.endsWith('==') && part.length > 4) {
      return (
        <mark key={idx} className="kn-highlight">
          {part.slice(2, -2)}
        </mark>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code key={idx} className="kn-inline-code">
          {part.slice(1, -1)}
        </code>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

export function detectCommandsInText(text) {
  if (!text) return [];
  const found = [];
  for (const line of String(text).split('\n')) {
    if (isCommandLine(line)) {
      found.push(stripCommandPrefix(line));
    } else {
      const inlineMatch = line.match(/^(.+?\S)\s+((?:\$\s+)+[a-zA-Z0-9_./~-].*)$/);
      if (inlineMatch) {
        found.push(stripCommandPrefix(inlineMatch[2]));
      }
    }
  }
  return found;
}

function parseBlocks(content, hasImage) {
  const lines = String(content || '').split('\n');
  const blocks = [];
  let inFence = false;
  let fenceLines = [];
  let sawImageMarker = false;

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    const trimmed = line.trim();

    if (trimmed === IMAGE_MARKER) {
      if (hasImage && !sawImageMarker) {
        blocks.push({ type: 'image', raw: IMAGE_MARKER, key: `img-${i}` });
        sawImageMarker = true;
      }
      continue;
    }

    if (trimmed.startsWith('```')) {
      if (inFence) {
        const cmdText = fenceLines.join('\n').trim();
        if (cmdText) {
          blocks.push({
            type: 'command',
            value: cmdText,
            raw: `\`\`\`\n${cmdText}\n\`\`\``,
            key: `fence-${i}`,
          });
        }
        inFence = false;
        fenceLines = [];
      } else {
        inFence = true;
        fenceLines = [];
      }
      continue;
    }

    if (inFence) {
      fenceLines.push(line);
      continue;
    }

    if (isCommandLine(line)) {
      blocks.push({
        type: 'command',
        value: stripCommandPrefix(line),
        raw: line,
        key: `cmd-${i}`,
      });
    } else {
      const inlineCmdMatch = line.match(/^(.+?\S)\s+((?:\$\s+)+[a-zA-Z0-9_./~-].*)$/);
      if (inlineCmdMatch) {
        const prefixText = inlineCmdMatch[1].trim();
        const cmdVal = stripCommandPrefix(inlineCmdMatch[2]);
        blocks.push({
          type: 'line',
          value: prefixText,
          raw: prefixText,
          key: `line-pre-${i}`,
        });
        blocks.push({
          type: 'command',
          value: cmdVal,
          raw: `$ ${cmdVal}`,
          key: `cmd-inline-${i}`,
        });
      } else if (trimmed.startsWith('- ') || trimmed.startsWith('• ')) {
        blocks.push({
          type: 'bullet',
          value: trimmed.slice(2),
          raw: line,
          key: `bul-${i}`,
        });
      } else if (trimmed) {
        blocks.push({
          type: 'line',
          value: line,
          raw: line,
          key: `line-${i}`,
        });
      }
    }
  }

  if (inFence && fenceLines.length > 0) {
    const cmdText = fenceLines.join('\n').trim();
    blocks.push({
      type: 'command',
      value: cmdText,
      raw: `\`\`\`\n${cmdText}\n\`\`\``,
      key: 'fence-end',
    });
  }

  if (hasImage && !sawImageMarker) {
    blocks.unshift({ type: 'image', raw: IMAGE_MARKER, key: 'img-top' });
  }

  return blocks;
}

export default function NoteRichContent({
  content = '',
  imageData = '',
  imageAlt = 'Note image',
  onImageClick,
  onReorder,
}) {
  const [dragIdx, setDragIdx] = useState(null);
  const [overIdx, setOverIdx] = useState(null);

  const hasImage = Boolean(imageData);
  const blocks = parseBlocks(content, hasImage);

  if (blocks.length === 0) return null;

  const canReorder = typeof onReorder === 'function' && blocks.length > 1;

  function handleDrop(targetIdx) {
    if (!canReorder || dragIdx === null || dragIdx === targetIdx) {
      setDragIdx(null);
      setOverIdx(null);
      return;
    }
    const next = [...blocks];
    const [moved] = next.splice(dragIdx, 1);
    next.splice(targetIdx, 0, moved);
    const nextContent = next.map((b) => b.raw).join('\n');
    setDragIdx(null);
    setOverIdx(null);
    onReorder(nextContent);
  }

  return (
    <div className="kn-rich-content">
      {blocks.map((block, idx) => {
        const isDragging = dragIdx === idx;
        const isOver = overIdx === idx && dragIdx !== null && dragIdx !== idx;

        return (
          <div
            key={block.key}
            draggable={canReorder}
            onDragStart={(e) => {
              if (!canReorder) return;
              setDragIdx(idx);
              e.dataTransfer.effectAllowed = 'move';
              e.dataTransfer.setData('text/plain', String(idx));
            }}
            onDragOver={(e) => {
              if (!canReorder || dragIdx === null) return;
              e.preventDefault();
              if (overIdx !== idx) setOverIdx(idx);
            }}
            onDrop={(e) => {
              if (!canReorder) return;
              e.preventDefault();
              handleDrop(idx);
            }}
            onDragEnd={() => {
              setDragIdx(null);
              setOverIdx(null);
            }}
            className={`kn-draggable-block ${canReorder ? 'is-movable' : ''} ${
              isDragging ? 'is-dragging' : ''
            } ${isOver ? 'is-drag-over' : ''}`}
          >
            {canReorder && (
              <span
                className="kn-drag-handle"
                title="Drag to reorder"
                aria-hidden="true"
              >
                <GripVertical size={13} strokeWidth={2.3} />
              </span>
            )}

            <div className="kn-block-inner">
              {block.type === 'image' ? (
                <button
                  type="button"
                  className="kn-note-media-frame kn-media-btn"
                  onClick={() => onImageClick?.()}
                  title="Click to enlarge or drag to move"
                >
                  <img src={imageData} alt={imageAlt} className="kn-note-media-img" />
                </button>
              ) : block.type === 'command' ? (
                <CommandField command={block.value} />
              ) : block.type === 'bullet' ? (
                <div className="kn-note-bullet">
                  <span className="kn-bullet-dot" aria-hidden="true">
                    •
                  </span>
                  <span>{renderInlineRich(block.value)}</span>
                </div>
              ) : (
                <div className="kn-note-line">{renderInlineRich(block.value)}</div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
