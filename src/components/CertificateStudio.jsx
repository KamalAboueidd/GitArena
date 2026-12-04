import { useEffect, useState } from 'react';
import { Award, ArrowRight, CheckCircle2, Edit3, ExternalLink, Lock, Sparkles } from 'lucide-react';
import CertificateCard from './CertificateCard';
import { AUTH_EVENT, getAuthState, openAuthModal } from '../utils/sync-client';
import { getCompletedSlugs, PROGRESS_EVENT } from '../utils/progress';

export default function CertificateStudio({ topics = [] }) {
  const [auth, setAuth] = useState({ authenticated: false, user: null, syncing: false });
  const [loading, setLoading] = useState(true);
  const [completedCount, setCompletedCount] = useState(0);
  const [totalTopics, setTotalTopics] = useState(topics.length || 18);
  const [eligible, setEligible] = useState(false);
  const [certificate, setCertificate] = useState(null);
  const [nameInput, setNameInput] = useState('');
  const [editingName, setEditingName] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [completedSlugs, setCompletedSlugs] = useState([]);

  async function fetchCertificateStatus() {
    const currentAuth = getAuthState();
    setAuth(currentAuth);
    setCompletedSlugs(getCompletedSlugs());
    if (!currentAuth.authenticated) {
      setLoading(false);
      setCertificate(null);
      setEligible(false);
      return;
    }

    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/certificate', { credentials: 'include' });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setCompletedCount(data.completedCount ?? 0);
        setTotalTopics(data.totalTopics ?? (topics.length || 18));
        setEligible(Boolean(data.eligible));
        setCertificate(data.certificate || null);
        if (data.certificate?.recipientName) {
          setNameInput(data.certificate.recipientName);
        }
      }
    } catch {
      setError('Could not load certificate status. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchCertificateStatus();
    const onAuth = () => fetchCertificateStatus();
    const onProgress = () => {
      setCompletedSlugs(getCompletedSlugs());
      fetchCertificateStatus();
    };
    window.addEventListener(AUTH_EVENT, onAuth);
    window.addEventListener(PROGRESS_EVENT, onProgress);
    return () => {
      window.removeEventListener(AUTH_EVENT, onAuth);
      window.removeEventListener(PROGRESS_EVENT, onProgress);
    };
  }, []);

  async function handleClaimSubmit(e) {
    e.preventDefault();
    const trimmed = nameInput.replace(/\s+/g, ' ').trim();
    if (trimmed.length < 2 || trimmed.length > 80) {
      setError('اكتب اسمك الكامل بشكل صحيح (من حرفين لـ 80 حرف).');
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      const res = await fetch('/api/certificate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ recipientName: trimmed }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setError(data.error || 'Could not issue certificate.');
      } else {
        setCertificate(data.certificate);
        setEditingName(false);
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  const remainingTopics = topics.filter((t) => !completedSlugs.includes(t.slug));
  const pct = Math.min(100, Math.round((completedCount / Math.max(1, totalTopics)) * 100));

  if (!auth.authenticated) {
    return (
      <section className="brutal-card cert-gate-card">
        <div className="cert-gate-icon">
          <Award size={32} strokeWidth={2.4} />
        </div>
        <h1>GitArena Completion Certificate</h1>
        <p className="rtl-text cert-gate-desc">
          سجل دخول بحسابك عشان تراجع تقدمك في الـ {totalTopics} درس وتستلم شهادة إتمام الكورس الرسمية.
        </p>
        <button
          type="button"
          className="brutal-btn brutal-btn-primary"
          onClick={() => openAuthModal('سجل دخول بحسابك عشان تستلم شهادة إتمام الكورس.')}
        >
          <span>Sign in to Claim Certificate</span>
          <ArrowRight size={16} strokeWidth={2.5} />
        </button>
      </section>
    );
  }

  if (loading) {
    return (
      <section className="brutal-card cert-gate-card">
        <p>Loading your certificate status...</p>
      </section>
    );
  }

  if (!eligible && !certificate) {
    return (
      <section className="brutal-card cert-gate-card">
        <div className="cert-gate-icon is-locked">
          <Lock size={30} strokeWidth={2.4} />
        </div>
        <h1>Complete All {totalTopics} Lessons to Unlock</h1>
        <p className="rtl-text cert-gate-desc">
          خلصت حتى الآن <strong>{completedCount} من {totalTopics}</strong> درس ({pct}%). كمّل الدروس المتبقية وهتفتحلك صفحة استلام الشهادة فوراً!
        </p>

        <div className="cert-progress-bar">
          <div className="cert-progress-fill" style={{ width: `${pct}%` }} />
        </div>

        {remainingTopics.length > 0 && (
          <div className="cert-remaining-wrap">
            <div className="cert-remaining-title">Remaining Lessons ({remainingTopics.length})</div>
            <div className="cert-remaining-list">
              {remainingTopics.slice(0, 6).map((t) => (
                <a key={t.slug} href={`/topics/${t.slug}`} className="cert-remaining-pill">
                  <span>{String(t.number).padStart(2, '0')} · {t.title}</span>
                  <ArrowRight size={14} strokeWidth={2.5} />
                </a>
              ))}
            </div>
          </div>
        )}
      </section>
    );
  }

  if (!certificate || editingName) {
    return (
      <section className="brutal-card cert-claim-card">
        <div className="cert-claim-badge">
          <Sparkles size={16} strokeWidth={2.5} />
          <span>18 / 18 LESSONS COMPLETED</span>
        </div>

        <h1 className="cert-claim-title">
          {certificate ? 'Update Name on Certificate' : 'استلم شهادة إتمام الكورس 🎉'}
        </h1>
        <p className="rtl-text cert-claim-sub">
          ألف مبروك على إتمام كورس Git &amp; GitHub بالكامل! اكتب اسمك بالإنجليزي زي ما تحب يظهر على الشهادة الرسمية.
        </p>

        <form onSubmit={handleClaimSubmit} className="cert-claim-form">
          <label htmlFor="cert-recipient-name" className="cert-claim-label">
            Full Name on Certificate
          </label>
          <input
            id="cert-recipient-name"
            type="text"
            className="cert-claim-input"
            placeholder="e.g. Kamal Abou Eid"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            maxLength={80}
            required
          />
          {error && <div className="cert-claim-error">{error}</div>}

          <div className="cert-claim-actions">
            <button
              type="submit"
              className="brutal-btn brutal-btn-primary"
              disabled={submitting}
            >
              <CheckCircle2 size={16} strokeWidth={2.5} />
              <span>{submitting ? 'Issuing Certificate...' : certificate ? 'Save Name' : 'إصدار الشهادة الآن'}</span>
            </button>
            {certificate && (
              <button
                type="button"
                className="brutal-btn brutal-btn-secondary"
                onClick={() => {
                  setEditingName(false);
                  setNameInput(certificate.recipientName);
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>
    );
  }

  return (
    <div className="cert-issued-page">
      <div className="cert-issued-banner brutal-card no-print">
        <div className="cert-issued-info">
          <span className="cert-issued-pill">
            <CheckCircle2 size={14} strokeWidth={2.6} />
            <span>OFFICIAL CREDENTIAL</span>
          </span>
          <h2>Your GitArena Certificate is Ready!</h2>
          <p>
            Verification Route:{' '}
            <a href={`/verify/${certificate.certId}`} className="cert-verify-link">
              <code>/verify/{certificate.certId}</code>
              <ExternalLink size={13} strokeWidth={2.5} />
            </a>
          </p>
        </div>

        <button
          type="button"
          className="brutal-btn brutal-btn-secondary"
          onClick={() => setEditingName(true)}
        >
          <Edit3 size={15} strokeWidth={2.4} />
          <span>Edit Name</span>
        </button>
      </div>

      <CertificateCard
        recipientName={certificate.recipientName}
        certId={certificate.certId}
        issuedAt={certificate.issuedAt}
      />
    </div>
  );
}
