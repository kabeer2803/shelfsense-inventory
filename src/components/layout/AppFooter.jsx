import { PROJECT } from "../../data/project";

export default function AppFooter() {
  return (
    <footer className="app-footer">
      <span>
        <strong>{PROJECT.name}</strong> · {PROJECT.tagline}
      </span>
      <span className="footer-meta">
        {PROJECT.author} · {PROJECT.stack} · {PROJECT.year}
      </span>
    </footer>
  );
}
