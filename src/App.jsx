import React, { useState, useEffect } from "react";
import { Routes, Route, useNavigate, useLocation } from "react-router-dom";
import { initialContainers, initialAssets, initialTypes, initialCustomers, initialCompanies, initialTermsList, getElapsedMs, elapsedToRateQuantity, formatElapsed } from "./data.js";
import { getThemeVars } from "./themes.js";
import usePersistentState from "./hooks/usePersistentState.js";
import HomePage from "./pages/HomePage.jsx";
import ContainersPage from "./pages/ContainersPage.jsx";
import ContainerDetailPage from "./pages/ContainerDetailPage.jsx";
import AssetsPage from "./pages/AssetsPage.jsx";
import InvoicesPage from "./pages/InvoicesPage.jsx";
import InvoiceDetailPage from "./pages/InvoiceDetailPage.jsx";
import ListsPage from "./pages/ListsPage.jsx";
import SettingsPage from "./pages/SettingsPage.jsx";

const navItems = [
  { key: "home", label: "Home", icon: "ti-home", path: "/" },
  { key: "containers", label: "Containers", icon: "ti-box", path: "/containers" },
  { key: "assets", label: "Assets", icon: "ti-tag", path: "/assets" },
  { key: "invoices", label: "Invoices", icon: "ti-file-invoice", path: "/invoices" },
  { key: "lists", label: "Lists", icon: "ti-list", path: "/lists" },
  { key: "settings", label: "Settings", icon: "ti-settings", path: "/settings" },
];

