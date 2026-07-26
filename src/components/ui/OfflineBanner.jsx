export default function OfflineBanner() {
  return (
    <div className="offline-banner" role="status" aria-live="polite">
      <span>📡</span>
      <span>You&apos;re offline. ShelfSense is using saved data — changes will sync when you reconnect.</span>
    </div>
  );
}
