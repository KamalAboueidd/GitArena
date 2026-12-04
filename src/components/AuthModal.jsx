import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { CheckCircle2, Cloud, LogOut, Mail, RefreshCw, ShieldCheck, X } from 'lucide-react';
import {
  AUTH_EVENT,
  AUTH_OPEN_EVENT,
  getAuthState,
  logoutAccount,
  syncWithCloud,
} from '../utils/sync-client';

const PENDING_OTP_KEY = 'gitarena-pending-otp-v1';

function savePendingOtp(email) {
  if (typeof window === 'undefined') return;
  try {
    sessionStorage.setItem(
      PENDING_OTP_KEY,
      JSON.stringify({
        email,
        expiresAt: Date.now() + 10 * 60 * 1000,
        cooldownUntil: Date.now() + 60 * 1000,
      })
    );
  } catch {
    // Ignore
  }
}

function loadPendingOtp() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = sessionStorage.getItem(PENDING_OTP_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.email || !parsed?.expiresAt || Date.now() > parsed.expiresAt) {
      sessionStorage.removeItem(PENDING_OTP_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function clearPendingOtp() {
  if (typeof window === 'undefined') return;
  try {
    sessionStorage.removeItem(PENDING_OTP_KEY);
  } catch {
    // Ignore
  }
}

export default function AuthModal() {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState('');
  const [auth, setAuth] = useState({ authenticated: false, user: null, syncing: false });

  const [step, setStep] = useState('email'); // 'email' | 'code'
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [cooldown, setCooldown] = useState(0);
  const otpRefs = useRef([]);

  useEffect(() => {
    setAuth(getAuthState());
    const pending = loadPendingOtp();
    if (pending && !getAuthState().authenticated) {
      setEmail(pending.email);
      setStep('code');
      const rem = Math.max(0, Math.ceil((pending.cooldownUntil - Date.now()) / 1000));
      setCooldown(rem);
      setInfo(`We sent a 6-digit code to ${pending.email}`);
    }
    const onAuth = (e) => setAuth(e.detail || getAuthState());
    const onOpen = (e) => {
      setReason(e.detail?.reason || '');
      setError('');
      const activePending = loadPendingOtp();
      if (activePending && !getAuthState().authenticated) {
        setEmail(activePending.email);
        setStep('code');
        const rem = Math.max(0, Math.ceil((activePending.cooldownUntil - Date.now()) / 1000));
        setCooldown(rem);
        setInfo(`We sent a 6-digit code to ${activePending.email}`);
      } else {
        setInfo('');
      }
      setOpen(true);
    };
    window.addEventListener(AUTH_EVENT, onAuth);
    window.addEventListener(AUTH_OPEN_EVENT, onOpen);
    return () => {
      window.removeEventListener(AUTH_EVENT, onAuth);
      window.removeEventListener(AUTH_OPEN_EVENT, onOpen);
    };
  }, []);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => Math.max(0, c - 1)), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  useEffect(() => {
    if (!open) return;
    const scrollY = window.scrollY;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    const prevBodyPos = document.body.style.position;
    const prevBodyTop = document.body.style.top;
    const prevBodyWidth = document.body.style.width;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = '100%';
    document.body.classList.add('ga-modal-open');
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      document.body.style.position = prevBodyPos;
      document.body.style.top = prevBodyTop;
      document.body.style.width = prevBodyWidth;
      document.body.classList.remove('ga-modal-open');
      window.scrollTo(0, scrollY);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (!open || typeof document === 'undefined') return null;

  async function handleSendOtp(e) {
    e?.preventDefault();
    setError('');
    setInfo('');
    const trimmed = email.trim().toLowerCase();
    if (!trimmed || !trimmed.includes('@')) {
      setError('Enter a valid email address.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmed }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        if (data.retryAfterSeconds) setCooldown(data.retryAfterSeconds);
        setError(data.error || 'Could not send verification code.');
      } else {
        setEmail(trimmed);
        setStep('code');
        setCooldown(60);
        savePendingOtp(trimmed);
        if (data.devMode && data.devCode) {
          setInfo(`Local dev mode code: ${data.devCode}`);
        } else {
          setInfo(`We sent a 6-digit code to ${trimmed}`);
        }
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  async function handleVerifyOtp(e) {
    e.preventDefault();
    setError('');
    const cleanCode = code.replace(/\D/g, '').slice(0, 6);
    if (cleanCode.length !== 6) {
      setError('Enter the 6-digit verification code.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim().toLowerCase(), code: cleanCode }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setError(data.error || 'Invalid or expired code.');
      } else {
        clearPendingOtp();
        await syncWithCloud('pull');
        setCode('');
        setStep('email');
        setOpen(false);
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return createPortal(
    <div
      className="ga-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Sign in to sync your progress"
      onWheel={(e) => {
        if (e.target === e.currentTarget) e.preventDefault();
      }}
      onTouchMove={(e) => {
        if (e.target === e.currentTarget) e.preventDefault();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
    >
      <div className="brutal-card ga-auth-modal">
        <div className="ga-modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Cloud size={18} strokeWidth={2.5} style={{ color: 'var(--color-accent-primary)' }} />
            <span>{auth.authenticated ? 'Account & Cloud Sync' : 'Sign in with Email'}</span>
          </div>
          <button
            type="button"
            className="ga-icon-close"
            onClick={() => setOpen(false)}
            aria-label="Close modal"
          >
            <X size={17} strokeWidth={2.5} />
          </button>
        </div>

        <div className="ga-modal-body">
          {auth.authenticated && auth.user ? (
            <div className="ga-auth-signed">
              <div className="ga-auth-status-box">
                <CheckCircle2 size={18} strokeWidth={2.5} style={{ color: '#16a34a', flexShrink: 0 }} />
                <div>
                  <div className="ga-auth-email">{auth.user.email}</div>
                  <div className="ga-auth-sub">
                    Keep Notes, topic progress, and GitLabs scores are synced.
                  </div>
                </div>
              </div>

              <div className="ga-auth-actions-row">
                <button
                  type="button"
                  className="brutal-btn brutal-btn-secondary"
                  onClick={() => syncWithCloud('merge')}
                  disabled={auth.syncing}
                >
                  <RefreshCw size={15} strokeWidth={2.4} />
                  <span>{auth.syncing ? 'Syncing...' : 'Sync Now'}</span>
                </button>
                <button
                  type="button"
                  className="brutal-btn"
                  onClick={async () => {
                    await logoutAccount();
                    setOpen(false);
                  }}
                >
                  <LogOut size={15} strokeWidth={2.4} />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          ) : step === 'email' ? (
            <form onSubmit={handleSendOtp} className="ga-auth-form">
              <p className="ga-auth-desc">
                {reason ||
                  'Sign in once to sync your Keep Notes, lesson progress, and GitLabs scores across devices.'}
              </p>

              <div className="ga-oauth-stack">
                <a
                  href={`/api/auth/oauth/google?next=${encodeURIComponent(
                    typeof window !== 'undefined' ? window.location.pathname : '/'
                  )}`}
                  className="brutal-btn ga-oauth-btn"
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="#4285F4"
                      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                    />
                  </svg>
                  <span>Continue with Google</span>
                </a>

                <a
                  href={`/api/auth/oauth/github?next=${encodeURIComponent(
                    typeof window !== 'undefined' ? window.location.pathname : '/'
                  )}`}
                  className="brutal-btn ga-oauth-btn"
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                  <span>Continue with GitHub</span>
                </a>
              </div>

              <div className="ga-oauth-divider">
                <span>or with email code</span>
              </div>

              <label className="ga-field-label" htmlFor="ga-auth-email-input">
                Email Address
              </label>
              <div className="ga-input-wrap">
                <Mail size={16} strokeWidth={2.3} style={{ color: 'var(--color-muted)', flexShrink: 0 }} />
                <input
                  id="ga-auth-email-input"
                  type="email"
                  required
                  autoFocus
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="ga-text-input"
                />
              </div>

              {error && <div className="ga-form-error">{error}</div>}

              <button
                type="submit"
                className="brutal-btn brutal-btn-primary ga-full-btn"
                disabled={loading}
              >
                {loading ? 'Signing In...' : 'Sign In'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="ga-auth-form">
              <div className="ga-otp-banner">
                <ShieldCheck size={17} strokeWidth={2.4} style={{ color: 'var(--color-accent-primary)', flexShrink: 0 }} />
                <span>{info}</span>
              </div>

              <label className="ga-field-label" htmlFor="ga-auth-otp-0">
                6-Digit Verification Code
              </label>
              <div
                className="ga-otp-cards"
                onPaste={(e) => {
                  const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
                  if (!pasted) return;
                  e.preventDefault();
                  setCode(pasted);
                  const focusIdx = Math.min(pasted.length, 5);
                  otpRefs.current[focusIdx]?.focus();
                }}
              >
                {[0, 1, 2, 3, 4, 5].map((idx) => {
                  const digit = code[idx] || '';
                  return (
                    <input
                      key={idx}
                      id={`ga-auth-otp-${idx}`}
                      ref={(el) => {
                        otpRefs.current[idx] = el;
                      }}
                      type="text"
                      inputMode="numeric"
                      autoComplete={idx === 0 ? 'one-time-code' : 'off'}
                      maxLength={1}
                      autoFocus={idx === 0}
                      value={digit}
                      aria-label={`Digit ${idx + 1}`}
                      className={`ga-otp-card ${digit ? 'is-filled' : ''}`}
                      onChange={(e) => {
                        const val = e.target.value.replace(/\D/g, '').slice(-1);
                        const chars = Array.from({ length: 6 }, (_, i) => code[i] || '');
                        chars[idx] = val;
                        const next = chars.join('').slice(0, 6);
                        setCode(next);
                        if (val && idx < 5) {
                          otpRefs.current[idx + 1]?.focus();
                        }
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Backspace' && !digit && idx > 0) {
                          e.preventDefault();
                          const chars = Array.from({ length: 6 }, (_, i) => code[i] || '');
                          chars[idx - 1] = '';
                          setCode(chars.join(''));
                          otpRefs.current[idx - 1]?.focus();
                        } else if (e.key === 'ArrowLeft' && idx > 0) {
                          e.preventDefault();
                          otpRefs.current[idx - 1]?.focus();
                        } else if (e.key === 'ArrowRight' && idx < 5) {
                          e.preventDefault();
                          otpRefs.current[idx + 1]?.focus();
                        }
                      }}
                    />
                  );
                })}
              </div>

              {error && <div className="ga-form-error">{error}</div>}

              <button
                type="submit"
                className="brutal-btn brutal-btn-primary ga-full-btn"
                disabled={loading || code.length !== 6}
              >
                {loading ? 'Verifying...' : 'Verify & Sync Account'}
              </button>

              <div className="ga-otp-footer-links">
                <button
                  type="button"
                  className="ga-link-btn"
                  onClick={() => {
                    clearPendingOtp();
                    setStep('email');
                    setCode('');
                    setError('');
                  }}
                >
                  Change email
                </button>
                <button
                  type="button"
                  className="ga-link-btn"
                  disabled={cooldown > 0 || loading}
                  onClick={() => handleSendOtp()}
                >
                  {cooldown > 0 ? `Resend in ${cooldown}s` : 'Resend code'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
