import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

export default function TopicDropdown({
  value,
  onChange,
  options = [],
  ariaLabel = 'Select option',
  compact = false,
  dropUp = false,
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const selected = options.find((opt) => opt.value === value) || options[0];

  return (
    <div
      ref={rootRef}
      className={`kn-dd ${compact ? 'is-compact' : ''} ${dropUp ? 'is-dropup' : ''} ${
        open ? 'is-open' : ''
      }`}
    >
      <button
        type="button"
        className="kn-dd-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="kn-dd-value">{selected ? selected.label : 'Select'}</span>
        <ChevronDown size={15} strokeWidth={2.5} className="kn-dd-chevron" />
      </button>

      {open && (
        <ul className="kn-dd-menu" role="listbox" aria-label={ariaLabel}>
          {options.map((opt) => {
            const active = opt.value === value;
            return (
              <li key={opt.value}>
                <button
                  type="button"
                  role="option"
                  aria-selected={active}
                  className={`kn-dd-option ${active ? 'is-active' : ''}`}
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                >
                  <span className="kn-dd-opt-label">{opt.label}</span>
                  {active && <Check size={14} strokeWidth={2.8} className="kn-dd-check" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
