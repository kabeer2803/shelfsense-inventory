import { DEMO_USERS } from "../data/auth";
import { loadStorage, saveStorage, STORAGE_KEYS } from "./storage";
import { hashPassword, isValidEmail, sanitizeText } from "./security";

export function getInitials(name) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function getRegisteredUsers() {
  const raw = loadStorage(STORAGE_KEYS.users, []);
  if (!Array.isArray(raw)) return [];
  return raw.filter((u) => u?.email && u?.passwordHash && u?.name);
}

export function getAllUsers() {
  return [...DEMO_USERS, ...getRegisteredUsers()];
}

const REGISTER_ROLES = ["Team Member", "Inventory Clerk", "Store Manager"];

export async function registerUser({ name, email, password, role }) {
  const cleanName = sanitizeText(name, 80);
  const normalized = sanitizeText(email, 254).toLowerCase();

  if (cleanName.length < 2) return { ok: false, error: "Name must be at least 2 characters." };
  if (!isValidEmail(normalized)) return { ok: false, error: "Enter a valid email address." };
  if (String(password).length < 6) return { ok: false, error: "Password must be at least 6 characters." };
  if (String(password).length > 128) return { ok: false, error: "Password is too long." };

  if (getAllUsers().some((u) => u.email === normalized)) {
    return { ok: false, error: "An account with this email already exists." };
  }

  const passwordHash = await hashPassword(password);
  const cleanRole = REGISTER_ROLES.includes(role) ? role : "Team Member";
  const user = {
    email: normalized,
    passwordHash,
    name: cleanName,
    initials: getInitials(cleanName),
    role: cleanRole,
  };

  const registered = getRegisteredUsers();
  registered.push(user);
  if (!saveStorage(STORAGE_KEYS.users, registered)) {
    return { ok: false, error: "Could not save account. Storage may be full." };
  }
  return { ok: true, user };
}

export async function authenticateUser(email, password) {
  const normalized = sanitizeText(email, 254).toLowerCase();
  if (!normalized || !password) return null;

  const inputHash = await hashPassword(password);
  const match = getAllUsers().find((u) => u.email === normalized);
  if (!match) return null;

  // Demo accounts may use plaintext password field; registered use passwordHash
  if (match.passwordHash) {
    return match.passwordHash === inputHash ? match : null;
  }
  return match.password === password ? match : null;
}

export function toSession(user) {
  return {
    email: user.email,
    name: user.name,
    initials: user.initials,
    role: user.role,
  };
}
