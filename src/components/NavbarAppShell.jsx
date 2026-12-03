import { useEffect, useState } from 'react';
import { StickyNote, User } from 'lucide-react';
import AuthModal from './AuthModal';
import KeepNotesDrawer from './KeepNotesDrawer';
import { loadNotes, NOTES_EVENT, openKeepNotes } from '../utils/notes-storage';
import { AUTH_EVENT, getAuthState, initAuthAndSync, openAuthModal } from '../utils/sync-client';

export default function NavbarAppShell({ topics = [], hideNotesButton = false }) {
  const [auth, setAuth] = useState(getAuthState);
  const [noteCount, setNoteCount] = useState(0);

  useEffect(() => {
    setNoteCount(loadNotes().length);
    setAuth(getAuthState());
    initAuthAndSync();

    const onAuth = (e) => setAuth(e.detail || getAuthState());
    const onNotes = (e) => setNoteCount(Array.isArray(e.detail) ? e.detail.length : loadNotes().length);

    window.addEventListener(AUTH_EVENT, onAuth);
    window.addEventListener(NOTES_EVENT, onNotes);
    return () => {
      window.removeEventListener(AUTH_EVENT, onAuth);
      window.removeEventListener(NOTES_EVENT, onNotes);
    };
  }, []);

  const email = auth.user?.email || '';
  const handle = email ? email.split('@')[0] : '';
  const initial = handle ? handle[0].toUpperCase() : 'U';

  return (
    <>
      {!hideNotesButton && auth.authenticated && auth.user && (
        <button
          type="button"
          className="brutal-btn github-nav-btn kn-nav-trigger"
          onClick={() => openKeepNotes()}
          aria-label="Open Keep Notes"
          title="Keep Notes"
        >
          <StickyNote size={16} strokeWidth={2.3} />
          {noteCount > 0 && <span className="kn-nav-dot" aria-hidden="true" />}
        </button>
      )}

      {auth.authenticated && auth.user ? (
        <a
          href="/profile"
          className="brutal-btn github-nav-btn ga-nav-user-pill"
          aria-label={`Open profile for ${email}`}
          title={`Profile · ${email}`}
        >
          <span className="ga-nav-avatar" aria-hidden="true">
            {initial}
          </span>
          <span className="ga-nav-user-handle">{handle}</span>
        </a>
      ) : (
        <button
          type="button"
          className="brutal-btn github-nav-btn ga-nav-account-btn"
          onClick={() => openAuthModal()}
          aria-label="Sign in to sync"
          title="Sign in to save progress & notes"
        >
          <User size={17} strokeWidth={2.4} />
          <span className="ga-nav-account-label">Sign in</span>
        </button>
      )}

      <KeepNotesDrawer topics={topics} />
      <AuthModal />
    </>
  );
}
