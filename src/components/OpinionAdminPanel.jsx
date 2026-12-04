import { useEffect, useState } from 'react';
import { Check, Lock, RefreshCw, ShieldCheck, Trash2, X } from 'lucide-react';

export default function OpinionAdminPanel({ initialHasPassword = true }) {
  const [hasPassword, setHasPassword] = useState(initialHasPassword);
  const [unlocked, setUnlocked] = useState(false);
  const [password, setPassword] = useState('');
  const [opinions, setOpinions] = useState([]);
  const [tab, setTab] = useState('pending');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function checkStatus(savedPw = '') {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/opinions/moderate', {
        headers: savedPw ? { 'x-admin-password': savedPw } : {},
      });
      const data = await res.json().catch(() => ({}));
      setHasPassword(Boolean(data.hasPassword));
      if (res.ok && data.unlocked) {
        setUnlocked(true);
        setOpinions(Array.isArray(data.opinions) ? data.opinions : []);
      } else {
        setUnlocked(false);
      }
    } catch {
      setError('Failed to connect to moderation API.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    setHasPassword(initialHasPassword);
  }, [initialHasPassword]);

  async function handleUnlockOrSetup(e) {
    e.preventDefault();
    setError('');
    if (!password.trim()) return;
    try {
      const res = await fetch('/api/opinions/moderate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: hasPassword ? 'login' : 'setup',
          password,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setError(data.error || 'Authentication failed.');
      } else {
        setHasPassword(true);
        setUnlocked(true);
        setOpinions(Array.isArray(data.opinions) ? data.opinions : []);
      }
    } catch {
      setError('Network error.');
    }
  }

  async function handleAction(id, action) {
    setError('');
    try {
      const res = await fetch('/api/opinions/moderate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, id, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setOpinions(Array.isArray(data.opinions) ? data.opinions : []);
      } else {
        setError(data.error || 'Action failed.');
      }
    } catch {
      setError('Network error.');
    }
  }

  if (loading) {
    return (
      <div className="brutal-card cert-gate-card">
        <p>Checking moderation vault...</p>
      </div>
    );
  }

  if (!unlocked) {
    return (
      <section className="brutal-card cert-gate-card">
        <div className="cert-gate-icon">
          {hasPassword ? <Lock size={28} strokeWidth={2.5} /> : <ShieldCheck size={28} strokeWidth={2.5} />}
        </div>
        <h1>{hasPassword ? 'Opinions Moderation Vault' : 'Initialize Admin Password'}</h1>
        <p className="cert-gate-desc">
          {hasPassword
            ? 'Enter your D1 moderation password to review and approve user opinions.'
            : 'First-time setup: choose a secret password. It will be hashed and stored directly in Cloudflare D1.'}
        </p>

        <form onSubmit={handleUnlockOrSetup} style={{ width: '100%', display: 'grid', gap: '0.75rem' }}>
          <input
            type="password"
            className="cert-claim-input"
            placeholder={hasPassword ? 'Enter moderation password...' : 'Create secret password (min 4 chars)...'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {error && <div className="cert-claim-error">{error}</div>}
          <button type="submit" className="brutal-btn brutal-btn-primary">
            {hasPassword ? 'Unlock Dashboard' : 'Save Password & Unlock'}
          </button>
        </form>
      </section>
    );
  }

  const counts = {
    pending: opinions.filter((o) => o.status === 'pending').length,
    approved: opinions.filter((o) => o.status === 'approved').length,
    rejected: opinions.filter((o) => o.status === 'rejected').length,
  };
  const visible = opinions.filter((o) => o.status === tab);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div className="brutal-card" style={{ padding: '1rem 1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '1.35rem', fontWeight: 800 }}>Opinions Moderation</h1>
          <p style={{ margin: '0.2rem 0 0', fontSize: '0.88rem', color: 'var(--color-muted)' }}>
            Approve or reject user reviews before they appear on the Home page.
          </p>
        </div>
        <button type="button" className="brutal-btn brutal-btn-secondary" onClick={() => checkStatus(password)}>
          <RefreshCw size={15} strokeWidth={2.4} />
          <span>Refresh</span>
        </button>
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        {(['pending', 'approved', 'rejected']).map((key) => (
          <button
            key={key}
            type="button"
            className={`brutal-btn ${tab === key ? 'brutal-btn-primary' : ''}`}
            onClick={() => setTab(key)}
            style={{ textTransform: 'capitalize' }}
          >
            {key} ({counts[key]})
          </button>
        ))}
      </div>

      {error && <div className="cert-claim-error">{error}</div>}

      {visible.length === 0 ? (
        <div className="brutal-card" style={{ padding: '2rem', textAlign: 'center', color: 'var(--color-muted)' }}>
          No {tab} opinions right now.
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '0.9rem' }}>
          {visible.map((op) => (
            <article key={op.id} className="brutal-card" style={{ padding: '1rem 1.2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <div style={{ flex: 1, minWidth: '240px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.45rem' }}>
                  {op.authorAvatar ? (
                    <img src={op.authorAvatar} alt="" className="op-avatar" />
                  ) : (
                    <span className="op-avatar-fallback">{(op.authorName || 'U')[0].toUpperCase()}</span>
                  )}
                  <strong>{op.authorName}</strong>
                  <span className="brutal-badge">{op.status.toUpperCase()}</span>
                </div>
                <p className="rtl-text" style={{ margin: 0, fontSize: '0.95rem', lineHeight: 1.6 }}>
                  {op.content}
                </p>
              </div>

              <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                {op.status !== 'approved' && (
                  <button
                    type="button"
                    className="brutal-btn brutal-btn-primary"
                    onClick={() => handleAction(op.id, 'approve')}
                  >
                    <Check size={15} strokeWidth={2.6} />
                    <span>Accept</span>
                  </button>
                )}
                {op.status !== 'rejected' && (
                  <button
                    type="button"
                    className="brutal-btn brutal-btn-secondary"
                    onClick={() => handleAction(op.id, 'reject')}
                  >
                    <X size={15} strokeWidth={2.6} />
                    <span>Reject</span>
                  </button>
                )}
                <button
                  type="button"
                  className="brutal-btn"
                  onClick={() => handleAction(op.id, 'delete')}
                  title="Delete permanently"
                >
                  <Trash2 size={15} strokeWidth={2.4} />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
