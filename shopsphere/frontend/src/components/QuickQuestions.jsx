import Icon from './Icon.jsx';

const questions = [
  { icon: 'return', label: 'Return after 20 days?', question: 'Can I return a product after 20 days?' },
  { icon: 'refund', label: 'Refund time?', question: 'How long does a refund take?' },
  { icon: 'exchange', label: 'Exchange size?', question: 'Can I exchange a different size?' },
  { icon: 'truck', label: 'Delivery time?', question: 'How long is standard delivery?' },
];

export default function QuickQuestions({ onAsk, disabled }) {
  return (
    <section className="quick-section" aria-label="Suggested questions">
      <p className="section-label">Quick questions</p>
      <div className="quick-questions">
        {questions.map(({ icon, label, question }) => (
          <button key={question} type="button" onClick={() => onAsk(question)} disabled={disabled}>
            <Icon name={icon} size={17} />{label}
          </button>
        ))}
      </div>
    </section>
  );
}
