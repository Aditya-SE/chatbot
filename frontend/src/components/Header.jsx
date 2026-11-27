/**
 * Header Component — Minimal top bar (right-aligned controls)
 * frontend/src/components/Header.jsx
 */

import { useState, useEffect } from 'react';
import { downloadTranscript, downloadPDF } from '../utils/helpers';

const LANGUAGES = ['English', 'Hindi', 'Kannada', 'Marathi'];

function Header({
  isDarkMode,
  onToggleDarkMode,
  language,
  onLanguageChange,
  sidebarOpen,
  onExpandSidebar,
  messages,
  chatTitle,
}) {
  const [showExportMenu, setShowExportMenu] = useState(false);

  useEffect(() => {
    if (!showExportMenu) return;
    const handler = () => setShowExportMenu(false);
    window.addEventListener('click', handler);
    return () => window.removeEventListener('click', handler);
  }, [showExportMenu]);

  const hasMessages = messages && messages.length > 0;

  return (
    <header className="app-header">
      <div className="header-left">
        {!sidebarOpen && (
          <button
            className="header-icon-btn"
            onClick={onExpandSidebar}
            title="Expand sidebar"
            aria-label="Expand sidebar"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        )}
      </div>

      <div className="header-controls">
        <button
          className="header-icon-btn"
          onClick={onToggleDarkMode}
          title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          aria-label="Toggle theme"
        >
          {isDarkMode ? (
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="5" />
              <line x1="12" y1="1" x2="12" y2="3" />
              <line x1="12" y1="21" x2="12" y2="23" />
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
              <line x1="1" y1="12" x2="3" y2="12" />
              <line x1="21" y1="12" x2="23" y2="12" />
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
            </svg>
          ) : (
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          )}
        </button>

        <label htmlFor="lang-select" className="sr-only">Language</label>
        <select
          id="lang-select"
          className="language-select"
          value={language}
          onChange={e => onLanguageChange(e.target.value)}
          title="Response language"
        >
          {LANGUAGES.map(lang => (
            <option key={lang} value={lang}>{lang}</option>
          ))}
        </select>

        <div className="export-wrapper" onClick={e => e.stopPropagation()}>
          <button
            className="header-btn"
            onClick={() => hasMessages && setShowExportMenu(m => !m)}
            disabled={!hasMessages}
            title={hasMessages ? 'Export conversation' : 'No messages to export'}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            <span>Export</span>
          </button>
          {showExportMenu && hasMessages && (
            <div className="export-menu">
              <button onClick={() => { downloadTranscript(messages, chatTitle); setShowExportMenu(false); }}>
                Download .txt
              </button>
              <button onClick={() => { downloadPDF(messages, chatTitle); setShowExportMenu(false); }}>
                Download PDF
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
