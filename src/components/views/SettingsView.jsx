import { useAuth } from "../../context/AuthContext";
import { useApp } from "../../context/AppContext";
import { removeStorage, STORAGE_KEYS } from "../../lib/storage";

export default function SettingsView() {
  const { user, logout } = useAuth();
  const { addToast } = useApp();

  const clearLocalData = () => {
    removeStorage(STORAGE_KEYS.prefs);
    removeStorage(STORAGE_KEYS.orders);
    addToast("ok", "Local data cleared", "Preferences and PO history reset. Refresh to reload defaults.");
  };

  return (
    <section className="view active">
      <div className="grid two-col">
        <div className="card">
          <div className="section-head" style={{ margin: "0 0 14px" }}>
            <h3>Your profile</h3>
            <span className="hint">Signed-in session</span>
          </div>
          <div className="settings-row">
            <span className="l">Name</span>
            <span className="r">{user?.name}</span>
          </div>
          <div className="settings-row">
            <span className="l">Email</span>
            <span className="r">{user?.email}</span>
          </div>
          <div className="settings-row">
            <span className="l">Role</span>
            <span className="r">{user?.role}</span>
          </div>
          <div className="settings-row">
            <span className="l">Store</span>
            <span className="r">Metro Fresh Mart #1042</span>
          </div>
        </div>

        <div className="card">
          <div className="section-head" style={{ margin: "0 0 14px" }}>
            <h3>Security</h3>
            <span className="hint">Demo environment</span>
          </div>
          <p className="settings-note">
            Passwords for registered accounts are hashed locally. For production, connect a secure backend with
            server-side authentication.
          </p>
          <button type="button" className="btn ghost sm" onClick={logout}>
            Sign out on this device
          </button>
        </div>
      </div>

      <div className="card" style={{ marginTop: 18 }}>
        <div className="section-head" style={{ margin: "0 0 10px" }}>
          <h3>Data on this browser</h3>
        </div>
        <p className="settings-note">
          Clears saved filters, scenario choice, and purchase order history. Your login and registered accounts stay.
        </p>
        <button type="button" className="btn ghost sm" onClick={clearLocalData}>
          Reset app preferences &amp; POs
        </button>
      </div>
    </section>
  );
}
