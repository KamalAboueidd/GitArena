import { useEffect, useState } from 'react';
import { Cloud, StickyNote, User } from 'lucide-react';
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

  return (
    <>
      {!hideNotesButton && (
        <button
          type="button"
          className="brutal-btn github-nav-btn kn-nav-trigger"
          onClick={() => openKeepNotes()}
          aria-label="Open Keep Notes"
          title="Keep Notes"
        >
          <StickyNote size={17} strokeWidth={2.4} />
          {noteCount > 0 && <span className="kn-nav-dot" aria-hidden="true" />}
        </button>
      )}

      <button
        type="button"
        className={`brutal-btn github-nav-btn ga-nav-account-btn ${
          auth.authenticated ? 'is-signed-in' : ''
        }`}
        onClick={() => openAuthModal()}
        aria-label={auth.authenticated ? `Signed in as ${auth.user?.email}` : 'Sign in to sync'}
        title={auth.authenticated ? `Synced: ${auth.user?.email}` : 'Sign in with Email to Sync'}
      >
        {auth.authenticated ? (
          <>
            <Cloud size={17} strokeWidth={2.4} style={{ color: '#16a34a' }} />
            <span className="ga-nav-account-label">Synced</span>
          </>
        ) : (
          <>
            <User size={17} strokeWidth={2.4} />
            <span className="ga-nav-account-label">Sign in</span>
          </>
        )}
      </button>

      <KeepNotesDrawer topics={topics} />
      <AuthModal />
    </>
  );
}
