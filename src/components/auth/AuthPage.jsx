import { useState } from "react";
import { DEMO_ACCOUNTS_HINT } from "../../data/auth";
import { useFormValidation } from "../../hooks/useFormValidation";
import { loadStorage, STORAGE_KEYS } from "../../lib/storage";
import { validateLoginForm, validateRegisterForm } from "../../lib/validators";
import PasswordField from "../ui/PasswordField";
import { useAuth } from "../../context/AuthContext";

const remembered = () => loadStorage(STORAGE_KEYS.rememberEmail, "") || "";

const LOGIN_INITIAL = () => ({ email: remembered(), password: "", rememberMe: Boolean(remembered()) });
const REGISTER_INITIAL = { name: "", email: "", password: "", confirmPassword: "", role: "Team Member" };

function LoginForm({ onSwitch }) {
  const { login, authLoading, authError } = useAuth();
  const { values, setField, setValues, validateAll, getFieldError } = useFormValidation(
    LOGIN_INITIAL(),
    validateLoginForm,
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateAll()) return;
    await login(values.email, values.password, values.rememberMe);
  };

  const fillDemo = (account) => {
    setValues({ email: account.email, password: account.password, rememberMe: false });
  };

  return (
    <form className="login-form" onSubmit={handleSubmit} noValidate>
      <h2>Welcome back</h2>
      <p className="login-sub">Sign in to manage stock, forecasts, and purchase orders.</p>

      {authError && (
        <div className="form-banner err" role="alert">
          {authError}
        </div>
      )}

      <div className="field">
        <label htmlFor="login-email">Work email</label>
        <input
          id="login-email"
          type="email"
          autoComplete="email"
          placeholder="you@store.com"
          value={values.email}
          onChange={(e) => setField("email", e.target.value)}
          className={getFieldError("email") ? "invalid" : ""}
          disabled={authLoading}
        />
        {getFieldError("email") && <span className="field-error">{getFieldError("email")}</span>}
      </div>

      <PasswordField
        id="login-password"
        label="Password"
        autoComplete="current-password"
        placeholder="Enter your password"
        value={values.password}
        onChange={(e) => setField("password", e.target.value)}
        error={getFieldError("password")}
        disabled={authLoading}
      />

      <div className="login-options">
        <label className="check-row">
          <input
            type="checkbox"
            checked={Boolean(values.rememberMe)}
            onChange={(e) => setField("rememberMe", e.target.checked)}
            disabled={authLoading}
          />
          Remember email on this device
        </label>
      </div>

      <button type="submit" className="btn login-btn" disabled={authLoading}>
        {authLoading ? "Signing in…" : "Sign in to dashboard"}
      </button>

      <div className="demo-accounts">
        <span className="hint">Try a demo account</span>
        <div className="demo-btns">
          {DEMO_ACCOUNTS_HINT.map((acc) => (
            <button key={acc.email} type="button" className="demo-chip" disabled={authLoading} onClick={() => fillDemo(acc)}>
              {acc.role}
            </button>
          ))}
        </div>
      </div>

      <p className="auth-switch">
        New to ShelfSense?{" "}
        <button type="button" className="link-btn" onClick={onSwitch} disabled={authLoading}>
          Create an account
        </button>
      </p>
    </form>
  );
}

