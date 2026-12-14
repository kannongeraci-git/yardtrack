import React from "react";
import { COLOR_PRESETS } from "../data.js";

export function TextField({ label, ...props }) {
  return (
    <label style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 13, color: "var(--text-secondary)" }}>
      {label}
      <input
        {...props}
        style={{
          height: 36,
          padding: "0 10px",
          borderRadius: "var(--radius)",
          border: "0.5px solid var(--border-strong)",
          background: "var(--surface-1)",
          color: "var(--text-primary)",
          fontSize: 14,
        }}
      />
    </label>
  );
}

export function ColorSwatchPicker({ value, onChange }) {
  return (
    <div>
      <p style={{ margin: "0 0 6px", fontSize: 13, color: "var(--text-secondary)" }}>Color</p>
      <div style={{ display: "flex", gap: 8 }}>
        {COLOR_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => onChange(p.id)}
            title={p.label}
            aria-label={p.label}
            style={{
              width: 28,
              height: 28,
              borderRadius: "50%",
              border: value === p.id ? "2px solid var(--border-accent)" : "0.5px solid var(--border-strong)",
              background: `linear-gradient(135deg, ${p.stops})`,
              cursor: "pointer",
              padding: 0,
            }}
          />
        ))}
      </div>
    </div>
  );
}
