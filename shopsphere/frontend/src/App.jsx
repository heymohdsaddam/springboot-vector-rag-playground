import { useEffect, useRef, useState } from 'react';
import ChatHeader from './components/ChatHeader.jsx';
import ChatMessage from './components/ChatMessage.jsx';
import QuickQuestions from './components/QuickQuestions.jsx';
import ChatComposer from './components/ChatComposer.jsx';
import Icon from './components/Icon.jsx';
import { querySupport } from './services/chatApi.js';

const welcomeMessage = {
  id: 0,
  role: 'assistant',
  text: 'Hi! I can help with returns, exchanges, shipping, payments, refunds and orders. What would you like to know?',
};

export default function App() {
  const [messages, setMessages] = useState([welcomeMessage]);
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const pending = useRef(false);
  const nextId = useRef(1);
  const messageListRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const list = messageListRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [messages, loading]);

  function addMessage(role, text, error = false) {
    const message = { id: nextId.current++, role, text, error };
    setMessages((previous) => [...previous, message]);
  }

  async function sendQuestion(rawQuestion) {
    const text = rawQuestion.trim();
    if (!text || pending.current) return;
    pending.current = true;
    setLoading(true);
    addMessage('user', text);
    setQuestion('');
    try {
      const answer = await querySupport(text);
      addMessage('assistant', answer);
    } catch (error) {
      console.error('ShopSphere API error:', error);
      addMessage('assistant', 'Sorry, I could not reach the support service.', true);
    } finally {
      pending.current = false;
      setLoading(false);
      inputRef.current?.focus();
    }
  }

  return (
    <main className="page" data-theme={isDarkTheme ? 'dark' : 'light'}>
      <section className="chat-app" aria-label="ShopSphere customer support chat">
        <ChatHeader isDarkTheme={isDarkTheme} onToggleTheme={() => setIsDarkTheme((dark) => !dark)} />
        <div className="conversation-strip"><span><Icon name="shield" size={16} /> Company policy assistance</span><span className="conversation-label">SUPPORT CHAT</span></div>
        <div className="messages" ref={messageListRef} role="log" aria-live="polite" aria-relevant="additions text" aria-label="Conversation">
          <div className="conversation-start"><span/> Conversation started <span/></div>
          {messages.map((message) => <ChatMessage key={message.id} {...message} />)}
          {loading && <ChatMessage role="assistant" text="Searching company policies..." typing />}
        </div>
        <div className="chat-bottom">
          <QuickQuestions onAsk={sendQuestion} disabled={loading} />
          <ChatComposer value={question} onChange={setQuestion} onSend={sendQuestion} loading={loading} inputRef={inputRef} />
          <footer className="chat-footer"><Icon name="sparkles" size={14} /> Powered by ShopSphere AI support</footer>
        </div>
      </section>
    </main>
  );
}
