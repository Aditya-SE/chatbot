/**
 * App Component — Root of the React application
 * frontend/src/App.jsx
 */

import { useState, useEffect } from 'react';
import Sidebar    from './components/Sidebar';
import ChatWindow from './components/ChatWindow';
import Header     from './components/Header';
import { generateId } from './utils/helpers';
import './App.css';

const LS = {
  chats       : 'aitm_chats',
  activeChatId: 'aitm_activeChatId',
  darkMode    : 'aitm_darkMode',
  language    : 'aitm_language',
};

function createEmptyChat() {
  const now = new Date().toISOString();
  return {
    id       : generateId(),
    title    : 'New Chat',
    messages : [],
    createdAt: now,
    updatedAt: now,
  };
}

function App() {
  // Default to dark theme
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem(LS.darkMode);
    return saved !== null ? saved === 'true' : true;
  });

  const [language, setLanguage] = useState(() =>
    localStorage.getItem(LS.language) || 'English'
  );

  const [chats, setChats] = useState(() => {
    try {
      const raw = localStorage.getItem(LS.chats);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : [createEmptyChat()];
    } catch {
      return [createEmptyChat()];
    }
  });

  const [activeChatId, setActiveChatId] = useState(() => {
    const saved = localStorage.getItem(LS.activeChatId);
    return saved || null;
  });

  // Collapse sidebar by default on narrow viewports
  const [sidebarOpen, setSidebarOpen] = useState(() => window.innerWidth > 768);

  useEffect(() => {
    if (!activeChatId || !chats.some(c => c.id === activeChatId)) {
      if (chats.length > 0) {
        setActiveChatId(chats[0].id);
      }
    }
  }, [chats, activeChatId]);

  useEffect(() => {
    localStorage.setItem(LS.chats, JSON.stringify(chats));
  }, [chats]);

  useEffect(() => {
    if (activeChatId) localStorage.setItem(LS.activeChatId, activeChatId);
    else localStorage.removeItem(LS.activeChatId);
  }, [activeChatId]);

  useEffect(() => {
    localStorage.setItem(LS.darkMode, isDarkMode);
    document.documentElement.dataset.theme = isDarkMode ? 'dark' : 'light';
  }, [isDarkMode]);

  useEffect(() => {
    localStorage.setItem(LS.language, language);
  }, [language]);

  const activeChat = chats.find(c => c.id === activeChatId) ?? chats[0] ?? null;

  const createNewChat = () => {
    const newChat = createEmptyChat();
    setChats(prev => [newChat, ...prev]);
    setActiveChatId(newChat.id);
    if (window.innerWidth <= 768) setSidebarOpen(false);
  };

  const selectChat = (chatId) => {
    setActiveChatId(chatId);
    if (window.innerWidth <= 768) setSidebarOpen(false);
  };

  const updateChat = (chatId, updates) => {
    setChats(prev =>
      prev.map(c =>
        c.id === chatId
          ? { ...c, ...updates, updatedAt: new Date().toISOString() }
          : c
      )
    );
  };

  const deleteChat = (chatId) => {
    setChats(prev => {
      const remaining = prev.filter(c => c.id !== chatId);
      if (remaining.length === 0) {
        const fresh = createEmptyChat();
        setActiveChatId(fresh.id);
        return [fresh];
      }
      if (activeChatId === chatId) {
        setActiveChatId(remaining[0].id);
      }
      return remaining;
    });
  };

  const renameChat = (chatId, newTitle) =>
    updateChat(chatId, { title: newTitle.trim() || 'New Chat' });

  return (
    <div className={`app-root ${isDarkMode ? 'dark' : 'light'}`}>
      {sidebarOpen && (
        <div
          className="sidebar-backdrop"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <Sidebar
        chats={chats}
        activeChatId={activeChat?.id}
        onSelectChat={selectChat}
        onNewChat={createNewChat}
        onDeleteChat={deleteChat}
        onRenameChat={renameChat}
        isOpen={sidebarOpen}
        onCollapse={() => setSidebarOpen(false)}
      />

      <div className="app-main">
        <Header
          isDarkMode={isDarkMode}
          onToggleDarkMode={() => setIsDarkMode(d => !d)}
          language={language}
          onLanguageChange={setLanguage}
          sidebarOpen={sidebarOpen}
          onExpandSidebar={() => setSidebarOpen(true)}
          messages={activeChat?.messages || []}
          chatTitle={activeChat?.title || 'Chat'}
        />

        {activeChat && (
          <ChatWindow
            key={activeChat.id}
            chat={activeChat}
            language={language}
            onUpdateChat={(updates) => updateChat(activeChat.id, updates)}
          />
        )}
      </div>
    </div>
  );
}

export default App;
