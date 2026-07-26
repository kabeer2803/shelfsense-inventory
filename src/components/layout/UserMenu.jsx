import { useEffect, useRef, useState } from "react";
import { useApp } from "../../context/AppContext";
import { useAuth } from "../../context/AuthContext";

export default function UserMenu() {
  const { user, logout } = useAuth();
  const { setCurrentView } = useApp();
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    const onDoc = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  if (!user) return null;

  return (
    <div className="user-menu" ref={rootRef}>
      <button
        type="button"
        className="avatar user-menu-trigger"
        aria-expanded={open}
        aria-haspopup="menu"
        title={user.name}
        onClick={() => setOpen((o) => !o)}
      >
        {user.initials || "?"}
      </button>
      {open && (
        <div className="user-menu-panel" role="menu">
          <div className="user-menu-head">
            <strong>{user.name}</strong>
            <span>{user.email}</span>
            <span className="role-tag">{user.role}</span>
          </div>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setCurrentView("settings");
              setOpen(false);
            }}
          >
            Account &amp; settings
          </button>
          <button
            type="button"
            role="menuitem"
            className="danger"
            onClick={() => {
              logout();
              setOpen(false);
            }}
          >
            Sign out
          </button>
        </div>
      )}
    </div>
  );
}