export default function App() {
  const [containers, setContainers] = usePersistentState("containers", initialContainers);
  const [assets, setAssets] = usePersistentState("assets", initialAssets);
  const [types, setTypes] = usePersistentState("types", initialTypes);
  const [customers, setCustomers] = usePersistentState("customers", initialCustomers);
  const [companies, setCompanies] = usePersistentState("companies", initialCompanies);
  const [invoices, setInvoices] = usePersistentState("invoices", []);
  const [termsList, setTermsList] = usePersistentState("termsList", initialTermsList);
  const [rawSettings, setSettings] = usePersistentState("settings", {
    language: "en",
    lengthUnit: "ft",
    smallUnit: "in",
    currency: "USD",
    theme: "default",
  });
  const settings = {
    language: "en",
    lengthUnit: "ft",
    smallUnit: "in",
    currency: "USD",
    theme: "default",
    ...rawSettings,
  };
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [tick, setTick] = useState(0);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const t = setInterval(() => setTick((n) => n + 1), 1000);
    return () => clearInterval(t);
  }, []);

  function toggleAssetStatus(assetId) {
    setAssets((prev) =>
      prev.map((a) => {
        if (a.id !== assetId) return a;
        if (a.status === "out") {
          // going out -> in: bank the time from this out-period, stop the clock
          return { ...a, status: "in", accumulatedMs: (a.accumulatedMs || 0) + (Date.now() - a.since) };
        }
        // going in -> out: start a new out-period, keep whatever was already banked
        return { ...a, status: "out", since: Date.now() };
      })
    );
  }

  function addContainer({ code, yard, colorId }) {
    const id = `c${Date.now()}`;
    setContainers((prev) => [
      ...prev,
      { id, code, yard, colorId: colorId || "gold", customerId: "" },
    ]);
    return id;
  }

  function updateContainer(id, updates) {
    setContainers((prev) => prev.map((c) => (c.id === id ? { ...c, ...updates } : c)));
  }

  function deleteContainer(id) {
    setContainers((prev) => prev.filter((c) => c.id !== id));
    setAssets((prev) => prev.filter((a) => a.containerId !== id));
  }

  function deleteAsset(id) {
    setAssets((prev) => prev.filter((a) => a.id !== id));
  }

  function assignAssetToContainer(assetId, containerId) {
    setAssets((prev) => prev.map((a) => (a.id === assetId ? { ...a, containerId } : a)));
  }

  function createAsset(containerId, { tag, kind, price, rateUnit }) {
    const id = `a${Date.now()}`;
    setAssets((prev) => [
      ...prev,
      {
        id,
        containerId,
        tag,
        kind,
        status: "out",
        since: Date.now(),
        accumulatedMs: 0,
        price: price === undefined || price === "" ? 0 : Number(price),
        rateUnit: rateUnit || "hr",
      },
    ]);
  }

  function updateAsset(id, updates) {
    setAssets((prev) => prev.map((a) => (a.id === id ? { ...a, ...updates } : a)));
  }

  function resetAssetTime(id) {
    setAssets((prev) =>
      prev.map((a) => (a.id === id ? { ...a, accumulatedMs: 0, since: Date.now() } : a))
    );
  }

  function resetContainerAssetTimers(containerId) {
    setAssets((prev) =>
      prev.map((a) =>
        a.containerId === containerId
          ? { ...a, status: "in", accumulatedMs: 0, since: Date.now() }
          : a
      )
    );
  }

  function addType(label) {
    setTypes((prev) => (prev.includes(label) ? prev : [...prev, label]));
  }

  function deleteType(label) {
    setTypes((prev) => prev.filter((t) => t !== label));
  }

  function addCustomer(customer) {
    const id = `cu${Date.now()}`;
    setCustomers((prev) => [...prev, { id, ...customer }]);
  }

  function updateCustomer(id, updates) {
    setCustomers((prev) => prev.map((c) => (c.id === id ? { ...c, ...updates } : c)));
  }

  function deleteCustomer(id) {
    setCustomers((prev) => prev.filter((c) => c.id !== id));
  }

  function addCompany(company) {
    const id = `co${Date.now()}`;
    setCompanies((prev) => [...prev, { id, ...company }]);
  }

  function updateCompany(id, updates) {
    setCompanies((prev) => prev.map((c) => (c.id === id ? { ...c, ...updates } : c)));
  }

  function deleteCompany(id) {
    setCompanies((prev) => prev.filter((c) => c.id !== id));
  }

  function addTerms(entry) {
    const id = `tc${Date.now()}`;
    setTermsList((prev) => {
      const isFirst = prev.length === 0;
      return [...prev, { id, ...entry, isDefault: isFirst }];
    });
  }

  function updateTerms(id, updates) {
    setTermsList((prev) => prev.map((t) => (t.id === id ? { ...t, ...updates } : t)));
  }

  function deleteTerms(id) {
    setTermsList((prev) => {
      const next = prev.filter((t) => t.id !== id);
      if (next.length > 0 && !next.some((t) => t.isDefault)) {
        next[0] = { ...next[0], isDefault: true };
      }
      return next;
    });
  }

  function setDefaultTerms(id) {
    setTermsList((prev) => prev.map((t) => ({ ...t, isDefault: t.id === id })));
  }

  function createInvoiceForContainer(containerId) {
    const container = containers.find((c) => c.id === containerId);
    if (!container) return null;
    const containerAssets = assets.filter((a) => a.containerId === containerId);

    const lineItems = containerAssets.map((a, i) => {
      const elapsedMs = getElapsedMs(a);
      const quantity = elapsedToRateQuantity(elapsedMs, a.rateUnit || "hr");
      return {
        id: `li${Date.now()}_${i}`,
        partNumber: a.tag,
        description: `${a.kind} rental \u2014 ${formatElapsed(elapsedMs)} elapsed`,
        unitPrice: a.price || 0,
        quantity,
      };
    });

    const id = `inv${Date.now()}`;
    const invoiceNumber = `INV-${String(invoices.length + 1).padStart(4, "0")}`;
    const defaultTerms = termsList.find((t) => t.isDefault) || termsList[0];
    const invoice = {
      id,
      invoiceNumber,
      date: new Date().toISOString().slice(0, 10),
      containerId,
      customerId: container.customerId || "",
      companyId: companies[0]?.id || "",
      poNumber: "",
      paymentTerms: "Net 30",
      taxRatePercent: 0,
      terms: defaultTerms ? defaultTerms.text : "",
      lineItems,
    };
    setInvoices((prev) => [...prev, invoice]);
    return id;
  }

  function updateInvoice(id, updates) {
    setInvoices((prev) => prev.map((inv) => (inv.id === id ? { ...inv, ...updates } : inv)));
  }

  function deleteInvoice(id) {
    setInvoices((prev) => prev.filter((inv) => inv.id !== id));
  }

  function updateSettings(updates) {
    setSettings((prev) => ({ ...prev, ...updates }));
  }

  return (
    <div
      style={{
        fontFamily: "var(--font-sans)",
        minHeight: "100vh",
        background: "var(--surface-0)",
        color: "var(--text-primary)",
        display: "flex",
        ...getThemeVars(settings.theme),
      }}
    >
      {/* Sidebar hover zone */}
      <div
        onMouseEnter={() => setSidebarOpen(true)}
        onMouseLeave={() => setSidebarOpen(false)}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          bottom: 0,
          width: sidebarOpen ? 232 : 160,
          transition: "width 260ms var(--ease-out)",
          zIndex: 50,
          background: sidebarOpen ? "color-mix(in srgb, var(--surface-1) 88%, transparent)" : "transparent",
          backdropFilter: sidebarOpen ? "blur(14px) saturate(140%)" : "none",
          WebkitBackdropFilter: sidebarOpen ? "blur(14px) saturate(140%)" : "none",
          borderRight: sidebarOpen ? "0.5px solid var(--border-strong)" : "none",
          boxShadow: sidebarOpen ? "var(--shadow-lg)" : "none",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          paddingTop: "1.5rem",
        }}
      >
        {!sidebarOpen && (
          <div
            style={{
              width: 4,
              height: 60,
              background: "linear-gradient(180deg, var(--border-accent), var(--border-strong))",
              borderRadius: 4,
              margin: "auto 5px",
              opacity: 0.7,
            }}
          />
        )}
        {sidebarOpen && (
          <div
            className="page-enter"
            style={{ display: "flex", flexDirection: "column", gap: 3, padding: "0 10px" }}
          >
            <div
              style={{
                fontSize: 16,
                fontWeight: 700,
                fontFamily: "var(--font-display)",
                letterSpacing: "-0.01em",
                padding: "0 10px 16px",
                background: "linear-gradient(120deg, var(--text-accent), var(--text-primary) 70%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              AssetTracker
            </div>
            {navItems.map((item) => {
              const isActive =
                item.path === "/"
                  ? location.pathname === "/"
                  : location.pathname === item.path || location.pathname.startsWith(`${item.path}/`);
              return (
                <button
                  key={item.key}
                  onClick={() => {
                    navigate(item.path);
                    setSidebarOpen(false);
                  }}
                  style={{
                    position: "relative",
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "10px 12px",
                    border: "none",
                    borderRadius: "var(--radius)",
                    background: isActive ? "var(--bg-accent)" : "transparent",
                    color: isActive ? "var(--text-accent)" : "var(--text-secondary)",
                    fontSize: 14,
                    fontWeight: isActive ? 500 : 400,
                    cursor: "pointer",
                    textAlign: "left",
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) e.currentTarget.style.background = "var(--surface-2)";
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) e.currentTarget.style.background = "transparent";
                  }}
                >
                  {isActive && (
                    <span
                      style={{
                        position: "absolute",
                        left: 0,
                        top: 6,
                        bottom: 6,
                        width: 3,
                        borderRadius: 4,
                        background: "var(--text-accent)",
                      }}
                    />
                  )}
                  <i className={`ti ${item.icon}`} style={{ fontSize: 18 }} aria-hidden="true" />
                  {item.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Main content */}
      <div style={{ flex: 1, padding: "2.5rem 3rem", maxWidth: 980, margin: "0 auto" }}>
        <div key={location.pathname} className="page-enter">
          <Routes>
            <Route path="/" element={<HomePage containers={containers} assets={assets} />} />
            <Route
              path="/containers"
              element={
                <ContainersPage
                  containers={containers}
                  assets={assets}
                  onAddContainer={addContainer}
                  onDeleteContainer={deleteContainer}
                />
              }
            />
            <Route
              path="/containers/:id"
              element={
                <ContainerDetailPage
                  containers={containers}
                  assets={assets}
                  customers={customers}
                  onToggle={toggleAssetStatus}
                  onUpdateContainer={updateContainer}
                  onDeleteContainer={deleteContainer}
                  onAssignAsset={assignAssetToContainer}
                  onDeleteAsset={deleteAsset}
                  onResetContainerTimers={resetContainerAssetTimers}
                  onCreateInvoice={createInvoiceForContainer}
                  tick={tick}
                />
              }
            />
            <Route
              path="/assets"
              element={
                <AssetsPage
                  containers={containers}
                  assets={assets}
                  types={types}
                  onToggle={toggleAssetStatus}
                  onCreateAsset={createAsset}
                  onDeleteAsset={deleteAsset}
                  onUpdateAsset={updateAsset}
                  onResetAssetTime={resetAssetTime}
                  tick={tick}
                />
              }
            />
            <Route
              path="/invoices"
              element={
                <InvoicesPage
                  invoices={invoices}
                  containers={containers}
                  onDeleteInvoice={deleteInvoice}
                />
              }
            />
            <Route
              path="/invoices/:id"
              element={
                <InvoiceDetailPage
                  invoices={invoices}
                  containers={containers}
                  customers={customers}
                  companies={companies}
                  onUpdateInvoice={updateInvoice}
                  onDeleteInvoice={deleteInvoice}
                />
              }
            />
            <Route
              path="/lists"
              element={
                <ListsPage
                  types={types}
                  customers={customers}
                  companies={companies}
                  termsList={termsList}
                  onAddType={addType}
                  onDeleteType={deleteType}
                  onAddCustomer={addCustomer}
                  onUpdateCustomer={updateCustomer}
                  onDeleteCustomer={deleteCustomer}
                  onAddCompany={addCompany}
                  onUpdateCompany={updateCompany}
                  onDeleteCompany={deleteCompany}
                  onAddTerms={addTerms}
                  onUpdateTerms={updateTerms}
                  onDeleteTerms={deleteTerms}
                  onSetDefaultTerms={setDefaultTerms}
                />
              }
            />
            <Route
              path="/settings"
              element={<SettingsPage settings={settings} onUpdateSettings={updateSettings} />}
            />
          </Routes>
        </div>
      </div>
    </div>
  );
}
