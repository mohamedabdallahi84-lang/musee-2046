export default function Guide({ message }) {
  return (
    <div className="guide">
      <span className="guide-emoji" aria-hidden="true">🤖</span>
      <p className="guide-bulle" aria-live="polite">
        <strong>Nova, ton guide :</strong> {message}
      </p>
    </div>
  );
}