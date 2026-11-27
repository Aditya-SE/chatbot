/**
 * ChatWindow Component
 * frontend/src/components/ChatWindow.jsx
 *
 * - Empty chat shows centered Welcome heading + centered input box
 * - Sending the first message fades out Welcome and glides the input box to the bottom
 * - Streams replies word-by-word via SSE
 */

import { useState, useRef, useEffect, useCallback } from 'react';
import MessageBubble from './MessageBubble';
import VoiceButton   from './VoiceButton';
import { WELCOME_TEXT } from '../config';
import { generateId, truncate } from '../utils/helpers';

function ChatWindow({ chat, language, onUpdateChat }) {
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error,     setError]     = useState(null);

  const messagesEndRef     = useRef(null);
  const textareaRef        = useRef(null);
  const abortControllerRef = useRef(null);

  // Track whether this chat instance started empty so opening an existing
  // chat from the sidebar renders immediately with no entrance animation.
  const startedEmptyRef = useRef(chat.messages.length === 0);

  const isEmpty = chat.messages.length === 0;

  useEffect(() => {
    if (!isEmpty) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chat.messages, isEmpty]);

  const handleInputChange = (e) => {
    setInputText(e.target.value);
    const ta = textareaRef.current;
    if (ta) {
      ta.style.height = 'auto';
      ta.style.height = Math.min(ta.scrollHeight, 180) + 'px';
    }
  };

  async function* readSSEStream(messages) {
    const response = await fetch('/api/chat', {
      method : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body   : JSON.stringify({ messages, language }),
      signal : abortControllerRef.current?.signal,
    });

    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      throw new Error(data.error || `Server error: ${response.status}`);
    }

    const reader  = response.body.getReader();
    const decoder = new TextDecoder();
    let   buffer  = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const parts = buffer.split('\n\n');
      buffer = parts.pop();

      for (const part of parts) {
        for (const line of part.split('\n')) {
          if (!line.startsWith('data: ')) continue;

          const raw = line.slice(6).trim();
          if (raw === '[DONE]') return;

          try {
            const parsed = JSON.parse(raw);
            if (parsed.error)   throw new Error(parsed.error);
            if (parsed.content) yield parsed.content;
          } catch (jsonErr) {
            if (!(jsonErr instanceof SyntaxError)) throw jsonErr;
          }
        }
      }
    }
  }

  const sendMessage = useCallback(async (text = inputText.trim()) => {
    if (!text || isLoading) return;

    setError(null);
    setInputText('');
    if (textareaRef.current) textareaRef.current.style.height = 'auto';

    const userMsg = {
      id       : generateId(),
      role     : 'user',
      content  : text,
      timestamp: new Date().toISOString(),
    };

    const botMsg = {
      id         : generateId(),
      role       : 'assistant',
      content    : '',
      timestamp  : new Date().toISOString(),
      isStreaming: true,
    };

    const withBoth  = [...chat.messages, userMsg, botMsg];
    const autoTitle = chat.messages.length === 0 ? truncate(text, 30) : chat.title;

    onUpdateChat({ messages: withBoth, title: autoTitle });

    setIsLoading(true);
    abortControllerRef.current = new AbortController();

    try {
      const apiMessages = [...chat.messages, userMsg].map(m => ({
        role   : m.role,
        content: m.content,
      }));

      let botContent = '';

      for await (const chunk of readSSEStream(apiMessages)) {
        botContent += chunk;

        onUpdateChat({
          messages: withBoth.map(m =>
            m.id === botMsg.id ? { ...m, content: botContent, isStreaming: true } : m
          ),
          title: autoTitle,
        });
      }

      onUpdateChat({
        messages: withBoth.map(m =>
          m.id === botMsg.id ? { ...m, content: botContent, isStreaming: false } : m
        ),
        title: autoTitle,
      });

    } catch (err) {
      if (err.name === 'AbortError') {
        onUpdateChat({
          messages: withBoth.map(m =>
            m.id === botMsg.id
              ? { ...m, content: m.content || '*(Response cancelled)*', isStreaming: false }
              : m
          ),
        });
      } else {
        setError(err.message || 'Something went wrong. Please try again.');
        onUpdateChat({
          messages: withBoth.filter(m => m.id !== botMsg.id),
        });
      }
    } finally {
      setIsLoading(false);
      abortControllerRef.current = null;
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inputText, isLoading, chat, language]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleStop = () => abortControllerRef.current?.abort();

  const handleVoiceResult = (text) => {
    setInputText(text);
    textareaRef.current?.focus();
  };

  return (
    <div className={`chat-window ${isEmpty ? 'is-empty' : 'has-messages'}`}>
      {/* Welcome heading overlay — visible only when chat has no messages */}
      <div
        className={`welcome-overlay ${isEmpty ? 'welcome-visible' : 'welcome-hidden'}`}
        aria-hidden={!isEmpty}
      >
        <div className="welcome-heading-row">
          <svg
            className="welcome-icon"
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z" />
          </svg>
          <h1 className="welcome-title">{WELCOME_TEXT}</h1>
        </div>
      </div>

      {/* Messages list */}
      <div className="messages-area">
        <div className="messages-inner">
          {chat.messages.map(msg => (
            <MessageBubble
              key={msg.id}
              message={msg}
              animateEnter={startedEmptyRef.current}
            />
          ))}

          {isLoading && chat.messages.length > 0 &&
            chat.messages[chat.messages.length - 1]?.content === '' && (
            <div className="typing-indicator" aria-label="Bot is typing">
              <span /><span /><span />
            </div>
          )}

          {error && (
            <div className="error-banner" role="alert">
              <span>{error}</span>
              <button onClick={() => setError(null)} aria-label="Dismiss error">✕</button>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input box — glides smoothly between center (empty) and bottom (active) */}
      <div className={`input-area ${isEmpty ? 'input-centered' : 'input-bottom'}`}>
        <div className={`input-row ${isEmpty ? 'input-row-welcome' : ''}`}>
          <textarea
            ref={textareaRef}
            className="chat-textarea"
            value={inputText}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            placeholder="Ask something..."
            rows={1}
            disabled={isLoading}
            aria-label="Type your message"
          />

          <div className="input-right-actions">
            <VoiceButton
              language={language}
              onResult={handleVoiceResult}
              disabled={isLoading}
            />

            {isLoading ? (
              <button
                className="send-btn stop-btn"
                onClick={handleStop}
                title="Stop generating"
                aria-label="Stop generating"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <rect x="6" y="6" width="12" height="12" rx="2" />
                </svg>
              </button>
            ) : (
              <button
                className="send-btn"
                onClick={() => sendMessage()}
                disabled={!inputText.trim()}
                title="Send message"
                aria-label="Send message"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="19" x2="12" y2="5" />
                  <polyline points="5 12 12 5 19 12" />
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ChatWindow;
