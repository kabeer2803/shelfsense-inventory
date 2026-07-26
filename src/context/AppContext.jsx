import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { RAW_PRODUCTS } from "../data/products";
import { SCENARIOS } from "../data/scenarios";
import { buildProducts, getReorderList } from "../lib/buildProducts";
import { loadStorage, saveStorage, STORAGE_KEYS } from "../lib/storage";
import { sanitizeText, validateOrders, validatePrefs, VALID_VIEWS } from "../lib/security";
import { validateProducts } from "../lib/validateProducts";

const AppContext = createContext(null);

const DEFAULT_PREFS = {
  currentScenario: "normal",
  currentView: "dashboard",
  searchQuery: "",
  activeCat: "All",
  activeStatus: "all",
};

function loadPrefs() {
  const saved = loadStorage(STORAGE_KEYS.prefs, DEFAULT_PREFS);
  return validatePrefs(saved, Object.keys(SCENARIOS));
}

export function AppProvider({ children }) {
  const validation = useMemo(() => validateProducts(RAW_PRODUCTS), []);
  const prefs = useRef(loadPrefs());

  const [bootstrapping, setBootstrapping] = useState(true);
  const [viewLoading, setViewLoading] = useState(false);
  const [viewError, setViewError] = useState("");
  const [currentScenario, setCurrentScenario] = useState(prefs.current.currentScenario);
  const [products, setProducts] = useState([]);
  const [currentView, setCurrentView] = useState(prefs.current.currentView);
  const [searchQuery, setSearchQuery] = useState(prefs.current.searchQuery);
  const [activeCat, setActiveCat] = useState(prefs.current.activeCat);
  const [activeStatus, setActiveStatus] = useState(prefs.current.activeStatus);
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadingText, setLoadingText] = useState("");
  const [toasts, setToasts] = useState([]);
  const [orders, setOrders] = useState(() => validateOrders(loadStorage(STORAGE_KEYS.orders, [])));

  const addToast = useCallback((type, title, msg) => {
    const id = crypto.randomUUID();
    setToasts((prev) => [...prev, { id, type, title, msg }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3900);
  }, []);

  const safeRun = useCallback(
    (label, fn) => {
      try {
        return fn();
      } catch (err) {
        console.error(`[ShelfSense] Error in ${label}:`, err);
        addToast("err", "Something went wrong", `Could not update “${label}”. Showing last good data.`);
        return null;
      }
    },
    [addToast],
  );

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        await new Promise((r) => setTimeout(r, 350));
        if (cancelled) return;
        const built = buildProducts(validation.clean, prefs.current.currentScenario);
        setProducts(built);
      } catch (err) {
        console.error("[ShelfSense] Bootstrap failed:", err);
        if (!cancelled) setViewError("Failed to load inventory data.");
      } finally {
        if (!cancelled) setBootstrapping(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [validation.clean]);

  useEffect(() => {
    saveStorage(STORAGE_KEYS.prefs, {
      currentScenario,
      currentView,
      searchQuery,
      activeCat,
      activeStatus,
    });
  }, [currentScenario, currentView, searchQuery, activeCat, activeStatus]);

  useEffect(() => {
    saveStorage(STORAGE_KEYS.orders, orders);
  }, [orders]);

  useEffect(() => {
    if (bootstrapping) return;
    const timer = setTimeout(() => {
      if (validation.fixed || validation.dropped) {
        addToast(
          "info",
          "Data validated",
          `${validation.clean.length} products loaded · ${validation.fixed} record${validation.fixed !== 1 ? "s" : ""} auto-repaired` +
            (validation.dropped ? ` · ${validation.dropped} dropped` : "") +
            ".",
        );
      } else {
        addToast("ok", "Data loaded", `${validation.clean.length} products loaded successfully.`);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [bootstrapping, validation, addToast]);

  const switchView = useCallback(
    (view) => {
      if (!VALID_VIEWS.includes(view)) {
        addToast("err", "Page unavailable", "That section could not be opened.");
        return;
      }
      setViewError("");
      setViewLoading(true);
      setTimeout(() => {
        safeRun("navigation", () => setCurrentView(view));
        setViewLoading(false);
        setSidebarOpen(false);
      }, 180);
    },
    [safeRun, addToast],
  );

  const applyScenario = useCallback(
    (key) => {
      const scenario = SCENARIOS[key];
      if (!scenario) {
        addToast("err", "Invalid scenario", "That scenario is not available.");
        return;
      }
      setLoadingText(`Re-running AI forecast for “${scenario.label}”…`);
      setLoading(true);
      setTimeout(() => {
        safeRun("scenario", () => {
          setCurrentScenario(key);
          setProducts(buildProducts(validation.clean, key));
        });
        setLoading(false);
        addToast("ok", "Scenario applied", `${scenario.label} — forecasts, alerts and reorders updated.`);
      }, 650);
    },
    [validation.clean, addToast, safeRun],
  );

  const createPurchaseOrder = useCallback(
    (productId) => {
      const p = products.find((x) => x.id === productId);
      if (!p) {
        addToast("err", "Product not found", "That item is no longer available.");
        return;
      }
      const line = getReorderList(products).find((x) => x.id === productId);
      const qty = line?.qty ?? Math.max(0, p.reorder - p.stock);
      const cost = line?.cost ?? qty * p.price;
      const entry = {
        id: crypto.randomUUID(),
        productId,
        name: p.name,
        at: Date.now(),
        qty,
        cost,
      };
      setOrders((prev) => [entry, ...prev]);
      addToast("ok", "Purchase order created", `PO #${entry.id.slice(0, 8)} — ${p.name} (+${qty} units).`);
    },
    [products, addToast],
  );

  const approveAllOrders = useCallback(() => {
    const list = getReorderList(products);
    if (!list.length) {
      addToast("info", "Nothing to approve", "All products are above their reorder points.");
      return;
    }
    const entries = list.map((p) => ({
      id: crypto.randomUUID(),
      productId: p.id,
      name: p.name,
      at: Date.now(),
      qty: p.qty,
      cost: p.cost,
    }));
    setOrders((prev) => [...entries, ...prev]);
    addToast("ok", "All POs approved", `${list.length} purchase order${list.length > 1 ? "s" : ""} sent to suppliers.`);
  }, [products, addToast]);

  const value = {
    validation,
    products,
    orders,
    currentScenario,
    currentView,
    searchQuery,
    activeCat,
    activeStatus,
    selectedProductId,
    sidebarOpen,
    bootstrapping,
    viewLoading,
    viewError,
    loading,
    loadingText,
    toasts,
    setCurrentView: switchView,
    setSearchQuery: (q) => setSearchQuery(sanitizeText(q, 100)),
    setActiveCat,
    setActiveStatus,
    setSelectedProductId,
    setSidebarOpen,
    setViewError,
    applyScenario,
    createPurchaseOrder,
    approveAllOrders,
    addToast,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
