export default function ViewShell({ loading, error, onRetry, children }) {
  if (loading) {
    return (
      <div className="view-state">
        <div className="spinner" />
        <p>Loading view…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="view-state error">
        <div className="ei">⚠️</div>
        <h3>Could not load this view</h3>
        <p>{error}</p>
        {onRetry && (
          <button type="button" className="btn sm" onClick={onRetry}>
            Try again
          </button>
        )}
      </div>
    );
  }

  return children;
}
