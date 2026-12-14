import React, { useState } from "react";
import AssetRow from "../components/AssetRow.jsx";
import { TextField } from "../components/FormFields.jsx";
import { RATE_UNITS } from "../data.js";

export default function AssetsPage({
  containers,
  assets,
  types,
  onToggle,
  onCreateAsset,
  onDeleteAsset,
  onUpdateAsset,
  onResetAssetTime,
  tick,
}) {
  const codeById = Object.fromEntries(containers.map((c) => [c.id, c.code]));
  const kindOptions = types && types.length > 0 ? types : ["Pallet", "Crate", "Drum"];
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    tag: "",
    kind: kindOptions[0] || "Pallet",
    containerId: containers[0]?.id || "",
    price: 0,
    rateUnit: "hr",
  });

  function submit(e) {
    e.preventDefault();
    if (!form.tag.trim() || !form.containerId) return;
    onCreateAsset(form.containerId, {
      tag: form.tag,
      kind: form.kind,
      price: form.price,
      rateUnit: form.rateUnit,
    });
    setForm((f) => ({ ...f, tag: "" }));
    setShowForm(false);
  }

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <h1 style={{ marginBottom: 4 }}>Assets</h1>
          <p style={{ color: "var(--text-secondary)", marginTop: 0, marginBottom: "1.5rem" }}>
            Every asset across all containers.
          </p>
        </div>
        <button
          onClick={() => setShowForm((v) => !v)}
          disabled={containers.length === 0}
          style={{
            border: "0.5px solid var(--border-strong)",
            background: showForm ? "var(--surface-1)" : "var(--surface-2)",
            color: "var(--text-primary)",
            borderRadius: "var(--radius)",
            padding: "8px 14px",
            fontSize: 13,
            fontWeight: 500,
            cursor: containers.length === 0 ? "not-allowed" : "pointer",
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          <i className="ti ti-plus" style={{ fontSize: 16 }} aria-hidden="true" />
          New asset
        </button>
      </div>

      {containers.length === 0 && (
        <p style={{ color: "var(--text-muted)", fontSize: 13, marginTop: -8, marginBottom: "1.5rem" }}>
          Create a container first before adding assets.
        </p>
      )}

      {showForm && containers.length > 0 && (
        <form
          onSubmit={submit}
          style={{
            background: "var(--surface-2)",
            border: "0.5px solid var(--border)",
            borderRadius: 12,
            padding: "1rem 1.25rem",
            marginBottom: "1.5rem",
            display: "flex",
            alignItems: "flex-end",
            gap: 12,
            flexWrap: "wrap",
          }}
        >
          <TextField
            label="Tag"
            placeholder="PLT-0500"
            value={form.tag}
            onChange={(e) => setForm((f) => ({ ...f, tag: e.target.value }))}
            required
          />
          <label style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 13, color: "var(--text-secondary)" }}>
            Kind
            <select
              value={form.kind}
              onChange={(e) => setForm((f) => ({ ...f, kind: e.target.value }))}
              style={{
                height: 36,
                padding: "0 10px",
                borderRadius: "var(--radius)",
                border: "0.5px solid var(--border-strong)",
                background: "var(--surface-1)",
                color: "var(--text-primary)",
                fontSize: 14,
              }}
            >
              {kindOptions.map((k) => (
                <option key={k} value={k}>
                  {k}
                </option>
              ))}
            </select>
          </label>
          <label style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 13, color: "var(--text-secondary)" }}>
            Container
            <select
              value={form.containerId}
              onChange={(e) => setForm((f) => ({ ...f, containerId: e.target.value }))}
              style={{
                height: 36,
                padding: "0 10px",
                borderRadius: "var(--radius)",
                border: "0.5px solid var(--border-strong)",
                background: "var(--surface-1)",
                color: "var(--text-primary)",
                fontSize: 14,
                minWidth: 160,
              }}
            >
              {containers.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.code}
                </option>
              ))}
            </select>
          </label>
          <label style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 13, color: "var(--text-secondary)" }}>
            Price
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 4,
                height: 36,
                padding: "0 10px",
                borderRadius: "var(--radius)",
                border: "0.5px solid var(--border-strong)",
                background: "var(--surface-1)",
              }}
            >
              <span style={{ fontSize: 14, color: "var(--text-secondary)" }}>$</span>
              <input
                type="number"
                min="0"
                step="0.01"
                value={form.price}
                onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
                style={{
                  border: "none",
                  background: "transparent",
                  color: "var(--text-primary)",
                  fontSize: 14,
                  width: 70,
                  padding: 0,
                }}
              />
            </div>
          </label>
          <label style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 13, color: "var(--text-secondary)" }}>
            Rate
            <select
              value={form.rateUnit}
              onChange={(e) => setForm((f) => ({ ...f, rateUnit: e.target.value }))}
              style={{
                height: 36,
                padding: "0 10px",
                borderRadius: "var(--radius)",
                border: "0.5px solid var(--border-strong)",
                background: "var(--surface-1)",
                color: "var(--text-primary)",
                fontSize: 14,
              }}
            >
              {RATE_UNITS.map((r) => (
                <option key={r.value} value={r.value}>
                  {r.label}
                </option>
              ))}
            </select>
          </label>
          <button
            type="submit"
            style={{
              border: "0.5px solid var(--border-accent)",
              background: "var(--bg-accent)",
              color: "var(--text-accent)",
              borderRadius: "var(--radius)",
              padding: "8px 16px",
              fontSize: 13,
              fontWeight: 500,
              cursor: "pointer",
              height: 36,
            }}
          >
            Create asset
          </button>
        </form>
      )}

      <div style={{ background: "var(--surface-2)", border: "0.5px solid var(--border)", borderRadius: 12 }}>
        {assets.map((a) => (
          <AssetRow
            key={a.id}
            asset={a}
            tick={tick}
            onToggle={onToggle}
            showContainer
            containerCode={codeById[a.containerId]}
            onDelete={onDeleteAsset}
            onReset={onResetAssetTime}
            onUpdate={onUpdateAsset}
            containers={containers}
            types={kindOptions}
          />
        ))}
      </div>
    </div>
  );
}
