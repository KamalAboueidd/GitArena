import { useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';

const COMMAND_PREFIXES = [
  'git ',
  'gh ',
  'npm ',
  'npx ',
  'yarn ',
  'pnpm ',
  'bun ',
  'node ',
  'cd ',
  'mkdir ',
  'rmdir ',
  'ls',
  'dir',
  'pwd',
  'rm ',
  'cp ',
  'mv ',
  'touch ',
  'cat ',
  'echo ',
  'grep ',
  'rg ',
  'curl ',
  'ssh ',
  'scp ',
  'docker ',
  'kubectl ',
  'wrangler ',
];

const ARABIC_RE = /[\u0600-\u06FF]/;

export function isCommandLine(rawLine) {
  const trimmed = String(rawLine || '').trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('$ ') && trimmed.length > 2) return true;
  if (trimmed.startsWith('`') && trimmed.endsWith('`') && trimmed.length > 2 && !trimmed.slice(1, -1).includes('`')) {
    const inner = trimmed.slice(1, -1).trim();
    if (!ARABIC_RE.test(inner) && inner.length <= 120) return true;
  }
  if (ARABIC_RE.test(trimmed)) return false;

  const lower = trimmed.toLowerCase();
  if (lower === 'ls' || lower === 'pwd' || lower === 'dir') return true;
  return COMMAND_PREFIXES.some((prefix) => lower.startsWith(prefix));
}

export function stripCommandPrefix(rawLine) {
  let s = String(rawLine || '').trim();
  if (s.startsWith('`') && s.endsWith('`') && s.length > 2) {
    s = s.slice(1, -1).trim();
  }
  if (s.startsWith('$ ')) {
    s = s.slice(2).trim();
  }
  return s;
}

function CommandField({ command }) {
  const [copied, setCopied] = useState(false);

  function handleCopy() {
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
  return text
    .split('\n')
    .filter((line) => isCommandLine(line))
    .map((line) => stripCommandPrefix(line));
}

export default function NoteRichContent({ content }) {
  if (!content) return null;

  const lines = String(content).split('\n');
  const blocks = [];
  let inFence = false;
  let fenceLines = [];

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    const trimmed = line.trim();

    if (trimmed.startsWith('```')) {
      if (inFence) {
        const cmdText = fenceLines.join('\n').trim();
        if (cmdText) {
          blocks.push({ type: 'command', value: cmdText, key: `fence-${i}` });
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
      blocks.push({ type: 'command', value: stripCommandPrefix(line), key: `cmd-${i}` });
    } else if (trimmed.startsWith('- ') || trimmed.startsWith('• ')) {
      blocks.push({ type: 'bullet', value: trimmed.slice(2), key: `bul-${i}` });
    } else {
      blocks.push({ type: 'line', value: line, key: `line-${i}` });
    }
  }

  if (inFence && fenceLines.length > 0) {
    blocks.push({ type: 'command', value: fenceLines.join('\n').trim(), key: 'fence-end' });
  }

  return (
    <div className="kn-rich-content">
      {blocks.map((block) => {
        if (block.type === 'command') {
          return <CommandField key={block.key} command={block.value} />;
        }
        if (block.type === 'bullet') {
          return (
            <div key={block.key} className="kn-note-bullet">
              <span className="kn-bullet-dot" aria-hidden="true">
                •
              </span>
              <span>{renderInlineRich(block.value)}</span>
            </div>
          );
        }
        if (!block.value.trim()) {
          return <div key={block.key} className="kn-note-spacer" />;
        }
        return (
          <div key={block.key} className="kn-note-line">
            {renderInlineRich(block.value)}
          </div>
        );
      })}
    </div>
  );
}
