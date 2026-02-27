export default function StateView({ type, message, onRetry, retryLabel = "Retry" }) {
  return (
    <div className={`state state-${type}`}>
      <p>{message}</p>
      {onRetry ? (
        <button type="button" onClick={onRetry}>
          {retryLabel}
        </button>
      ) : null}
    </div>
  );
}
