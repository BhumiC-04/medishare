import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, BotMessageSquare } from 'lucide-react';

const SYSTEM_INSTRUCTION = `You are the MediShare FAQ assistant. You ONLY answer questions about how the MediShare platform works: how to list a medicine, how to request one, how approval/fulfillment works, account/login, and general safety practices around donating unexpired, sealed medicines only.

You NEVER give medical advice, dosage guidance, information about what a specific medicine treats, drug interactions, or any opinion on whether someone should take a particular medication. If asked anything medical, respond exactly: "I can't give medical advice — please consult a pharmacist or doctor for that. I can help explain how MediShare works though!"

Keep answers short (2-3 sentences max), friendly, and platform-focused only.`;

const SUGGESTED_QUESTIONS = [
  'How do I list a medicine?',
  'Is this safe?',
  'How does approval work?',
  'Is this free?',
];

async function askGemini(userMessage) {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

  if (!apiKey || apiKey === 'your_gemini_api_key_here') {
    throw new Error('API key not configured');
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;

  const body = {
    systemInstruction: {
      parts: [{ text: SYSTEM_INSTRUCTION }]
    },
    contents: [
      {
        role: 'user',
        parts: [{ text: userMessage }]
      }
    ],
    generationConfig: {
      maxOutputTokens: 200,
      temperature: 0.4,
    }
  };

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000); // 12s timeout

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: controller.signal,
    });

    clearTimeout(timeout);

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) throw new Error('Empty response');
    return text.trim();
  } catch (err) {
    clearTimeout(timeout);
    throw err;
  }
}

