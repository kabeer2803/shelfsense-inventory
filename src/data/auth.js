/** Built-in demo accounts — replace with real auth in production. */
export const DEMO_USERS = [
  {
    email: "admin@shelfsense.com",
    password: "demo123",
    name: "Abdul Kabeer",
    initials: "AK",
    role: "Store Manager",
  },
  {
    email: "staff@shelfsense.com",
    password: "staff123",
    name: "Alex Rivera",
    initials: "AR",
    role: "Inventory Clerk",
  },
];

export const DEMO_ACCOUNTS_HINT = DEMO_USERS.map((u) => ({
  email: u.email,
  password: u.password,
  role: u.role,
}));
