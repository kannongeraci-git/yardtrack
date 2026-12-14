import React, { useState } from "react";
import ContainerCard from "../components/ContainerCard.jsx";
import { TextField, ColorSwatchPicker } from "../components/FormFields.jsx";

export default function ContainersPage({ containers, assets, onAddContainer, onDeleteContainer }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ code: "", yard: "", colorId: "gold" });

  function submit(e) {
    e.preventDefault();
    if (!form.code.trim()) return;
    onAddContainer(form);
    setForm({ code: "", yard: "", colorId: "gold" });
    setShowForm(false);
  }

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <h1 style={{ marginBottom: 4 }}>Containers</h1>
          <p style={{ color: "var(--text-secondary)", marginTop: 0, marginBottom: "1.5rem" }}>
            Create containers and open one to edit it or assign assets.
          </p>
        </div>
        <button
          onClick={() => setShowForm((v) => !v)}
          style={{
            border: "0.5px solid var(--border-strong)",
            background: showForm ? "var(--surface-1)" : "var(--surface-2)",
            color: "var(--text-primary)",
            borderRadius: "var(--radius)",
            padding: "8px 14px",
            fontSize: 13,
            fontWeight: 500,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          <i className="ti ti-plus" style={{ fontSize: 16 }} aria-hidden="true" />
          New container
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={submit}
          style={{
            background: "var(--surface-2)",
            border: "0.5px solid var(--border)",
            borderRadius: 12,
            padding: "1rem 1.25rem",
            marginBottom: "1.5rem",
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <TextField
              label="Code"
              placeholder="YRD-5001"
              value={form.code}
              onChange={(e) => setForm((f) => ({ ...f, code: e.target.value }))}
              required
            />
            <TextField
              label="Yard / location"
              placeholder="North Dock"
              value={form.yard}
              onChange={(e) => setForm((f) => ({ ...f, yard: e.target.value }))}
            />
          </div>
          <ColorSwatchPicker
            value={form.colorId}
            onChange={(colorId) => setForm((f) => ({ ...f, colorId }))}
          />
          <div>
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
              }}
            >
              Create container
            </button>
          </div>
        </form>
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 16,
        }}
      >
        {containers.map((c) => {
          const containerAssets = assets.filter((a) => a.containerId === c.id);
          const inCount = containerAssets.filter((a) => a.status === "in").length;
          const outCount = containerAssets.filter((a) => a.status === "out").length;
          return (
            <ContainerCard
              key={c.id}
              container={c}
              assetCount={containerAssets.length}
              inCount={inCount}
              outCount={outCount}
              onDelete={onDeleteContainer}
            />
          );
        })}
      </div>
    </div>
  );
}
