const PREFIX = "shelfsense_";

export function loadStorage(key, fallback = null) {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch (err) {
    console.warn(`[ShelfSense] Failed to load "${key}":`, err.message);
    return fallback;
  }
}

export function saveStorage(key, value) {
  try {
    const raw = JSON.stringify(value);
    if (raw.length > 500_000) {
      console.warn(`[ShelfSense] Refused to save oversized "${key}" (${raw.length} bytes)`);
      return false;
    }
    localStorage.setItem(PREFIX + key, raw);
    return true;
  } catch (err) {
    console.warn(`[ShelfSense] Failed to save "${key}":`, err.message);
    return false;
  }
}

export function removeStorage(key) {
  try {
    localStorage.removeItem(PREFIX + key);
  } catch (err) {
    console.warn(`[ShelfSense] Failed to remove "${key}":`, err.message);
  }
}

export const STORAGE_KEYS = {
  session: "session",
  prefs: "prefs",
  orders: "orders",
  users: "users",
  rememberEmail: "remember_email",
};
