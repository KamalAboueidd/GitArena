import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CopyButtonProps {
  text: string;
  label?: string;
  compact?: boolean;
}

export default function CopyButton({ text, label = 'نسخ', compact = false }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy ${text}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.35rem',
        fontFamily: 'var(--font-mono)',
        fontSize: compact ? '0.72rem' : '0.78rem',
        fontWeight: 700,
        textTransform: 'uppercase',
        letterSpacing: '0.04em',
        padding: compact ? '0.28rem 0.55rem' : '0.38rem 0.72rem',
        border: '2px solid var(--color-border)',
        borderRadius: '2px',
        backgroundColor: copied ? 'var(--color-accent-secondary)' : 'var(--color-surface)',
        color: copied ? 'var(--color-accent-secondary-fg)' : 'var(--color-foreground)',
        boxShadow: '2px 2px 0px var(--color-border)',
        transition: 'transform 0.1s ease, background-color 0.12s ease',
        cursor: 'pointer',
        flexShrink: 0,
      }}
    >
      {copied ? <Check size={13} strokeWidth={2.75} /> : <Copy size={13} strokeWidth={2.5} />}
      <span>{copied ? 'تم النسخ!' : label}</span>
    </button>
  );
}
