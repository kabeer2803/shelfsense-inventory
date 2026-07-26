export default function TrendArrow({ slope }) {
  if (slope > 4) return <span className="trend up">▲ Rising</span>;
  if (slope < -4) return <span className="trend down">▼ Falling</span>;
  return <span className="trend flat">— Stable</span>;
}
