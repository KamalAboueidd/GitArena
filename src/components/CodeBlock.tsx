import CopyButton from './CopyButton';

interface CodeBlockProps {
  code: string;
  label?: string;
}

export default function CodeBlock({ code, label = 'TERMINAL' }: CodeBlockProps) {
  return (
    <div
      style={{
        border: '2.5px solid var(--color-border)',
        borderRadius: '4px',
        boxShadow: '4px 4px 0px var(--color-border)',
        overflow: 'hidden',
        backgroundColor: 'var(--color-code-bg)',
        marginTop: '0.85rem',
        marginBottom: '1rem',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
          padding: '0.5rem 0.85rem',
          backgroundColor: 'var(--color-surface-alt)',
          borderBottom: '2px solid var(--color-border)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
          <span
            style={{
              display: 'inline-block',
              width: '10px',
              height: '10px',
              backgroundColor: 'var(--color-accent-primary)',
              border: '1.5px solid var(--color-border)',
            }}
          />
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              color: 'var(--color-foreground)',
            }}
          >
            {label}
          </span>
        </div>
        <CopyButton text={code} compact />
      </div>
      <pre
        style={{
          margin: 0,
          padding: '1rem 1.15rem',
          overflowX: 'auto',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.875rem',
          lineHeight: 1.65,
          color: 'var(--color-code-fg)',
        }}
      >
        <code>{code}</code>
      </pre>
    </div>
  );
}
