import { useEffect, useState } from 'react';
import { getCompletedSlugs, PROGRESS_EVENT } from '../utils/progress';

interface ProgressBarProps {
  total: number;
  compact?: boolean;
}

export default function ProgressBar({ total, compact = false }: ProgressBarProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(getCompletedSlugs().length);

    const handleUpdate = (e: Event) => {
      const custom = e as CustomEvent<string[]>;
      if (Array.isArray(custom.detail)) {
        setCount(custom.detail.length);
      } else {
        setCount(getCompletedSlugs().length);
      }
    };

    window.addEventListener(PROGRESS_EVENT, handleUpdate);
    return () => window.removeEventListener(PROGRESS_EVENT, handleUpdate);
  }, []);

  const pct = total > 0 ? Math.min(100, Math.round((count / total) * 100)) : 0;

  return (
    <div style={{ width: '100%' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '0.45rem',
          fontFamily: 'var(--font-mono)',
          fontSize: compact ? '0.72rem' : '0.78rem',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
        }}
      >
        <span>Study Progress</span>
        <span>
          {count}/{total} ({pct}%)
        </span>
      </div>
      <div
        style={{
          width: '100%',
          height: compact ? '10px' : '14px',
          backgroundColor: 'var(--color-surface-alt)',
          border: '2px solid var(--color-border)',
          borderRadius: '2px',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${pct}%`,
            height: '100%',
            backgroundColor: 'var(--color-accent-secondary)',
            borderRight: pct > 0 && pct < 100 ? '2px solid var(--color-border)' : 'none',
            transition: 'width 0.25s ease',
          }}
        />
      </div>
    </div>
  );
}
