/**
 * Sidebar Component
 * frontend/src/components/Sidebar.jsx
 */

import { useState } from 'react';
import { truncate } from '../utils/helpers';

function Sidebar({
  chats,
  activeChatId,
  onSelectChat,
  onNewChat,
  onDeleteChat,
  onRenameChat,
  isOpen,
  onCollapse,
}) {
  const [historyOpen,     setHistoryOpen]     = useState(true);
  const [editingId,       setEditingId]       = useState(null);
  const [editTitle,       setEditTitle]       = useState('');
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  const startEdit = (chat, e) => {
    e.stopPropagation();
    setDeleteConfirmId(null);
    setEditingId(chat.id);
    setEditTitle(chat.title);
  };

  const saveEdit = (chatId) => {
    if (editTitle.trim()) onRenameChat(chatId, editTitle.trim());
    setEditingId(null);
    setEditTitle('');
  };

  const handleEditKeyDown = (e, chatId) => {
    if (e.key === 'Enter') saveEdit(chatId);
    if (e.key === 'Escape') {
      setEditingId(null);
      setEditTitle('');
    }
  };

  const askDelete = (chatId, e) => {
    e.stopPropagation();
    setEditingId(null);
    setDeleteConfirmId(chatId);
  };

  const confirmDelete = (chatId) => {
    onDeleteChat(chatId);
    setDeleteConfirmId(null);
  };

  return (
    <aside className={`sidebar ${isOpen ? 'sidebar-open' : 'sidebar-closed'}`} aria-label="Sidebar">
      <div className="sidebar-top">
        <button
          className="sidebar-collapse-btn"
          onClick={onCollapse}
          title="Collapse sidebar"
          aria-label="Collapse sidebar"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
      </div>

      <div className="sidebar-new-wrap">
        <button className="new-chat-btn" onClick={onNewChat} title="Start a new chat">
          <span>New Chat</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </button>
      </div>

      <div className="sidebar-history-section">
        <button
          className="history-toggle"
          onClick={() => setHistoryOpen(o => !o)}
          aria-expanded={historyOpen}
        >
          <span>Chat History</span>
          <svg
            className={`history-chevron ${historyOpen ? 'open' : ''}`}
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>

        {historyOpen && (
          <nav className="sidebar-list" aria-label="Chat history">
            {chats.length === 0 ? (
              <div className="sidebar-empty">No chats yet</div>
            ) : (
              chats.map(chat => (
                <div
                  key={chat.id}
                  className={`chat-item ${chat.id === activeChatId ? 'chat-item-active' : ''}`}
                  onClick={() => onSelectChat(chat.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={e => e.key === 'Enter' && onSelectChat(chat.id)}
                >
                  <div className="chat-meta">
                    {editingId === chat.id ? (
                      <input
                        className="rename-input"
                        value={editTitle}
                        onChange={e => setEditTitle(e.target.value)}
                        onBlur={() => saveEdit(chat.id)}
                        onKeyDown={e => handleEditKeyDown(e, chat.id)}
                        onClick={e => e.stopPropagation()}
                        autoFocus
                        maxLength={60}
                      />
                    ) : (
                      <span
                        className="chat-title"
                        onDoubleClick={e => startEdit(chat, e)}
                        title={chat.title}
                      >
                        {truncate(chat.title, 28)}
                      </span>
                    )}
                  </div>

                  {deleteConfirmId === chat.id ? (
                    <div className="delete-confirm" onClick={e => e.stopPropagation()}>
                      <button
                        className="confirm-yes"
                        onClick={() => confirmDelete(chat.id)}
                        title="Confirm delete"
                        aria-label="Confirm delete"
                      >
                        ✓
                      </button>
                      <button
                        className="confirm-no"
                        onClick={() => setDeleteConfirmId(null)}
                        title="Cancel"
                        aria-label="Cancel delete"
                      >
                        ✕
                      </button>
                    </div>
                  ) : (
                    <div className="chat-actions">
                      <button
                        className="chat-action-btn"
                        onClick={e => startEdit(chat, e)}
                        title="Rename"
                        aria-label="Rename chat"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 20h9" />
                          <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                        </svg>
                      </button>
                      <button
                        className="chat-action-btn chat-action-delete"
                        onClick={e => askDelete(chat.id, e)}
                        title="Delete"
                        aria-label="Delete chat"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="3 6 5 6 21 6" />
                          <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                          <path d="M10 11v6" />
                          <path d="M14 11v6" />
                          <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                        </svg>
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </nav>
        )}
      </div>
    </aside>
  );
}

export default Sidebar;
