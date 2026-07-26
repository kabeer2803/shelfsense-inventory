import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { loadStorage, removeStorage, saveStorage, STORAGE_KEYS } from "../lib/storage";
import { sanitizeText, validateSession } from "../lib/security";
import { authenticateUser, registerUser, toSession } from "../lib/users";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState("");

  useEffect(() => {
    try {
      const session = validateSession(loadStorage(STORAGE_KEYS.session));
      if (session) {
        setUser(session);
      } else {
        removeStorage(STORAGE_KEYS.session);
      }
    } catch (err) {
      console.warn("[ShelfSense] Session restore failed:", err.message);
      removeStorage(STORAGE_KEYS.session);
    } finally {
      setInitializing(false);
    }
  }, []);

  const login = useCallback(async (email, password, rememberMe = false) => {
    setAuthLoading(true);
    setAuthError("");
    try {
      await new Promise((r) => setTimeout(r, 300));
      const match = await authenticateUser(email, password);
      if (!match) {
        setAuthError("Invalid email or password.");
        return false;
      }
      const session = toSession(match);
      setUser(session);
      if (rememberMe) {
        saveStorage(STORAGE_KEYS.rememberEmail, sanitizeText(email, 254).toLowerCase());
      } else {
        removeStorage(STORAGE_KEYS.rememberEmail);
      }
      if (!saveStorage(STORAGE_KEYS.session, session)) {
        setAuthError("Signed in, but could not save session locally.");
      }
      return true;
    } catch (err) {
      setAuthError("Something went wrong. Please try again.");
      console.error("[ShelfSense] Login error:", err);
      return false;
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const register = useCallback(async ({ name, email, password, role }) => {
    setAuthLoading(true);
    setAuthError("");
    try {
      await new Promise((r) => setTimeout(r, 300));
      const result = await registerUser({ name, email, password, role });
      if (!result.ok) {
        setAuthError(result.error);
        return false;
      }
      const session = toSession(result.user);
      setUser(session);
      saveStorage(STORAGE_KEYS.session, session);
      return true;
    } catch (err) {
      setAuthError("Something went wrong. Please try again.");
      console.error("[ShelfSense] Register error:", err);
      return false;
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    removeStorage(STORAGE_KEYS.session);
  }, []);

  const clearAuthError = useCallback(() => setAuthError(""), []);

  return (
    <AuthContext.Provider
      value={{ user, initializing, authLoading, authError, login, register, logout, clearAuthError }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
