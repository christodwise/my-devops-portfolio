import React, { useEffect, useRef, useState } from 'react';
import { Send, X } from 'lucide-react';
import { reply } from '../brain';
import { ChatMessage } from '../types';

const HEAD = `${import.meta.env.BASE_URL}christo-face.webp`;
const SUGGESTIONS = ['Are you open to work?', 'Are you an SRE?', 'How do you use AI?', "What's your stack?", 'What is KubePulse?', 'What have you shipped?', 'How do I reach you?'];

const MiniChristo: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'bot', text: "yo, i'm mini christo 🤖 ask me anything about the real one." },
  ]);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, typing]);

  const ask = (q: string) => {
    if (!q.trim() || typing) return;
    setMessages((m) => [...m, { role: 'user', text: q }]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      setMessages((m) => [...m, { role: 'bot', text: reply(q) }]);
      setTyping(false);
    }, 650);
  };

  return (
    <>
      {open && (
        <div className="chat-panel" role="dialog" aria-label="Chat with mini Christo">
          <header className="chat-head">
            <div className="chat-head-avatar"><img src={HEAD} alt="" /></div>
            <div>
              <strong>mini christo</strong>
              <span>answers from my resume</span>
            </div>
            <button type="button" className="icon-btn icon-btn-sm" onClick={() => setOpen(false)} aria-label="Close chat">
              <X size={18} />
            </button>
          </header>

          <div className="chat-log" ref={logRef} aria-live="polite">
            {messages.map((m, i) => (
              <p key={i} className={`bubble bubble-${m.role}`}>{m.text}</p>
            ))}
            {typing && <p className="bubble bubble-bot typing" aria-label="typing"><span /><span /><span /></p>}
          </div>

          <div className="chat-suggestions">
            {SUGGESTIONS.map((s) => (
              <button key={s} type="button" onClick={() => ask(s)}>{s}</button>
            ))}
          </div>

          <form className="chat-input" onSubmit={(e) => { e.preventDefault(); ask(input); }}>
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask me something" aria-label="Your question" />
            <button type="submit" className="icon-btn icon-btn-sm bg-pink" aria-label="Send" disabled={!input.trim()}>
              <Send size={16} />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        className={`chat-fab ${open ? 'is-open' : ''}`}
        onClick={() => setOpen(!open)}
        aria-label={open ? 'Close chat' : 'Chat with mini Christo'}
      >
        <img src={HEAD} alt="" />
        {!open && <span className="fab-bubble">ask me!</span>}
      </button>
    </>
  );
};

export default MiniChristo;
