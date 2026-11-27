/**
 * Helper utilities for the AITM Chatbot frontend.
 * frontend/src/utils/helpers.js
 */

/**
 * Generate a short unique ID for chats and messages.
 * Combines timestamp with random alphanumeric string.
 * @returns {string}
 */
export function generateId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

/**
 * Format an ISO timestamp for display inside a message bubble.
 * @param {string} isoString
 * @returns {string} e.g. "10:35 AM"
 */
export function formatTimestamp(isoString) {
  if (!isoString) return '';
  return new Date(isoString).toLocaleTimeString([], {
    hour  : '2-digit',
    minute: '2-digit',
  });
}

/**
 * Format an ISO timestamp for the sidebar chat list (relative date).
 * @param {string} isoString
 * @returns {string} e.g. "Today", "Yesterday", "3 days ago", "12/11/2026"
 */
export function formatDate(isoString) {
  if (!isoString) return '';
  const date    = new Date(isoString);
  const now     = new Date();
  const diffMs  = now - date;
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays  < 7) return `${diffDays} days ago`;
  return date.toLocaleDateString();
}

/**
 * Truncate a string to maxLength characters, appending "…" if needed.
 * @param {string} text
 * @param {number} maxLength
 * @returns {string}
 */
export function truncate(text, maxLength = 40) {
  if (!text) return '';
  return text.length > maxLength ? text.slice(0, maxLength) + '…' : text;
}

/**
 * Map a language name to its BCP 47 tag for the Web Speech API.
 * @param {string} language
 * @returns {string}
 */
export function getLanguageCode(language) {
  const map = {
    'English': 'en-IN',
    'Hindi'  : 'hi-IN',
    'Kannada': 'kn-IN',
    'Marathi': 'mr-IN',
  };
  return map[language] || 'en-IN';
}

/**
 * Download the current conversation as a plain-text .txt file.
 * @param {Array}  messages  - array of message objects
 * @param {string} chatTitle - title of the chat session
 */
export function downloadTranscript(messages, chatTitle = 'Chat') {
  const header = [
    '╔══════════════════════════════════════════════════════╗',
    '║   AITM College Assistant — Chat Transcript            ║',
    '╚══════════════════════════════════════════════════════╝',
    `Chat     : ${chatTitle}`,
    `Exported : ${new Date().toLocaleString()}`,
    `Messages : ${messages.length}`,
    '─'.repeat(56),
    '',
  ].join('\n');

  const body = messages.map((msg, i) => {
    const role = msg.role === 'user' ? '👤 You' : '🤖 AITM Bot';
    const time = formatTimestamp(msg.timestamp);
    return `[${time}] ${role}:\n${msg.content}`;
  }).join('\n\n' + '─'.repeat(40) + '\n\n');

  const blob = new Blob([header + body], { type: 'text/plain;charset=utf-8' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = `${chatTitle.replace(/[^a-z0-9]/gi, '_').slice(0, 50)}_transcript.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Open a print dialog pre-formatted for PDF export.
 * @param {Array}  messages
 * @param {string} chatTitle
 */
export function downloadPDF(messages, chatTitle = 'Chat') {
  const printWindow = window.open('', '_blank');
  if (!printWindow) {
    alert('Pop-up was blocked. Please allow pop-ups for PDF download.');
    return;
  }

  const rows = messages.map(msg => {
    const isUser = msg.role === 'user';
    const name   = isUser ? '👤 You' : '🤖 AITM Bot';
    const time   = formatTimestamp(msg.timestamp);
    const bg     = isUser ? '#e0e7ff' : '#f3f4f6';
    const border = isUser ? '#6366f1' : '#9ca3af';
    return `
      <div style="margin:10px 0;padding:12px;background:${bg};border-left:4px solid ${border};border-radius:6px;">
        <strong style="color:#374151">${name}</strong>
        <span style="color:#6b7280;font-size:12px;margin-left:8px">${time}</span>
        <p style="margin:6px 0 0;white-space:pre-wrap">${msg.content.replace(/</g,'&lt;').replace(/>/g,'&gt;')}</p>
      </div>`;
  }).join('');

  printWindow.document.write(`<!DOCTYPE html>
<html><head>
  <title>${chatTitle} — AITM Chatbot</title>
  <style>body{font-family:'Segoe UI',sans-serif;padding:24px;max-width:800px;margin:auto}h1{color:#6366f1}hr{border:1px solid #e5e7eb}</style>
</head><body>
  <h1>🎓 AITM College Assistant</h1>
  <h2>${chatTitle}</h2>
  <p><em>Exported: ${new Date().toLocaleString()}</em></p><hr>
  ${rows}
</body></html>`);
  printWindow.document.close();
  setTimeout(() => printWindow.print(), 500);
}
