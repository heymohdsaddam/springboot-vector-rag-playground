import Icon from './Icon.jsx';

export default function ChatHeader({ isDarkTheme, onToggleTheme }) {
  return (
    <header className="chat-header">
      <img className="brand-logo" src={`${import.meta.env.BASE_URL}logo.svg`} alt="ShopSphere logo" width="54" height="54" />
      <div className="brand-text">
        <div className="eyebrow">SHOPSPHERE</div>
        <h1>Customer Support</h1>
        <p><span className="status-dot" /> AI assistant grounded in company policies</p>
      </div>
      <div className="header-badge"><Icon name="sparkles" size={16} /> AI assistant</div>
      <button
        className="theme-toggle"
        type="button"
        onClick={onToggleTheme}
        aria-label={`Switch to ${isDarkTheme ? 'light' : 'dark'} theme`}
        aria-pressed={isDarkTheme}
        title={`Switch to ${isDarkTheme ? 'light' : 'dark'} theme`}
      >
        <Icon name={isDarkTheme ? 'sun' : 'moon'} size={18} />
      </button>
    </header>
  );
}
