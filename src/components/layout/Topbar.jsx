import { useMemo, useState } from "react";
import { VIEW_TITLES } from "../../data/products";
import { SCENARIOS } from "../../data/scenarios";
import { getReorderList } from "../../lib/buildProducts";
import { useApp } from "../../context/AppContext";
import UserMenu from "./UserMenu";

export default function Topbar() {
  const { currentView, currentScenario, searchQuery, setSearchQuery, setSidebarOpen, products, setCurrentView } =
    useApp();
  const [searchOpen, setSearchOpen] = useState(false);
  const [title, subtitle] = VIEW_TITLES[currentView] || ["", ""];
  const scenario = SCENARIOS[currentScenario];
  const reorderCount = getReorderList(products).length;
  const lastSync = useMemo(
    () =>
      new Date().toLocaleTimeString(undefined, {
        hour: "2-digit",
        minute: "2-digit",
      }),
    [currentScenario, products.length],
  );

  return (
    <header className="topbar">
      <button type="button" className="hamburger" aria-label="Toggle menu" onClick={() => setSidebarOpen((o) => !o)}>
        ☰
      </button>
      <div className="topbar-titles">
        <h2>{title}</h2>
        <div className="sub">{subtitle}</div>
      </div>
      <div className="spacer" />
      <span className="sync-badge" title="Forecast last refreshed">
        Synced {lastSync}
      </span>
      {reorderCount > 0 && (
        <button type="button" className="reorder-pill" onClick={() => setCurrentView("reorder")}>
          {reorderCount} PO{reorderCount !== 1 ? "s" : ""} suggested
        </button>
      )}
      <div className="scenario-badge">
        <span className="d" style={{ background: scenario.color }} />
        <span>{scenario.label}</span>
      </div>
      <button
        type="button"
        className="search-toggle"
        aria-label="Toggle search"
        onClick={() => setSearchOpen((o) => !o)}
      >
        🔍
      </button>
      <div className={`search-wrap${searchOpen ? " open" : ""}`}>
        <span className="si">🔍</span>
        <input
          className="search"
          placeholder="Search products…"
          aria-label="Search products"
          maxLength={100}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
      <UserMenu />
    </header>
  );
}
