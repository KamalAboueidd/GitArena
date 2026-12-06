import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { BookOpen, Command, StickyNote, Trophy, User } from 'lucide-react';
import AuthModal from './AuthModal';
import CourseCompleteModal from './CourseCompleteModal';
import KeepNotesDrawer from './KeepNotesDrawer';
import { loadNotes, NOTES_EVENT, openKeepNotes } from '../utils/notes-storage';
import { AUTH_EVENT, getAuthState, initAuthAndSync, openAuthModal } from '../utils/sync-client';

export default function NavbarAppShell({
  topics = [],
  challenges = [],
  hideNotesButton = false,
  initialPathname = '/',
}) {
  const [auth, setAuth] = useState({ authenticated: false, user: null, syncing: false });
  const [noteCount, setNoteCount] = useState(0);
  const [pathname, setPathname] = useState(initialPathname);

  useEffect(() => {
    setPathname(window.location.pathname || '/');
    setNoteCount(loadNotes().length);
    setAuth(getAuthState());
    initAuthAndSync();

    const onAuth = (e) => setAuth(e.detail || getAuthState());
    const onNotes = (e) => setNoteCount(Array.isArray(e.detail) ? e.detail.length : loadNotes().length);
    const onPageLoad = () => {
      setPathname(window.location.pathname || '/');
    };

    window.addEventListener(AUTH_EVENT, onAuth);
    window.addEventListener(NOTES_EVENT, onNotes);
    document.addEventListener('astro:page-load', onPageLoad);
    return () => {
      window.removeEventListener(AUTH_EVENT, onAuth);
      window.removeEventListener(NOTES_EVENT, onNotes);
      document.removeEventListener('astro:page-load', onPageLoad);
    };
  }, []);

  const email = auth.user?.email || '';
  const username = auth.user?.username || (email ? email.split('@')[0] : '');
  const avatarUrl = auth.user?.avatarUrl || '';
  const initial = username ? username[0].toUpperCase() : 'U';
  const profileHref = username ? `/profile/${username}` : '/profile';

  const isTopics = pathname.startsWith('/topics');
  const isArena = pathname.startsWith('/arena');
  const isNotes = pathname.startsWith('/notes');
  const isQuickRef = pathname.startsWith('/quick-reference');
  const isProfile = pathname.startsWith('/profile');
  const showSideTab = !hideNotesButton && (isTopics || isArena || isQuickRef);

  return (
    <>
      {!isProfile &&
        (auth.authenticated && auth.user ? (
          <a
            href={profileHref}
            className="brutal-btn github-nav-btn ga-nav-user-pill"
            aria-label={`Open profile for ${username}`}
            title={`Profile · ${username}`}
          >
            {avatarUrl ? (
              <img src={avatarUrl} alt={username} className="ga-nav-avatar-img" />
            ) : (
              <span className="ga-nav-avatar" aria-hidden="true">
                {initial}
              </span>
            )}
            <span className="ga-nav-user-handle">{username}</span>
          </a>
        ) : (
          <button
            type="button"
            className="brutal-btn github-nav-btn ga-nav-account-btn"
            onClick={() => openAuthModal()}
            aria-label="Sign in to sync"
            title="Sign in to save progress & notes"
          >
            <User size={16} strokeWidth={2.3} />
            <span className="ga-nav-account-label">Sign in</span>
          </button>
        ))}

      {/* Desktop Floating Side Tab on Lessons, Quick Reference, and GitLabs */}
      {showSideTab &&
        typeof document !== 'undefined' &&
        createPortal(
          <button
            type="button"
            className="kn-floating-side-tab hide-on-mobile"
            onClick={() => openKeepNotes()}
            aria-label="Open Keep Notes"
            title="Open Keep Notes"
          >
            <StickyNote size={16} strokeWidth={2.5} />
            <span>Notes</span>
            {noteCount > 0 && <span className="kn-side-tab-count">{noteCount}</span>}
          </button>,
          document.body
        )}

      {/* Clean Neo-Brutalist Mobile Bottom Navigation (only when signed in) */}
      {auth?.authenticated && (
        <nav className="ga-mobile-bottom-nav" aria-label="Mobile Navigation">
        <a
          href="/topics/introduction-to-git-and-github"
          className={`ga-mbn-item ${isTopics ? 'is-active' : ''}`}
        >
          <BookOpen size={18} strokeWidth={2.3} />
          <span>Lessons</span>
        </a>
        <a href="/arena" className={`ga-mbn-item ${isArena ? 'is-active' : ''}`}>
          <Trophy size={18} strokeWidth={2.3} />
          <span>GitLabs</span>
        </a>
        <a href="/quick-reference" className={`ga-mbn-item ${isQuickRef ? 'is-active' : ''}`}>
          <Command size={18} strokeWidth={2.3} />
          <span>Commands</span>
        </a>
        {auth.authenticated && auth.user && (
          <>
            <a href="/notes" className={`ga-mbn-item ${isNotes ? 'is-active' : ''}`}>
              <StickyNote size={18} strokeWidth={2.3} />
              <span>Notes</span>
            </a>
            <a href={profileHref} className={`ga-mbn-item ${isProfile ? 'is-active' : ''}`}>
              <User size={18} strokeWidth={2.3} />
              <span>Profile</span>
            </a>
          </>
        )}
        </nav>
      )}

      <KeepNotesDrawer topics={topics} challenges={challenges} />
      <AuthModal />
      <CourseCompleteModal totalTopics={topics.length || 18} />
    </>
  );
}
