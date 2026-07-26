export const RAW_PRODUCTS = [
  { id: "BV-101", name: "Spring Valley Water 500ml", cat: "Beverages", icon: "💧", price: 0.99, stock: 420, reorder: 300, sales: [880, 910, 940, 905, 970, 1010] },
  { id: "BV-102", name: "CoolCola Classic 330ml", cat: "Beverages", icon: "🥤", price: 1.2, stock: 95, reorder: 250, sales: [640, 600, 720, 690, 750, 820] },
  { id: "BV-103", name: "Sunny Orange Juice 1L", cat: "Beverages", icon: "🧃", price: 2.4, stock: 60, reorder: 120, sales: [310, 300, 290, 285, 270, 260] },
  { id: "BV-104", name: "Brew Master Coffee Beans 250g", cat: "Beverages", icon: "☕", price: 6.5, stock: 140, reorder: 90, sales: [180, 195, 210, 205, 230, 245] },
  { id: "BV-105", name: "Zen Green Tea 20pk", cat: "Beverages", icon: "🍵", price: 3.1, stock: 900, reorder: 80, sales: [120, 130, 125, 140, 135, 150] },
  { id: "SN-201", name: "Crunch Potato Chips 150g", cat: "Snacks", icon: "🍟", price: 1.8, stock: 210, reorder: 180, sales: [520, 540, 560, 590, 610, 650] },
  { id: "SN-202", name: "ChocoBar Milk Chocolate", cat: "Snacks", icon: "🍫", price: 1.5, stock: 48, reorder: 150, sales: [470, 500, 480, 520, 540, 560] },
  { id: "SN-203", name: "Salted Peanuts 200g", cat: "Snacks", icon: "🥜", price: 2.1, stock: 175, reorder: 100, sales: [240, 235, 250, 245, 255, 260] },
  { id: "SN-204", name: "Golden Cookies Pack", cat: "Snacks", icon: "🍪", price: 2.75, stock: 22, reorder: 120, sales: [330, 360, 340, 380, 410, 440] },
  { id: "SN-205", name: "Rice Crackers 100g", cat: "Snacks", icon: "🍘", price: 1.35, stock: 130, reorder: 90, sales: [150, 160, null, 165, 170, 168] },
  { id: "HH-301", name: "UltraClean Dish Soap 750ml", cat: "Household", icon: "🧼", price: 3.2, stock: 88, reorder: 80, sales: [210, 220, 215, 230, 240, 250] },
  { id: "HH-302", name: "FreshScent Laundry Detergent 2L", cat: "Household", icon: "🧴", price: 8.9, stock: 35, reorder: 60, sales: [120, 130, 125, 140, 150, 160] },
  { id: "HH-303", name: "SoftTouch Paper Towels 6pk", cat: "Household", icon: "🧻", price: 4.5, stock: 150, reorder: 110, sales: [280, 290, 300, 295, 310, 330] },
  { id: "HH-304", name: "Sparkle Glass Cleaner 500ml", cat: "Household", icon: "🪟", price: 2.95, stock: 70, reorder: 60, sales: [95, 100, 98, 105, 110, 108] },
  { id: "HH-305", name: "Trash Bags 30L 20pk", cat: "Household", icon: "🗑️", price: 3.75, stock: 44, reorder: 70, sales: [160, 170, 165, 180, 190, 205] },
  { id: "PC-401", name: "PureCare Shampoo 400ml", cat: "Personal Care", icon: "🧴", price: 5.4, stock: 110, reorder: 80, sales: [190, 200, 195, 210, 220, 225] },
  { id: "PC-402", name: "MintFresh Toothpaste 100ml", cat: "Personal Care", icon: "🪥", price: 2.3, stock: 30, reorder: 100, sales: [260, 270, 280, 290, 300, 320] },
  { id: "PC-403", name: "SilkSoft Hand Soap 250ml", cat: "Personal Care", icon: "🧼", price: 2.8, stock: 96, reorder: 70, sales: [140, 145, 150, 148, 155, 160] },
  { id: "PC-404", name: "DailyGuard Deodorant Stick", cat: "Personal Care", icon: "🧴", price: 3.6, stock: 18, reorder: 90, sales: [210, 220, 215, 225, 235, 250] },
  { id: "PC-405", name: "CottonSoft Facial Tissues", cat: "Personal Care", icon: "🧻", price: 2.1, stock: 640, reorder: 90, sales: [110, 120, 115, 125, 130, 128] },
];

export const MONTHS = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const VIEW_TITLES = {
  dashboard: ["Dashboard", "Overview of your store's inventory health"],
  analytics: ["Analytics", "Visual insights across your catalog"],
  inventory: ["Inventory Management", "Track and filter stock across all products"],
  forecast: ["AI Forecast", "Projected demand for the next 30 days"],
  ailab: ["Insights", "Priority actions, categories & assistant"],
  alerts: ["Alerts", "Products that need your attention"],
  reorder: ["Reorder Recommendations", "AI-suggested purchase orders"],
  scenarios: ["Scenario Simulation", "Model demand under different conditions"],
  settings: ["Account & Settings", "Profile, security, and local data"],
};

export const NAV_ITEMS = [
  { section: "Overview", items: [
    { view: "dashboard", icon: "📊", label: "Dashboard" },
    { view: "analytics", icon: "📈", label: "Analytics" },
  ]},
  { section: "Intelligence", items: [
    { view: "ailab", icon: "💡", label: "Insights" },
    { view: "forecast", icon: "🔮", label: "Forecasts" },
  ]},
  { section: "Operations", items: [
    { view: "inventory", icon: "📦", label: "Inventory" },
    { view: "alerts", icon: "🔔", label: "Alerts", badge: true },
    { view: "reorder", icon: "🛒", label: "Reorder" },
  ]},
  { section: "Simulation", items: [
    { view: "scenarios", icon: "🎛️", label: "Scenarios" },
  ]},
  { section: "Account", items: [
    { view: "settings", icon: "⚙️", label: "Settings" },
  ]},
];
