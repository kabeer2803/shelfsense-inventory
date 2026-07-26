import { useEffect, useState } from "react";
import AiCopilot from "./components/ai/AiCopilot";
import { useOnlineStatus } from "./hooks/useOnlineStatus";
import OfflineBanner from "./components/ui/OfflineBanner";
import AuthPage from "./components/auth/AuthPage";
import Sidebar from "./components/layout/Sidebar";
import Topbar from "./components/layout/Topbar";
import ErrorBoundary from "./components/ui/ErrorBoundary";
import Loader from "./components/ui/Loader";
import ProductModal from "./components/ui/ProductModal";
import ToastContainer from "./components/ui/ToastContainer";
import ViewShell from "./components/ui/ViewShell";
import AlertsView from "./components/views/AlertsView";
import AnalyticsView from "./components/views/AnalyticsView";
import DashboardView from "./components/views/DashboardView";
import AppFooter from "./components/layout/AppFooter";
import ForecastView from "./components/views/ForecastView";
import InsightsView from "./components/views/InsightsView";
import InventoryView from "./components/views/InventoryView";
import ReorderView from "./components/views/ReorderView";
import ScenariosView from "./components/views/ScenariosView";
import SettingsView from "./components/views/SettingsView";
import { AppProvider, useApp } from "./context/AppContext";
import { AuthProvider, useAuth } from "./context/AuthContext";

const VIEWS = {
  dashboard: DashboardView,
  analytics: AnalyticsView,
  inventory: InventoryView,
  forecast: ForecastView,
  ailab: InsightsView,
  alerts: AlertsView,
  reorder: ReorderView,
  scenarios: ScenariosView,
  settings: SettingsView,
};

function AppShell() {
  const online = useOnlineStatus();
  const [copilotOpen, setCopilotOpen] = useState(false);
  const {
    products,
    currentView,
    selectedProductId,
    setSelectedProductId,
    bootstrapping,
    viewLoading,
    viewError,
    setViewError,
    loading,
    loadingText,
    toasts,
    createPurchaseOrder,
  } = useApp();

  const ViewComponent = VIEWS[currentView] || DashboardView;
  const selectedProduct = products.find((p) => p.id === selectedProductId) ?? null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentView]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProductId(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [setSelectedProductId]);

  if (bootstrapping) {
    return (
      <div className="boot-screen">
        <div className="spinner" />
        <p>Loading ShelfSense…</p>
      </div>
    );
  }

  return (
    <div className="app">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      {!online && <OfflineBanner />}
      <Sidebar />
      <div className="main">
        <Topbar />
        <div className="content" id="main-content" tabIndex={-1}>
          <ViewShell
            loading={viewLoading}
            error={viewError}
            onRetry={() => setViewError("")}
          >
            <ErrorBoundary>
              <ViewComponent />
            </ErrorBoundary>
          </ViewShell>
          <AppFooter />
        </div>
      </div>

      <button
        type="button"
        className="copilot-fab"
        aria-label="Open inventory copilot"
        onClick={() => setCopilotOpen(true)}
      >
        ✦ Assistant
      </button>

      {copilotOpen && (
        <div className="copilot-drawer-back" role="presentation" onClick={() => setCopilotOpen(false)}>
          <div className="copilot-drawer" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Inventory copilot">
            <button type="button" className="modal-x drawer-close" aria-label="Close copilot" onClick={() => setCopilotOpen(false)}>
              ✕
            </button>
            <AiCopilot compact />
          </div>
        </div>
      )}

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProductId(null)}
          onCreatePO={(id) => {
            createPurchaseOrder(id);
            setSelectedProductId(null);
          }}
        />
      )}

      <ToastContainer toasts={toasts} />
      <Loader show={loading} text={loadingText} />
    </div>
  );
}

function AuthenticatedApp() {
  const { user, initializing } = useAuth();

  if (initializing) {
    return (
      <div className="boot-screen">
        <div className="spinner" />
        <p>Checking session…</p>
      </div>
    );
  }

  if (!user) return <AuthPage />;

  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <AuthenticatedApp />
      </AuthProvider>
    </ErrorBoundary>
  );
}