function RegisterForm({ onSwitch }) {
  const { register, authLoading, authError } = useAuth();
  const { values, setField, validateAll, getFieldError } = useFormValidation(
    REGISTER_INITIAL,
    validateRegisterForm,
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateAll()) return;
    await register({
      name: values.name,
      email: values.email,
      password: values.password,
      role: values.role,
    });
  };

  return (
    <form className="login-form" onSubmit={handleSubmit} noValidate>
      <h2>Create your account</h2>
      <p className="login-sub">Join your store team on ShelfSense.</p>

      {authError && (
        <div className="form-banner err" role="alert">
          {authError}
        </div>
      )}

      <div className="field">
        <label htmlFor="register-name">Full name</label>
        <input
          id="register-name"
          type="text"
          autoComplete="name"
          placeholder="Jane Smith"
          value={values.name}
          onChange={(e) => setField("name", e.target.value)}
          className={getFieldError("name") ? "invalid" : ""}
          disabled={authLoading}
        />
        {getFieldError("name") && <span className="field-error">{getFieldError("name")}</span>}
      </div>

      <div className="field">
        <label htmlFor="register-email">Work email</label>
        <input
          id="register-email"
          type="email"
          autoComplete="email"
          placeholder="you@store.com"
          value={values.email}
          onChange={(e) => setField("email", e.target.value)}
          className={getFieldError("email") ? "invalid" : ""}
          disabled={authLoading}
        />
        {getFieldError("email") && <span className="field-error">{getFieldError("email")}</span>}
      </div>

      <div className="field">
        <label htmlFor="register-role">Role</label>
        <select
          id="register-role"
          className="sort-select full-width"
          value={values.role}
          onChange={(e) => setField("role", e.target.value)}
          disabled={authLoading}
        >
          <option value="Team Member">Team Member</option>
          <option value="Inventory Clerk">Inventory Clerk</option>
          <option value="Store Manager">Store Manager</option>
        </select>
      </div>

      <PasswordField
        id="register-password"
        label="Password"
        autoComplete="new-password"
        placeholder="At least 6 characters"
        value={values.password}
        onChange={(e) => setField("password", e.target.value)}
        error={getFieldError("password")}
        disabled={authLoading}
      />

      <PasswordField
        id="register-confirm"
        label="Confirm password"
        autoComplete="new-password"
        placeholder="Re-enter password"
        value={values.confirmPassword}
        onChange={(e) => setField("confirmPassword", e.target.value)}
        error={getFieldError("confirmPassword")}
        disabled={authLoading}
      />

      <button type="submit" className="btn login-btn" disabled={authLoading}>
        {authLoading ? "Creating account…" : "Create account & sign in"}
      </button>

      <p className="auth-switch">
        Already registered?{" "}
        <button type="button" className="link-btn" onClick={onSwitch} disabled={authLoading}>
          Sign in
        </button>
      </p>
    </form>
  );
}

const HERO_POINTS = [
  { icon: "📦", title: "Live inventory", text: "20 SKUs with stock levels, trends, and alerts." },
  { icon: "🔮", title: "AI forecasting", text: "30-day demand projections and scenario planning." },
  { icon: "🛒", title: "Smart reorders", text: "One-click POs with safety stock built in." },
];

export default function AuthPage() {
  const [mode, setMode] = useState("login");
  const { clearAuthError } = useAuth();

  const switchMode = (next) => {
    clearAuthError();
    setMode(next);
  };

  return (
    <div className="login-page">
      <div className="login-shell">
        <aside className="login-hero" aria-hidden="true">
          <div className="login-hero-brand">
            <div className="logo lg">S</div>
            <div>
              <h1>ShelfSense</h1>
              <p>Retail inventory intelligence for Metro Fresh Mart</p>
            </div>
          </div>
          <ul className="login-hero-list">
            {HERO_POINTS.map((item) => (
              <li key={item.title}>
                <span className="hero-ico">{item.icon}</span>
                <div>
                  <strong>{item.title}</strong>
                  <span>{item.text}</span>
                </div>
              </li>
            ))}
          </ul>
          <p className="login-hero-foot">Secure sign-in · Session saved on this browser · Role-based access</p>
        </aside>

        <div className="login-card">
          <div className="login-brand mobile-only">
            <div className="logo">S</div>
            <div>
              <h1>ShelfSense</h1>
              <p>Inventory forecasting</p>
            </div>
          </div>

          {mode === "login" ? (
            <LoginForm onSwitch={() => switchMode("register")} />
          ) : (
            <RegisterForm onSwitch={() => switchMode("login")} />
          )}
        </div>
      </div>
    </div>
  );
}
