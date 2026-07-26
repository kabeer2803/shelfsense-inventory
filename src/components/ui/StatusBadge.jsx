export default function StatusBadge({ status }) {
  return <span className={`status ${status.cls}`}>{status.label}</span>;
}
