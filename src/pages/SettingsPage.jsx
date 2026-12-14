import React from "react";
import { THEME_PRESETS } from "../themes.js";

const LANGUAGES = [
  { value: "en", label: "English" },
  { value: "es", label: "Espa\u00f1ol" },
  { value: "fr", label: "Fran\u00e7ais" },
  { value: "de", label: "Deutsch" },
  { value: "pt", label: "Portugu\u00eas" },
  { value: "zh", label: "\u4e2d\u6587" },
];

const LENGTH_UNITS = [
  { value: "ft", label: "Feet (ft)" },
  { value: "m", label: "Meters (m)" },
];

const SMALL_UNITS = [
  { value: "in", label: "Inches (in)" },
  { value: "mm", label: "Millimeters (mm)" },
];

const CURRENCIES = [
  { value: "USD", label: "USD ($)" },
  { value: "EUR", label: "EUR (\u20ac)" },
  { value: "GBP", label: "GBP (\u00a3)" },
  { value: "CAD", label: "CAD ($)" },
  { value: "MXN", label: "MXN ($)" },
  { value: "JPY", label: "JPY (\u00a5)" },
];

function SettingField({ label, description, children }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "14px 0",
        borderBottom: "0.5px solid var(--border)",
        gap: 16,
      }}
    >
      <div>
        <p style={{ margin: 0, fontSize: 14, fontWeight: 500 }}>{label}</p>
        {description && (
          <p style={{ margin: "2px 0 0", fontSize: 12, color: "var(--text-muted)" }}>{description}</p>
        )}
      </div>
      {children}
    </div>
  );
}

function SettingSelect({ value, onChange, options }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{
        height: 36,
        padding: "0 10px",
        borderRadius: "var(--radius)",
        border: "0.5px solid var(--border-strong)",
        background: "var(--surface-1)",
        color: "var(--text-primary)",
        fontSize: 14,
        minWidth: 180,
      }}
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}

export default function SettingsPage({ settings, onUpdateSettings }) {
  return (
    <div>
      <h1 style={{ marginBottom: 4 }}>Settings</h1>
      <p style={{ color: "var(--text-secondary)", marginTop: 0, marginBottom: "1.5rem" }}>
        Language, units, and currency preferences for this app.
      </p>

      <div
        style={{
          background: "var(--surface-2)",
          border: "0.5px solid var(--border)",
          borderRadius: 12,
          padding: "0 1.25rem",
          maxWidth: 560,
        }}
      >
        <SettingField label="Theme" description="Color palette for the interface.">
          <SettingSelect
            value={settings.theme}
            onChange={(v) => onUpdateSettings({ theme: v })}
            options={THEME_PRESETS.map((t) => ({ value: t.id, label: t.label }))}
          />
        </SettingField>

        <SettingField label="Language" description="Display language for the interface.">
          <SettingSelect
            value={settings.language}
            onChange={(v) => onUpdateSettings({ language: v })}
            options={LANGUAGES}
          />
        </SettingField>

        <SettingField label="Length" description="Used for large measurements like container dimensions.">
          <SettingSelect
            value={settings.lengthUnit}
            onChange={(v) => onUpdateSettings({ lengthUnit: v })}
            options={LENGTH_UNITS}
          />
        </SettingField>

        <SettingField label="Small measurements" description="Used for fine measurements like bevel width.">
          <SettingSelect
            value={settings.smallUnit}
            onChange={(v) => onUpdateSettings({ smallUnit: v })}
            options={SMALL_UNITS}
          />
        </SettingField>

        <SettingField label="Currency" description="Used on invoices and pricing.">
          <SettingSelect
            value={settings.currency}
            onChange={(v) => onUpdateSettings({ currency: v })}
            options={CURRENCIES}
          />
        </SettingField>
      </div>
    </div>
  );
}
