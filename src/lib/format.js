export const fmt = (n) => (Number.isFinite(n) ? n : 0).toLocaleString();

export const money = (n) => `$${(Number.isFinite(n) ? n : 0).toFixed(2)}`;

export function toNum(v, fallback) {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}
