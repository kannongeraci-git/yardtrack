import React, { useState } from "react";
import { formatElapsed, getElapsedMs, RATE_UNITS, rateUnitShort } from "../data.js";
import { TextField } from "./FormFields.jsx";

const DEFAULT_KINDS = ["Pallet", "Crate", "Drum"];

export default function AssetRow({
  asset,
  tick,
  onToggle,
  showContainer,
  containerCode,
  onDelete,
  onReset,
  onUpdate,
  containers,
  types,
}) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    tag: asset.tag,
    kind: asset.kind,
    containerId: asset.containerId,
    price: asset.price ?? 0,
    rateUnit: asset.rateUnit || "hr",
  });

  const elapsed = formatElapsed(getElapsedMs(asset));
  const isIn = asset.status === "in";
  const kindOptions = types && types.length > 0 ? types : DEFAULT_KINDS;

  function startEdit() {
    setForm({
      tag: asset.tag,
      kind: asset.kind,
      containerId: asset.containerId,
      price: asset.price ?? 0,
      rateUnit: asset.rateUnit || "hr",
    });
    setEditing(true);
  }

  function saveEdit(e) {
    e.preventDefault();
    if (!form.tag.trim()) return;
    onUpdate(asset.id, { ...form, price: form.price === "" ? 0 : Number(form.price) });
    setEditing(false);
  }

  if (editing) {
    return (
      <form
        onSubmit={saveEdit}
        style={{
          padding: "12px 14px",
          borderBottom: "0.5px solid var(--border)",
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}
      >
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "flex-end" }}>
          <TextField
            label="Tag"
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
          {containers && (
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
          )}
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
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button
            type="submit"
            style={{
              border: "0.5px solid var(--border-accent)",
              background: "var(--bg-accent)",
              color: "var(--text-accent)",
              borderRadius: "var(--radius)",
              padding: "6px 14px",
              fontSize: 13,
              fontWeight: 500,
              cursor: "pointer",
            }}
          >
            Save
          </button>
          <button
            type="button"
            onClick={() => setEditing(false)}
            style={{
              border: "0.5px solid var(--border-strong)",
              background: "var(--surface-1)",
              color: "var(--text-primary)",
              borderRadius: "var(--radius)",
              padding: "6px 14px",
              fontSize: 13,
              fontWeight: 500,
              cursor: "pointer",
            }}
          >
            Cancel
          </button>
        </div>
      </form>
    );
  }

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "12px 14px",
        borderBottom: "0.5px solid var(--border)",
        gap: 12,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
        <i
          className={`ti ti-${asset.kind === "Pallet" ? "stack-2" : asset.kind === "Drum" ? "cylinder" : "package"}`}
          style={{ fontSize: 18, color: "var(--text-secondary)" }}
          aria-hidden="true"
        />
        <div>
          <p style={{ margin: 0, fontFamily: "var(--font-mono)", fontSize: 14 }}>{asset.tag}</p>
          <p style={{ margin: 0, fontSize: 12, color: "var(--text-muted)" }}>
            {asset.kind}
            {showContainer ? ` · ${containerCode}` : ""}
            {asset.price ? ` · $${Number(asset.price).toFixed(2)}/${rateUnitShort(asset.rateUnit)}` : ""}
          </p>
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", justifyContent: "flex-end" }}>
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 13,
            color: "var(--text-secondary)",
            minWidth: 68,
            textAlign: "right",
          }}
        >
          {elapsed}
        </span>
        <button
          onClick={() => onToggle(asset.id)}
          style={{
            border: `0.5px solid ${isIn ? "var(--border-success)" : "var(--border-strong)"}`,
            background: isIn ? "var(--bg-success)" : "var(--surface-1)",
            color: isIn ? "var(--text-success)" : "var(--text-secondary)",
            borderRadius: "var(--radius)",
            padding: "6px 14px",
            fontSize: 13,
            fontWeight: 500,
            cursor: "pointer",
          }}
        >
          {isIn ? "In" : "Out"}
        </button>
        {onReset && (
          <button
            onClick={() => onReset(asset.id)}
            aria-label={`Reset time for ${asset.tag}`}
            style={{
              border: "0.5px solid var(--border-strong)",
              background: "var(--surface-2)",
              color: "var(--text-secondary)",
              borderRadius: "var(--radius)",
              padding: "6px 12px",
              fontSize: 13,
              fontWeight: 500,
              cursor: "pointer",
            }}
          >
            Reset time
          </button>
        )}
        {onUpdate && (
          <button
            onClick={startEdit}
            aria-label={`Edit ${asset.tag}`}
            style={{
              border: "0.5px solid var(--border-strong)",
              background: "var(--surface-2)",
              color: "var(--text-primary)",
              borderRadius: "var(--radius)",
              padding: "6px 12px",
              fontSize: 13,
              fontWeight: 500,
              cursor: "pointer",
            }}
          >
            Edit
          </button>
        )}
        {onDelete && (
          <button
            onClick={() => {
              if (window.confirm(`Delete asset ${asset.tag}?`)) onDelete(asset.id);
            }}
            aria-label={`Delete ${asset.tag}`}
            style={{
              border: "0.5px solid var(--border-strong)",
              background: "var(--surface-2)",
              color: "var(--text-danger)",
              borderRadius: "var(--radius)",
              padding: "6px 12px",
              fontSize: 13,
              fontWeight: 500,
              cursor: "pointer",
            }}
          >
            Delete
          </button>
        )}
      </div>
    </div>
  );
}
