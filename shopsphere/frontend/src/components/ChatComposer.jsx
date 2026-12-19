import Icon from './Icon.jsx';

export default function ChatComposer({ value, onChange, onSend, loading, inputRef }) {
  function handleSubmit(event) {
    event.preventDefault();
    onSend(value);
  }
  return (
    <form className="composer" onSubmit={handleSubmit}>
      <input
        ref={inputRef}
        id="question"
        aria-label="Your question"
        placeholder="Ask about your order or our policies..."
        autoComplete="off"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        required
      />
      <button type="submit" aria-label="Send question" disabled={loading || !value.trim()}>
        <span>Send</span><Icon name="send" size={19} />
      </button>
    </form>
  );
}
