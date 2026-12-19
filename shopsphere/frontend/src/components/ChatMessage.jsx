import Icon from './Icon.jsx';

export default function ChatMessage({ role, text, error = false, typing = false }) {
  const isUser = role === 'user';
  return (
    <div className={`message-row ${isUser ? 'user-row' : 'assistant-row'}`}>
      <div className={`avatar ${isUser ? 'user-avatar' : 'assistant-avatar'}`}>
        <Icon name={isUser ? 'user' : 'bot'} size={21} />
      </div>
      <div className="message-content">
        <div className="message-author">{isUser ? 'You' : 'ShopSphere Assistant'}</div>
        <div className={`message-bubble ${error ? 'error-bubble' : ''} ${typing ? 'typing-bubble' : ''}`}>
          {error && <Icon name="alert" size={17} />}
          {typing && <span className="typing-dots" aria-hidden="true"><i/><i/><i/></span>}
          <span>{text}</span>
        </div>
      </div>
    </div>
  );
}
