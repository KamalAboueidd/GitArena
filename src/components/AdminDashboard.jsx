import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  KeyRound,
  Lock,
  LogOut,
  Mail,
  MessageSquare,
  RefreshCw,
  Search,
  Send,
  ShieldCheck,
  StickyNote,
  Trophy,
  Users,
} from 'lucide-react';
import '../styles/admin-dashboard.css';

function AdminSelect({ value, onChange, options, ariaLabel }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    const onDocClick = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const current = options.find((o) => o.value === value) || options[0];

  return (
    <div className={`adm-dd ${open ? 'is-open' : ''}`} ref={wrapRef}>
      <button
        type="button"
        className="adm-dd-trigger"
        aria-label={ariaLabel}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span>{current?.label}</span>
        <ChevronDown size={14} strokeWidth={2.6} className="adm-dd-arrow" />
      </button>

      {open && (
        <div className="adm-dd-menu" role="listbox">
          {options.map((opt) => {
            const active = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={active}
                className={`adm-dd-opt ${active ? 'is-active' : ''}`}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
              >
                <span>{opt.label}</span>
                {active && <Check size={13} strokeWidth={3} />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function formatDate(ts) {
  if (!ts) return '—';
  try {
    return new Date(ts).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  } catch {
    return '—';
  }
}

function formatRelative(ts) {
  if (!ts) return 'Never';
  const diff = Date.now() - ts;
  if (diff < 60_000) return 'Just now';
  if (diff < 3_600_000) return `${Math.floor(diff / 60_000)}m ago`;
  if (diff < 86_400_000) return `${Math.floor(diff / 3_600_000)}h ago`;
  const days = Math.floor(diff / 86_400_000);
  if (days < 30) return `${days}d ago`;
  return formatDate(ts);
}

export default function AdminDashboard() {
  const [status, setStatus] = useState('checking'); // checking | locked | authed
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const [data, setData] = useState(null);
  const [loadingData, setLoadingData] = useState(false);
  const [loadError, setLoadError] = useState('');

  // Table filters
  const [search, setSearch] = useState('');
  const [providerFilter, setProviderFilter] = useState('all');
  const [activityFilter, setActivityFilter] = useState('all');
  const [sortBy, setSortBy] = useState('lastLogin');
  const [expandedUserId, setExpandedUserId] = useState(null);
  const [showFunnel, setShowFunnel] = useState(false);

  // Email Broadcast composer
  const [showMailer, setShowMailer] = useState(false);
  const [mailSubject, setMailSubject] = useState('شكراً لتسجيلك في GitArena! شاركنا رأيك 🙌');
  const [mailHeadline, setMailHeadline] = useState('شكراً إنك بقيت جزء من مجتمع GitArena!');
  const [mailBody, setMailBody] = useState(
    'مبسوطين جداً إنك سجّلت في GitArena وبدأت رحلتك في تعلم Git و GitHub خطوة بخطوة.\n\nعشان نطوّر المنصة ونضيفلك دروس وتحديات أكتر، يهمنا جداً نسمع رأيك! تقدر تدخل على صفحة الـ Discussions على GitHub تشاركنا تجربتك، أو تسأل أي سؤال في قسم Q&A وهنرد عليك فوراً.\n\nبالتوفيق في باقي الـ 24 درس وتحديات GitLabs — ومستنيين نشوف شهادتك قريب!'
  );
  const [mailCtaLabel, setMailCtaLabel] = useState('شاركنا رأيك في Discussions');
  const [mailCtaUrl, setMailCtaUrl] = useState('https://github.com/KamalAboueidd/GitArena/discussions');
  const [testEmail, setTestEmail] = useState('');
  const [confirmSendAll, setConfirmSendAll] = useState(false);
  const [sendingMail, setSendingMail] = useState(false);
  const [mailResult, setMailResult] = useState(null);

  const loadOverview = async () => {
    setLoadingData(true);
    setLoadError('');
    try {
      const isDemo =
        typeof window !== 'undefined' &&
        new URLSearchParams(window.location.search).get('demo') === '1';
      const res = await fetch(`/api/admin/overview${isDemo ? '?demo=1' : ''}`, {
        credentials: 'include',
      });
      if (res.status === 401) {
        setStatus('locked');
        setData(null);
        return;
      }
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) {
        setLoadError(json.error || 'Could not load dashboard data.');
        setStatus('authed');
        return;
      }
      setData(json);
      setStatus('authed');
    } catch {
      setLoadError('Network error while fetching dashboard.');
      setStatus('authed');
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    loadOverview();
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!password.trim()) {
      setAuthError('Enter the admin password.');
      return;
    }
    setSubmitting(true);
    setAuthError('');
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ password }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) {
        setAuthError(json.error || 'Invalid password.');
        return;
      }
      setPassword('');
      await loadOverview();
    } catch {
      setAuthError('Network error. Try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/logout', { method: 'POST', credentials: 'include' });
    } catch {
      // Ignore
    }
    setData(null);
    setStatus('locked');
  };

  const handleSendEmail = async (mode) => {
    setSendingMail(true);
    setMailResult(null);
    try {
      const res = await fetch('/api/admin/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          mode,
          testEmail,
          subject: mailSubject,
          headline: mailHeadline,
          bodyText: mailBody,
          ctaLabel: mailCtaLabel,
          ctaUrl: mailCtaUrl,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) {
        setMailResult({ ok: false, text: json.error || 'Failed to send email.' });
      } else {
        setMailResult({
          ok: true,
          text:
            mode === 'test'
              ? `Test email sent to ${testEmail}!`
              : `Sent to ${json.sent}/${json.total} users (${json.failed} failed).`,
        });
        setConfirmSendAll(false);
      }
    } catch {
      setMailResult({ ok: false, text: 'Network error while sending email.' });
    } finally {
      setSendingMail(false);
    }
  };

  const filteredUsers = useMemo(() => {
    const list = data?.users || [];
    const q = search.trim().toLowerCase();
    return list
      .filter((u) => {
        if (providerFilter !== 'all' && u.authProvider !== providerFilter) return false;
        if (activityFilter === 'active' && u.lessonsDone === 0 && u.arenaSolved === 0) return false;
        if (activityFilter === 'certified' && !u.certificate) return false;
        if (activityFilter === 'zero' && (u.lessonsDone > 0 || u.arenaSolved > 0)) return false;
        if (q) {
          const hay = `${u.email} ${u.username} ${u.rankLabel}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'lessons') return b.lessonsDone - a.lessonsDone || b.arenaSolved - a.arenaSolved;
        if (sortBy === 'arena') return b.arenaSolved - a.arenaSolved || b.lessonsDone - a.lessonsDone;
        if (sortBy === 'joined') return b.createdAt - a.createdAt;
        return b.lastLoginAt - a.lastLoginAt;
      });
  }, [data, search, providerFilter, activityFilter, sortBy]);

  // 1. Checking session
  if (status === 'checking') {
    return (
      <div className="container adm-gate-wrap">
        <div className="brutal-card adm-gate-card">
          <p className="adm-muted">Verifying admin session...</p>
        </div>
      </div>
    );
  }

  // 2. Password Gate
  if (status === 'locked') {
    return (
      <div className="container adm-gate-wrap">
        <section className="brutal-card adm-gate-card">
          <div className="adm-gate-icon">
            <Lock size={28} strokeWidth={2.5} />
          </div>
          <h1>GitArena Admin HQ</h1>
          <p className="adm-muted">Restricted system analytics console. Enter the admin password to continue.</p>

          <form onSubmit={handleLogin} className="adm-login-form">
            <div className="adm-input-wrap">
              <KeyRound size={16} strokeWidth={2.4} />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Admin password..."
                autoFocus
                autoComplete="current-password"
              />
            </div>

            {authError && <div className="ga-form-error">{authError}</div>}

            <button type="submit" className="brutal-btn brutal-btn-primary adm-unlock-btn" disabled={submitting}>
              <ShieldCheck size={16} strokeWidth={2.5} />
              <span>{submitting ? 'Unlocking...' : 'Unlock Dashboard'}</span>
            </button>
          </form>
        </section>
      </div>
    );
  }

  const totals = data?.totals || {};
  const maxFunnel = Math.max(1, ...(data?.lessonFunnel || []).map((l) => l.completedBy));

  return (
    <div className="container adm-wrap">
      {/* Header */}
      <header className="adm-header">
        <div>
          <div className="adm-kicker">
            <ShieldCheck size={14} strokeWidth={2.6} />
            <span>PRIVATE ADMIN CONSOLE</span>
          </div>
          <h1>GitArena System Dashboard</h1>
          <p className="adm-muted">
            Live Cloudflare D1 metrics · Last updated:{' '}
            {data?.generatedAt ? new Date(data.generatedAt).toLocaleTimeString() : '—'}
          </p>
        </div>

        <div className="adm-header-actions">
          <button
            type="button"
            className="brutal-btn brutal-btn-secondary"
            onClick={loadOverview}
            disabled={loadingData}
          >
            <RefreshCw size={15} strokeWidth={2.5} className={loadingData ? 'adm-spin' : ''} />
            <span>{loadingData ? 'Refreshing...' : 'Refresh'}</span>
          </button>
          <button type="button" className="brutal-btn" onClick={handleLogout}>
            <LogOut size={15} strokeWidth={2.5} />
            <span>Lock</span>
          </button>
        </div>
      </header>

      {loadError && <div className="ga-form-error">{loadError}</div>}

      {/* KPI Strip */}
      <section className="adm-kpi-grid" aria-label="System KPIs">
        <div className="brutal-card adm-kpi">
          <div className="adm-kpi-top">
            <span>Total Users</span>
            <Users size={17} strokeWidth={2.4} />
          </div>
          <div className="adm-kpi-val">{totals.users ?? 0}</div>
          <div className="adm-kpi-sub">
            +{totals.newLast7d ?? 0} last 7d · {totals.activeLast24h ?? 0} active 24h
          </div>
          <div className="adm-provider-pills">
            <span>G: {totals.providers?.google ?? 0}</span>
            <span>GH: {totals.providers?.github ?? 0}</span>
            <span>Email: {totals.providers?.email ?? 0}</span>
          </div>
        </div>

        <div className="brutal-card adm-kpi">
          <div className="adm-kpi-top">
            <span>Active Learners</span>
            <BookOpen size={17} strokeWidth={2.4} />
          </div>
          <div className="adm-kpi-val">{totals.activeLearners ?? 0}</div>
          <div className="adm-kpi-sub">
            {totals.totalLessonsCompleted ?? 0} lessons completed ({totals.avgLessonsPerUser ?? 0} avg/user)
          </div>
        </div>

        <div className="brutal-card adm-kpi">
          <div className="adm-kpi-top">
            <span>GitLabs Solved</span>
            <Trophy size={17} strokeWidth={2.4} />
          </div>
          <div className="adm-kpi-val">{totals.totalChallengesSolved ?? 0}</div>
          <div className="adm-kpi-sub">Across {totals.totalChallenges ?? 85} challenges</div>
        </div>

        <div className="brutal-card adm-kpi">
          <div className="adm-kpi-top">
            <span>Certificates</span>
            <Award size={17} strokeWidth={2.4} />
          </div>
          <div className="adm-kpi-val">{totals.certificatesIssued ?? 0}</div>
          <div className="adm-kpi-sub">Verified course graduates</div>
        </div>

        <div className="brutal-card adm-kpi">
          <div className="adm-kpi-top">
            <span>Keep Notes</span>
            <StickyNote size={17} strokeWidth={2.4} />
          </div>
          <div className="adm-kpi-val">{totals.notesCount ?? 0}</div>
          <div className="adm-kpi-sub">Active saved user notes</div>
        </div>

        <div className="brutal-card adm-kpi">
          <div className="adm-kpi-top">
            <span>Opinions</span>
            <MessageSquare size={17} strokeWidth={2.4} />
          </div>
          <div className="adm-kpi-val">{totals.opinionsCount ?? 0}</div>
          <div className="adm-kpi-sub">{totals.pendingOpinions ?? 0} pending review</div>
        </div>
      </section>

      {/* Collapsible Email Broadcast Panel (Brevo) */}
      <section className="brutal-card adm-card">
        <div className="adm-card-head">
          <div>
            <h2>Email Users (Arabic Neo-Brutalist Template)</h2>
            <p className="adm-muted">
              Send a styled Arabic thank-you &amp; Discussions invite via Brevo — test to your inbox first.
            </p>
          </div>
          <button
            type="button"
            className="brutal-btn brutal-btn-secondary adm-sm-btn"
            onClick={() => setShowMailer((v) => !v)}
          >
            <Mail size={15} strokeWidth={2.5} />
            <span>{showMailer ? 'Hide Composer' : 'Compose Email'}</span>
          </button>
        </div>

        {showMailer && (
          <div className="adm-mailer-form">
            <div className="adm-mailer-row">
              <label>
                <span>Email Subject</span>
                <input
                  type="text"
                  dir="rtl"
                  value={mailSubject}
                  onChange={(e) => setMailSubject(e.target.value)}
                />
              </label>
              <label>
                <span>Card Headline</span>
                <input
                  type="text"
                  dir="rtl"
                  value={mailHeadline}
                  onChange={(e) => setMailHeadline(e.target.value)}
                />
              </label>
            </div>

            <label>
              <span>Message Body (Arabic RTL)</span>
              <textarea
                rows={5}
                dir="rtl"
                value={mailBody}
                onChange={(e) => setMailBody(e.target.value)}
              />
            </label>

            <div className="adm-mailer-row">
              <label>
                <span>CTA Button Text</span>
                <input
                  type="text"
                  dir="rtl"
                  value={mailCtaLabel}
                  onChange={(e) => setMailCtaLabel(e.target.value)}
                />
              </label>
              <label>
                <span>CTA Link URL</span>
                <input
                  type="url"
                  value={mailCtaUrl}
                  onChange={(e) => setMailCtaUrl(e.target.value)}
                />
              </label>
            </div>

            <div className="adm-mailer-actions">
              <div className="adm-test-send">
                <input
                  type="email"
                  value={testEmail}
                  onChange={(e) => setTestEmail(e.target.value)}
                  placeholder="Your email for test preview..."
                />
                <button
                  type="button"
                  className="brutal-btn adm-sm-btn"
                  disabled={sendingMail}
                  onClick={() => handleSendEmail('test')}
                >
                  <Send size={14} strokeWidth={2.5} />
                  <span>{sendingMail ? 'Sending...' : 'Send Test'}</span>
                </button>
              </div>

              {!confirmSendAll ? (
                <button
                  type="button"
                  className="brutal-btn brutal-btn-primary adm-sm-btn"
                  disabled={sendingMail}
                  onClick={() => setConfirmSendAll(true)}
                >
                  <Mail size={14} strokeWidth={2.5} />
                  <span>Send to All Real Users ({totals.users ?? 0})</span>
                </button>
              ) : (
                <div className="adm-confirm-bar">
                  <span>Sure? Sends live emails to all registered DB users.</span>
                  <button
                    type="button"
                    className="brutal-btn brutal-btn-primary adm-sm-btn"
                    disabled={sendingMail}
                    onClick={() => handleSendEmail('all')}
                  >
                    <span>{sendingMail ? 'Sending...' : 'Confirm Send All'}</span>
                  </button>
                  <button
                    type="button"
                    className="brutal-btn adm-sm-btn"
                    disabled={sendingMail}
                    onClick={() => setConfirmSendAll(false)}
                  >
                    <span>Cancel</span>
                  </button>
                </div>
              )}
            </div>

            {mailResult && (
              <div className={mailResult.ok ? 'adm-mail-ok' : 'ga-form-error'}>
                {mailResult.text}
              </div>
            )}
          </div>
        )}
      </section>

      {/* Collapsible 24-Lesson Completion Funnel */}
      <section className="brutal-card adm-card">
        <div className="adm-card-head">
          <div>
            <h2>Lesson Completion Funnel (24 Lessons)</h2>
            <p className="adm-muted">How many users completed each lesson — spot where learners drop off.</p>
          </div>
          <button
            type="button"
            className="brutal-btn adm-sm-btn"
            onClick={() => setShowFunnel((v) => !v)}
          >
            {showFunnel ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
            <span>{showFunnel ? 'Hide Funnel' : 'Show Funnel'}</span>
          </button>
        </div>

        {showFunnel && (
          <div className="adm-funnel-grid">
            {(data?.lessonFunnel || []).map((lesson) => {
              const barPct = Math.round((lesson.completedBy / maxFunnel) * 100);
              return (
                <div key={lesson.slug} className="adm-funnel-row">
                  <span className="adm-funnel-num">{String(lesson.number).padStart(2, '0')}</span>
                  <span className="adm-funnel-title" title={lesson.title}>
                    {lesson.title}
                  </span>
                  <div className="adm-funnel-bar-track">
                    <div className="adm-funnel-bar-fill" style={{ width: `${barPct}%` }} />
                  </div>
                  <span className="adm-funnel-count">{lesson.completedBy}</span>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Users Directory & Drill-down */}
      <section className="brutal-card adm-card">
        <div className="adm-card-head">
          <div>
            <h2>Registered Users ({filteredUsers.length})</h2>
            <p className="adm-muted">Click any user row to inspect their exact lessons, quiz scores, challenges, and notes.</p>
          </div>
        </div>

        {/* Filters */}
        <div className="adm-toolbar">
          <div className="adm-search-box">
            <Search size={15} strokeWidth={2.4} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by email, username, rank..."
            />
          </div>

          <div className="adm-selects">
            <AdminSelect
              value={providerFilter}
              onChange={setProviderFilter}
              ariaLabel="Filter provider"
              options={[
                { value: 'all', label: 'All Providers' },
                { value: 'google', label: 'Google' },
                { value: 'github', label: 'GitHub' },
                { value: 'email', label: 'Email OTP' },
              ]}
            />

            <AdminSelect
              value={activityFilter}
              onChange={setActivityFilter}
              ariaLabel="Filter activity"
              options={[
                { value: 'all', label: 'All Users' },
                { value: 'active', label: 'Active Learners' },
                { value: 'certified', label: 'Certified' },
                { value: 'zero', label: 'Zero Progress' },
              ]}
            />

            <AdminSelect
              value={sortBy}
              onChange={setSortBy}
              ariaLabel="Sort users"
              options={[
                { value: 'lastLogin', label: 'Sort: Last Login' },
                { value: 'joined', label: 'Sort: Newest Joined' },
                { value: 'lessons', label: 'Sort: Most Lessons' },
                { value: 'arena', label: 'Sort: Most GitLabs' },
              ]}
            />
          </div>
        </div>

        {/* Users List */}
        <div className="adm-users-list">
          {filteredUsers.length === 0 ? (
            <p className="adm-empty">No users match your current filter.</p>
          ) : (
            filteredUsers.map((u) => {
              const isOpen = expandedUserId === u.id;
              const lessonPct = Math.round((u.lessonsDone / Math.max(1, totals.totalLessons || 24)) * 100);
              return (
                <div key={u.id} className={`adm-user-item ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="adm-user-row"
                    onClick={() => setExpandedUserId(isOpen ? null : u.id)}
                  >
                    <div className="adm-user-id">
                      {u.avatarUrl ? (
                        <img src={u.avatarUrl} alt="" className="adm-avatar" />
                      ) : (
                        <div className="adm-avatar adm-avatar-fallback">
                          {(u.username || u.email || '?').slice(0, 2).toUpperCase()}
                        </div>
                      )}
                      <div className="adm-user-names">
                        <div className="adm-user-handle-row">
                          <strong>{u.username ? `@${u.username}` : '(no handle)'}</strong>
                          <span className={`adm-prov-badge is-${u.authProvider}`}>{u.authProvider}</span>
                          {u.certificate && <span className="adm-cert-badge">CERTIFIED</span>}
                        </div>
                        <span className="adm-user-email">{u.email}</span>
                      </div>
                    </div>

                    <div className="adm-user-stats">
                      <div className="adm-stat-cell">
                        <span className="adm-stat-lbl">Lessons</span>
                        <span className="adm-stat-val">
                          {u.lessonsDone}/{totals.totalLessons || 24} ({lessonPct}%)
                        </span>
                      </div>

                      <div className="adm-stat-cell">
                        <span className="adm-stat-lbl">Last Lesson</span>
                        <span className="adm-stat-val adm-truncate">
                          {u.lastLesson
                            ? `${String(u.lastLesson.number).padStart(2, '0')} · ${u.lastLesson.title}`
                            : 'Not started'}
                        </span>
                      </div>

                      <div className="adm-stat-cell">
                        <span className="adm-stat-lbl">GitLabs</span>
                        <span className="adm-stat-val">
                          {u.arenaSolved}/{totals.totalChallenges || 85} · {u.rankLabel}
                        </span>
                      </div>

                      <div className="adm-stat-cell">
                        <span className="adm-stat-lbl">Notes</span>
                        <span className="adm-stat-val">{u.notesCount}</span>
                      </div>

                      <div className="adm-stat-cell">
                        <span className="adm-stat-lbl">Last Login</span>
                        <span className="adm-stat-val">{formatRelative(u.lastLoginAt)}</span>
                      </div>

                      <span className="adm-chevron" aria-hidden="true">
                        {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                      </span>
                    </div>
                  </button>

                  {isOpen && (
                    <div className="adm-user-detail">
                      <div className="adm-detail-meta">
                        <span>Joined: <strong>{formatDate(u.createdAt)}</strong></span>
                        <span>Last Login: <strong>{formatDate(u.lastLoginAt)} ({formatRelative(u.lastLoginAt)})</strong></span>
                        {u.username && (
                          <a href={`/profile/${u.username}`} target="_blank" rel="noreferrer" className="adm-ext-link">
                            <span>Public Profile</span>
                            <ExternalLink size={12} />
                          </a>
                        )}
                        {u.certificate && (
                          <a
                            href={`/verify/${u.certificate.certId}`}
                            target="_blank"
                            rel="noreferrer"
                            className="adm-ext-link is-gold"
                          >
                            <span>Cert: {u.certificate.certId} ({u.certificate.recipientName})</span>
                            <ExternalLink size={12} />
                          </a>
                        )}
                      </div>

                      <div className="adm-detail-cols">
                        <div className="adm-detail-box">
                          <h4>Quiz Scores &amp; Studied Lessons ({u.quizScores.length})</h4>
                          {u.quizScores.length === 0 ? (
                            <p className="adm-muted-sm">No lesson quizzes attempted yet.</p>
                          ) : (
                            <div className="adm-pills-wrap">
                              {u.quizScores.map((q) => (
                                <span
                                  key={q.slug}
                                  className={`adm-mini-pill ${q.score * 2 > q.total ? 'is-pass' : ''}`}
                                >
                                  {String(q.number).padStart(2, '0')} · {q.title} ({q.score}/{q.total})
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="adm-detail-box">
                          <h4>GitLabs Challenges Solved ({u.arenaSolved})</h4>
                          {u.arenaSolvedIds.length === 0 ? (
                            <p className="adm-muted-sm">
                              No challenges solved yet{u.arenaActiveId ? ` (Active: ${u.arenaActiveId})` : ''}.
                            </p>
                          ) : (
                            <div className="adm-pills-wrap">
                              {u.arenaSolvedIds.map((cid) => (
                                <span key={cid} className="adm-mini-pill is-coral">
                                  {cid}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="adm-detail-box">
                          <h4>Recent Notes ({u.notesCount} total)</h4>
                          {u.recentNotes.length === 0 ? (
                            <p className="adm-muted-sm">No notes saved.</p>
                          ) : (
                            <ul className="adm-notes-list">
                              {u.recentNotes.map((n) => (
                                <li key={n.id}>
                                  <strong>{n.title}</strong>
                                  <span>
                                    {n.topicSlug} · {formatRelative(n.updatedAt)}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
}
