/**
 * MessageBubble Component
 * frontend/src/components/MessageBubble.jsx
 */

import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { formatTimestamp } from '../utils/helpers';

function MessageBubble({ message, animateEnter = false }) {
  const [copied,     setCopied]     = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const isUser      = message.role === 'user';
  const isStreaming = !isUser && message.isStreaming;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content);
    } catch {
      const el = document.createElement('textarea');
      el.value = message.content;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSpeak = () => {
    if (!('speechSynthesis' in window)) {
      alert('Text-to-speech is not supported in your browser.');
      return;
    }
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    const utterance   = new SpeechSynthesisUtterance(message.content);
    utterance.onend   = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const markdownComponents = {
    code({ node, inline, children, ...props }) {
      return inline
        ? <code className="md-code-inline" {...props}>{children}</code>
        : <pre className="md-code-block"><code {...props}>{children}</code></pre>;
    },
    a({ href, children }) {
      return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
    },
  };

  return (
    <div className={`msg-row ${isUser ? 'msg-row-user' : 'msg-row-bot'} ${animateEnter ? 'msg-enter' : ''}`}>
      <div className="msg-wrapper">
        <div className={`msg-bubble ${isUser ? 'msg-bubble-user' : 'msg-bubble-bot'}`}>
          {isUser ? (
            <p className="msg-text">{message.content}</p>
          ) : (
            <div className="msg-markdown">
              <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
                {message.content || (isStreaming ? ' ' : '*No response received.*')}
              </ReactMarkdown>
              {isStreaming && <span className="stream-cursor" aria-hidden="true">▋</span>}
            </div>
          )}
        </div>

        {!isStreaming && (
          <div className={`msg-hover-bar ${isUser ? 'msg-hover-bar-user' : 'msg-hover-bar-bot'}`}>
            {message.timestamp && (
              <span className="msg-time">{formatTimestamp(message.timestamp)}</span>
            )}
            {!isUser && message.content && (
              <div className="msg-actions">
                <button
                  className="msg-action-btn"
                  onClick={handleCopy}
                  title={copied ? 'Copied!' : 'Copy'}
                  aria-label="Copy message"
                >
                  {copied ? (
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  ) : (
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                  )}
                </button>
                <button
                  className={`msg-action-btn ${isSpeaking ? 'msg-action-active' : ''}`}
                  onClick={handleSpeak}
                  title={isSpeaking ? 'Stop reading' : 'Read aloud'}
                  aria-label={isSpeaking ? 'Stop reading' : 'Read message aloud'}
                >
                  {isSpeaking ? (
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                      <line x1="23" y1="9" x2="17" y2="15" />
                      <line x1="17" y1="9" x2="23" y2="15" />
                    </svg>
                  ) : (
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                    </svg>
                  )}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default MessageBubble;
