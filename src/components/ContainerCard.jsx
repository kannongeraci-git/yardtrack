import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { getColorPreset } from "../data.js";

export default function ContainerCard({ container, assetCount, inCount, outCount, onDelete }) {
  const plateRef = useRef(null);
  const [hover, setHover] = useState({ mx: 0.5, my: 0.35, gain: 55, angle: 135, active: false });
  const preset = getColorPreset(container.colorId);

  function handleMove(e) {
    const rect = plateRef.current.getBoundingClientRect();
    const mx = (e.clientX - rect.left) / rect.width;
    const my = (e.clientY - rect.top) / rect.height;
    const dx = mx - 0.5;
    const dy = my - 0.5;
    const dist = Math.sqrt(dx * dx + dy * dy); // 0 (center) .. ~0.707 (corner)
    const gain = Math.round(Math.max(0, 100 - (dist / 0.707) * 65));
    const angle = Math.round((Math.atan2(dy, dx) * 180) / Math.PI + 360) % 360;
    setHover({ mx, my, gain, angle, active: true });
  }

  function handleLeave() {
    setHover((h) => ({ ...h, active: false }));
  }

  return (
    <div style={{ position: "relative" }}>
      <Link
        to={`/containers/${container.id}`}
        style={{
          textAlign: "left",
          background: "var(--surface-2)",
          border: "0.5px solid var(--border)",
          borderRadius: 14,
          padding: "1rem",
          cursor: "pointer",
          display: "flex",
          flexDirection: "column",
          gap: 10,
          textDecoration: "none",
          color: "inherit",
          boxShadow: "var(--shadow-sm)",
          transition: "transform 220ms var(--ease-out), box-shadow 220ms var(--ease-out), border-color 220ms var(--ease-out)",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-3px)";
          e.currentTarget.style.boxShadow = "var(--shadow-lg)";
          e.currentTarget.style.borderColor = "var(--border-strong)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "var(--shadow-sm)";
          e.currentTarget.style.borderColor = "var(--border)";
        }}
      >
        <div
          ref={plateRef}
          onMouseMove={handleMove}
          onMouseLeave={handleLeave}
          style={{
            position: "relative",
            height: 140,
            borderRadius: 11,
            overflow: "hidden",
            background: `linear-gradient(135deg, ${preset.stops})`,
            boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.25)",
          }}
        >
          {/* specular highlight, follows the cursor and scales with gain */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              opacity: hover.active ? hover.gain / 100 : 0.3,
              transition: hover.active ? "opacity 60ms linear" : "opacity 300ms ease",
              mixBlendMode: "screen",
              background: `radial-gradient(circle at ${hover.mx * 100}% ${hover.my * 100}%, rgba(255,250,230,0.95) 0%, rgba(255,235,180,0.5) 18%, rgba(255,235,180,0) 45%)`,
            }}
          />
          <span
            style={{
              position: "absolute",
              left: 12,
              top: 10,
              right: 12,
              fontSize: 14,
              fontWeight: 600,
              color: preset.muted,
              textShadow: "0 1px 0 rgba(255,255,255,0.25)",
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <span>
              {container.yard} &middot; {assetCount} assets
            </span>
            <span style={{ fontWeight: 700, color: preset.success }}>
              {inCount} in &middot; {outCount} out
            </span>
          </span>
          <span
            style={{
              position: "absolute",
              right: 12,
              bottom: 10,
              fontFamily: "var(--font-display)",
              fontSize: 21,
              fontWeight: 700,
              letterSpacing: "-0.01em",
              color: preset.text,
              textShadow: "0 1px 0 rgba(255,255,255,0.3)",
            }}
          >
            {container.code}
          </span>
        </div>
      </Link>
      {onDelete && (
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            if (window.confirm(`Delete container ${container.code}? Its assets will be removed too.`)) {
              onDelete(container.id);
            }
          }}
          aria-label={`Delete ${container.code}`}
          style={{
            position: "absolute",
            top: 8,
            right: 8,
            border: "0.5px solid var(--border-strong)",
            background: "var(--surface-2)",
            color: "var(--text-danger)",
            borderRadius: "var(--radius)",
            padding: "4px 10px",
            fontSize: 12,
            fontWeight: 500,
            cursor: "pointer",
          }}
        >
          Delete
        </button>
      )}
    </div>
  );
}
