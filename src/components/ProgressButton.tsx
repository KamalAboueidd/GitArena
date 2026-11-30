import { useEffect, useState } from 'react';
import { CheckCircle2, Circle } from 'lucide-react';
import { getCompletedSlugs, PROGRESS_EVENT, toggleTopicCompleted } from '../utils/progress';

interface ProgressButtonProps {
  slug: string;
}

export default function ProgressButton({ slug }: ProgressButtonProps) {
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    setCompleted(getCompletedSlugs().includes(slug));

    const handleUpdate = (e: Event) => {
      const custom = e as CustomEvent<string[]>;
      if (Array.isArray(custom.detail)) {
        setCompleted(custom.detail.includes(slug));
      } else {
        setCompleted(getCompletedSlugs().includes(slug));
      }
    };

    window.addEventListener(PROGRESS_EVENT, handleUpdate);
    return () => window.removeEventListener(PROGRESS_EVENT, handleUpdate);
  }, [slug]);

  const handleToggle = () => {
    const next = toggleTopicCompleted(slug);
    setCompleted(next.includes(slug));
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className={`brutal-btn ${completed ? 'brutal-btn-secondary' : ''}`}
      aria-pressed={completed}
      style={{
        gap: '0.5rem',
        fontSize: '0.875rem',
      }}
    >
      {completed ? (
        <CheckCircle2 size={18} strokeWidth={2.5} />
      ) : (
        <Circle size={18} strokeWidth={2.5} />
      )}
      <span>{completed ? 'Completed' : 'Mark as Studied'}</span>
    </button>
  );
}
