import { NAV_ITEMS } from "../../data/products";
import { getAlerts } from "../../lib/buildProducts";
import { useApp } from "../../context/AppContext";
import { useAuth } from "../../context/AuthContext";

export default function Sidebar() {
  const { products, currentView, setCurrentView, sidebarOpen, setSidebarOpen } = useApp();
  const { user, logout } = useAuth();
  const alertCount = getAlerts(products).length;

  const switchView = (view) => setCurrentView(view);

  return (
    <>
      <aside className={`sidebar${sidebarOpen ? " open" : ""}`}>
        <div className="brand">
          <div className="logo">S</div>
          <div>
            <h1>ShelfSense</h1>
            <small>Metro Fresh Mart · Store #1042</small>
          </div>
        </div>
        <nav className="nav">
          {NAV_ITEMS.map((group) => (
            <div key={group.section}>
              <div className="nav-label">{group.section}</div>
              {group.items.map((item) => (
                <button
                  key={item.view}
                  type="button"
                  className={currentView === item.view ? "active" : ""}
                  aria-current={currentView === item.view ? "page" : undefined}
                  onClick={() => switchView(item.view)}
                >
                  <span className="ico">{item.icon}</span> {item.label}
                  {item.badge && alertCount > 0 && <span className="cnt">{alertCount}</span>}
                </button>
              ))}
            </div>
          ))}
        </nav>
        <div className="side-foot">
          <span className="pill">
            <span className="live" /> AI Engine Online
          </span>
          <p style={{ marginTop: 10 }}>Signed in as {user?.name}</p>
          <p style={{ marginTop: 6, color: "var(--text)", fontWeight: 600 }}>{user?.role}</p>
          <button type="button" className="btn ghost sm logout-btn" onClick={logout}>
            Sign out
          </button>
        </div>
      </aside>
      <div
        className={`overlay${sidebarOpen ? " show" : ""}`}
        onClick={() => setSidebarOpen(false)}
      />
    </>
  );
}
