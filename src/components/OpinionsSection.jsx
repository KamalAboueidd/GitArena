import { useEffect, useState } from 'react';
import { CheckCircle2, MessageSquarePlus, Quote, Send, X } from 'lucide-react';
import { AUTH_EVENT, getAuthState, openAuthModal } from '../utils/sync-client';

function formatShortDate(ts) {
  if (!ts) return '';
  try {
    return new Date(ts).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  } catch {
    return '';
  }
}

export default function OpinionsSection() {
  const [auth, setAuth] = useState({ authenticated: false, user: null, syncing: false });
  const [opinions, setOpinions] = useState([]);
  const [myOpinion, setMyOpinion] = useState(null);
  const [loading, setLoading] = useState(true);
  const [composing, setComposing] = useState(false);
  const [draft, setDraft] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submittedMsg, setSubmittedMsg] = useState('');

  async function loadOpinions() {
    try {
      const res = await fetch('/api/opinions', { credentials: 'include' });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setOpinions(Array.isArray(data.opinions) ? data.opinions : []);
        setMyOpinion(data.myOpinion || null);
      }
    } catch {
      // Ignore network failure on initial load
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    setAuth(getAuthState());
    loadOpinions();
    const onAuth = (e) => {
      setAuth(e.detail || getAuthState());
      loadOpinions();
    };
    window.addEventListener(AUTH_EVENT, onAuth);
    return () => window.removeEventListener(AUTH_EVENT, onAuth);
  }, []);

  function handleOpenComposer() {
    if (!auth.authenticated) {
      openAuthModal('سجل دخول بحسابك الأول عشان تشارك رأيك على المنصة.');
      return;
    }
    setError('');
    setSubmittedMsg('');
    setComposing((p) => !p);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const trimmed = draft.replace(/\s+/g, ' ').trim();
    if (trimmed.length < 6 || trimmed.length > 400) {
      setError('اكتب رأيك بشكل واضح (من 6 لـ 400 حرف).');
      return;
    }
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch('/api/opinions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ content: trimmed }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setError(data.error || 'حصلت مشكلة أثناء إرسال رأيك.');
      } else {
        setMyOpinion(data.opinion);
        setDraft('');
        setComposing(false);
        setSubmittedMsg('شكراً يا بطل! تم استلام رأيك وهيتم مراجعته ونشره قريباً.');
      }
    } catch {
      setError('مشكلة في الاتصال، حاول مرة تانية.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="op-section" aria-label="آراء المستخدمين في GitArena">
      <div className="container op-container">
        <div className="op-header">
          <div className="op-head-copy rtl-text">
            <span className="brutal-badge op-kicker">COMMUNITY VOICES</span>
            <h2 className="op-title">آراء الناس اللي جربت GitArena</h2>
            <p className="op-subtitle">
              كلام حقيقي من مبرمجين وطلاب اتعلموا Git و GitHub وطبقوا في التحديات.
            </p>
          </div>

          <button
            type="button"
            onClick={handleOpenComposer}
            className="brutal-btn brutal-btn-primary op-share-btn rtl-text"
          >
            <MessageSquarePlus size={16} strokeWidth={2.5} />
            <span>قول رأيك</span>
          </button>
        </div>

        {submittedMsg && (
          <div className="brutal-card-sm op-status-banner rtl-text" role="status">
            <CheckCircle2 size={17} strokeWidth={2.5} style={{ color: '#16a34a', flexShrink: 0 }} />
            <span>{submittedMsg}</span>
          </div>
        )}

        {!submittedMsg && myOpinion?.status === 'pending' && (
          <div className="brutal-card-sm op-status-banner rtl-text">
            <CheckCircle2 size={17} strokeWidth={2.5} style={{ color: 'var(--color-accent-primary)', flexShrink: 0 }} />
            <span>رأيك الأخير قيد المراجعة حالياً وهيتنشر بعد الموافقة: “{myOpinion.content}”</span>
          </div>
        )}

        {composing && (
          <form onSubmit={handleSubmit} className="brutal-card op-compose-card">
            <div className="op-compose-head">
              <span className="rtl-text" style={{ fontWeight: 800 }}>
                شارك تجربتك مع GitArena
              </span>
              <button
                type="button"
                className="ga-icon-close"
                onClick={() => setComposing(false)}
                aria-label="Close"
              >
                <X size={15} strokeWidth={2.5} />
              </button>
            </div>
            <textarea
              rows={3}
              maxLength={400}
              className="op-textarea rtl-text"
              placeholder="إيه أكتر حاجة فرقت معاك في الشرح أو التحديات؟"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
            />
            {error && <div className="op-error rtl-text">{error}</div>}
            <div className="op-compose-foot">
              <span className="op-char-count">{draft.trim().length}/400</span>
              <button
                type="submit"
                className="brutal-btn brutal-btn-primary rtl-text"
                disabled={submitting}
              >
                <Send size={14} strokeWidth={2.5} />
                <span>{submitting ? 'جاري الإرسال...' : 'إرسال للمراجعة'}</span>
              </button>
            </div>
          </form>
        )}

        {loading ? (
          <div className="op-empty rtl-text">جاري تحميل الآراء...</div>
        ) : opinions.length === 0 ? (
          <div className="brutal-card op-empty-card rtl-text">
            <Quote size={24} strokeWidth={2.3} style={{ color: 'var(--color-accent-primary)' }} />
            <p>كن أول واحد يشارك رأيه وتجربته مع GitArena!</p>
          </div>
        ) : (
          <div className="op-grid">
            {opinions.map((op) => {
              const initial = (op.authorName || 'U')[0].toUpperCase();
              return (
                <article key={op.id} className="brutal-card op-card">
                  <div className="op-card-top">
                    <div className="op-author">
                      {op.authorAvatar ? (
                        <img src={op.authorAvatar} alt="" className="op-avatar" />
                      ) : (
                        <span className="op-avatar-fallback">{initial}</span>
                      )}
                      <div>
                        <div className="op-author-name">{op.authorName}</div>
                        <div className="op-date">{formatShortDate(op.createdAt)}</div>
                      </div>
                    </div>
                    <Quote size={18} strokeWidth={2.2} className="op-quote-icon" aria-hidden="true" />
                  </div>
                  <p className="op-card-text rtl-text">{op.content}</p>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
