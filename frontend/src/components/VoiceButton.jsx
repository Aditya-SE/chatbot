/**
 * VoiceButton Component
 * frontend/src/components/VoiceButton.jsx
 */

import { useState, useRef } from 'react';
import { getLanguageCode } from '../utils/helpers';

function VoiceButton({ language, onResult, disabled }) {
  const [isListening, setIsListening] = useState(false);

  const isSupported = 'SpeechRecognition' in window || 'webkitSpeechRecognition' in window;
  const recognitionRef = useRef(null);

  const startListening = () => {
    if (disabled || !isSupported) return;

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition        = new SpeechRecognition();
    recognitionRef.current   = recognition;

    recognition.lang            = getLanguageCode(language);
    recognition.interimResults  = false;
    recognition.maxAlternatives = 1;
    recognition.continuous      = false;

    recognition.onstart = () => setIsListening(true);

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      onResult(transcript);
    };

    recognition.onerror = (event) => {
      setIsListening(false);
      if (event.error === 'not-allowed') {
        alert('Microphone access denied. Please allow microphone permission in your browser settings.');
      } else if (event.error !== 'no-speech') {
        console.warn('Speech recognition error:', event.error);
      }
    };

    recognition.onend = () => setIsListening(false);
    recognition.start();
  };

  const stopListening = () => {
    recognitionRef.current?.stop();
    setIsListening(false);
  };

  const micSvg = (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
      <line x1="12" y1="19" x2="12" y2="23" />
      <line x1="8" y1="23" x2="16" y2="23" />
    </svg>
  );

  if (!isSupported) {
    return (
      <button
        className="voice-btn unsupported"
        onClick={() => alert('Voice input requires a modern browser like Google Chrome or Edge.')}
        title="Voice input not supported in this browser"
        type="button"
        aria-label="Voice input not supported"
      >
        {micSvg}
      </button>
    );
  }

  return (
    <button
      className={`voice-btn ${isListening ? 'listening' : ''}`}
      onClick={isListening ? stopListening : startListening}
      disabled={disabled}
      type="button"
      title={isListening ? 'Stop listening' : `Speak in ${language}`}
      aria-label={isListening ? 'Stop voice input' : 'Start voice input'}
    >
      {micSvg}
    </button>
  );
}

export default VoiceButton;
