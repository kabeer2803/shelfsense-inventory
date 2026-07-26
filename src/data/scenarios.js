export const SCENARIOS = {
  normal: {
    label: "Normal Period",
    icon: "⚖️",
    color: "var(--brand)",
    salesMult: 1.0,
    stockMult: 1.0,
    desc: "Baseline demand from historical sales.",
  },
  holiday: {
    label: "Holiday Spike",
    icon: "🎄",
    color: "var(--success)",
    salesMult: 1.45,
    stockMult: 1.0,
    desc: "Seasonal surge — demand rises sharply across categories.",
  },
  slow: {
    label: "Slow Period",
    icon: "🐢",
    color: "var(--info)",
    salesMult: 0.68,
    stockMult: 1.0,
    desc: "Off-season lull — demand softens, overstock risk grows.",
  },
  shortage: {
    label: "Stock Shortage",
    icon: "⚠️",
    color: "var(--danger)",
    salesMult: 1.1,
    stockMult: 0.45,
    desc: "Supply disruption — on-hand stock drops, stockout risk spikes.",
  },
};