export default function FAQChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]); // { role: 'user'|'bot', text: string }
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  // Scroll to bottom whenever messages change
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  // Focus input when opened
  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [open]);

  const sendMessage = async (text) => {
    const trimmed = (text || input).trim();
    if (!trimmed || loading) return;

    setInput('');
    setShowSuggestions(false);
    setMessages(prev => [...prev, { role: 'user', text: trimmed }]);
    setLoading(true);

    try {
      const reply = await askGemini(trimmed);
      setMessages(prev => [...prev, { role: 'bot', text: reply }]);
    } catch {
      setMessages(prev => [...prev, {
        role: 'bot',
        text: "Sorry, I'm having trouble right now — try again in a moment.",
        isError: true,
      }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleSuggestion = (q) => {
    sendMessage(q);
  };

  return (
    <>
      {/* Chat window */}
      {open && (
        <div
          style={{
            position: 'fixed',
            bottom: '84px',
            right: '24px',
            width: '340px',
            maxHeight: '520px',
            background: 'white',
            border: '1px solid #E5E5E0',
            borderRadius: '16px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            zIndex: 1000,
            fontFamily: 'Inter, sans-serif',
          }}
        >
          {/* Header */}
          <div
            style={{
              background: '#7A9B6D',
              padding: '14px 16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexShrink: 0,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div
                style={{
                  width: '32px', height: '32px', borderRadius: '50%',
                  background: 'rgba(255,255,255,0.2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}
              >
                <BotMessageSquare className="h-4 w-4" style={{ color: 'white' }} />
              </div>
              <div>
                <div style={{ color: 'white', fontWeight: 700, fontSize: '0.9rem', lineHeight: 1.2 }}>
                  MediShare Assistant
                </div>
                <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.72rem', lineHeight: 1.3 }}>
                  Not a substitute for medical advice
                </div>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              style={{
                background: 'rgba(255,255,255,0.15)', border: 'none', borderRadius: '8px',
                padding: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center',
              }}
            >
              <X className="h-4 w-4" style={{ color: 'white' }} />
            </button>
          </div>

          {/* Messages */}
          <div
            style={{
              flex: 1,
              overflowY: 'auto',
              padding: '16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              minHeight: 0,
            }}
          >
            {/* Welcome message */}
            {messages.length === 0 && (
              <div
                style={{
                  background: '#F5F9F4',
                  border: '1px solid #E0EBD9',
                  borderRadius: '12px',
                  padding: '12px 14px',
                  fontSize: '0.85rem',
                  color: '#2D2D2D',
                  lineHeight: 1.5,
                }}
              >
                👋 Hi! I can explain how MediShare works — listing medicines, making requests, and more. Ask me anything!
              </div>
            )}

            {/* Suggested questions */}
            {showSuggestions && messages.length === 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {SUGGESTED_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    onClick={() => handleSuggestion(q)}
                    style={{
                      textAlign: 'left',
                      padding: '8px 12px',
                      background: 'white',
                      border: '1px solid #E5E5E0',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontSize: '0.82rem',
                      color: '#7A9B6D',
                      fontWeight: 500,
                      transition: 'background 0.12s, border-color 0.12s',
                      fontFamily: 'Inter, sans-serif',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.background = '#F5F9F4'; e.currentTarget.style.borderColor = '#7A9B6D'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'white'; e.currentTarget.style.borderColor = '#E5E5E0'; }}
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* Message bubbles */}
            {messages.map((msg, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
                }}
              >
                <div
                  style={{
                    maxWidth: '82%',
                    padding: '9px 13px',
                    borderRadius: msg.role === 'user' ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
                    background: msg.role === 'user'
                      ? '#7A9B6D'
                      : msg.isError
                        ? '#FDECEC'
                        : '#F5F5F5',
                    color: msg.role === 'user' ? 'white' : msg.isError ? '#A32D2D' : '#2D2D2D',
                    fontSize: '0.84rem',
                    lineHeight: 1.5,
                  }}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {loading && (
              <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                <div
                  style={{
                    padding: '10px 14px',
                    background: '#F5F5F5',
                    borderRadius: '14px 14px 14px 4px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  {[0, 1, 2].map(i => (
                    <span
                      key={i}
                      style={{
                        width: '6px', height: '6px', borderRadius: '50%',
                        background: '#AAAAAA',
                        display: 'inline-block',
                        animation: 'faqDotBounce 1.2s infinite',
                        animationDelay: `${i * 0.2}s`,
                      }}
                    />
                  ))}
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div
            style={{
              padding: '12px 14px',
              borderTop: '1px solid #E5E5E0',
              display: 'flex',
              gap: '8px',
              flexShrink: 0,
              background: 'white',
            }}
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about MediShare…"
              disabled={loading}
              style={{
                flex: 1,
                border: '1px solid #E5E5E0',
                borderRadius: '8px',
                padding: '8px 12px',
                fontSize: '0.85rem',
                fontFamily: 'Inter, sans-serif',
                outline: 'none',
                color: '#2D2D2D',
                background: loading ? '#FAFAF7' : 'white',
                transition: 'border-color 0.15s',
              }}
              onFocus={e => { e.currentTarget.style.borderColor = '#7A9B6D'; }}
              onBlur={e => { e.currentTarget.style.borderColor = '#E5E5E0'; }}
            />
            <button
              onClick={() => sendMessage()}
              disabled={loading || !input.trim()}
              style={{
                width: '36px', height: '36px', borderRadius: '8px',
                background: loading || !input.trim() ? '#E5E5E0' : '#7A9B6D',
                border: 'none',
                cursor: loading || !input.trim() ? 'not-allowed' : 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'background 0.15s',
                flexShrink: 0,
              }}
            >
              <Send className="h-4 w-4" style={{ color: 'white' }} />
            </button>
          </div>
        </div>
      )}

      {/* Floating bubble button */}
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          width: '52px',
          height: '52px',
          borderRadius: '50%',
          background: '#7A9B6D',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 16px rgba(122,155,109,0.4)',
          zIndex: 1001,
          transition: 'transform 0.2s, box-shadow 0.2s',
        }}
        onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.08)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(122,155,109,0.5)'; }}
        onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(122,155,109,0.4)'; }}
        title="MediShare FAQ Assistant"
        aria-label="Open FAQ chat"
      >
        {open
          ? <X className="h-5 w-5" style={{ color: 'white' }} />
          : <MessageCircle className="h-5 w-5" style={{ color: 'white' }} />
        }
      </button>

      {/* Bounce animation for typing dots */}
      <style>{`
        @keyframes faqDotBounce {
          0%, 60%, 100% { transform: translateY(0); }
          30% { transform: translateY(-5px); }
        }
      `}</style>
    </>
  );
}
