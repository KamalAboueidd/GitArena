import { useEffect, useState } from 'react';
import { Star } from 'lucide-react';
import {
  loadStarredCommands,
  STARRED_EVENT,
  STARRED_OPEN_EVENT,
} from '../utils/starred-commands';

export default function StarredBadgeButton() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(loadStarredCommands().length);
    const onChange = (e) => {
      const next = Array.isArray(e.detail) ? e.detail : loadStarredCommands();
      setCount(next.length);
    };
    window.addEventListener(STARRED_EVENT, onChange);
    return () => window.removeEventListener(STARRED_EVENT, onChange);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent(STARRED_OPEN_EVENT))}
      className="brutal-badge"
      style={{
        backgroundColor: count > 0 ? 'var(--color-accent-secondary)' : 'var(--color-surface)',
        cursor: 'pointer',
        gap: '0.35rem',
      }}
      title="عرض الأوامر المفضلة"
    >
      <Star size={12} strokeWidth={2.75} fill={count > 0 ? 'currentColor' : 'none'} />
      <span>FAVORITES ({count})</span>
    </button>
  );
}
