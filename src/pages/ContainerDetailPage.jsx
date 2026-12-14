import React, { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import AssetRow from "../components/AssetRow.jsx";
import { TextField, ColorSwatchPicker } from "../components/FormFields.jsx";

export default function ContainerDetailPage({
  containers,
  assets,
  customers,
  onToggle,
  onUpdateContainer,
  onDeleteContainer,
  onAssignAsset,
  onDeleteAsset,
  onResetContainerTimers,
  onCreateInvoice,
  tick,
}) {
  const { id } = useParams();
  const navigate = useNavigate();
  const container = containers.find((c) => c.id === id);
  const containerAssets = assets.filter((a) => a.containerId === id);
  const otherAssets = assets.filter((a) => a.containerId !== id);
  const assignedCustomer = container && customers.find((c) => c.id === container.customerId);

  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState(null);
  const [assignId, setAssignId] = useState("");

  if (!container) {
    return (
      <div>
        <Link to="/containers" style={{ color: "var(--text-secondary)", fontSize: 13 }}>
          <i className="ti ti-arrow-left" aria-hidden="true" /> Containers
        </Link>
        <p style={{ color: "var(--text-muted)", marginTop: 24 }}>Container not found.</p>
      </div>
    );
  }

  function startEdit() {
    setEditForm({
      code: container.code,
      yard: container.yard,
      colorId: container.colorId,
      customerId: container.customerId || "",
    });
    setEditing(true);
  }

  function saveEdit(e) {
    e.preventDefault();
    onUpdateContainer(container.id, editForm);
    setEditing(false);
  }

  function submitAssign(e) {
    e.preventDefault();
    if (!assignId) return;
    onAssignAsset(assignId, container.id);
    setAssignId("");
  }

  function handleDeleteContainer() {
    if (window.confirm(`Delete container ${container.code}? Its assets will be removed too.`)) {
      onDeleteContainer(container.id);
      navigate("/containers");
    }
  }

  function handleResetTimers() {
    if (window.confirm(`Are you sure you want to reset all asset timers in container ${container.code}?`)) {
      onResetContainerTimers(container.id);
    }
  }

  function handleCreateInvoice() {
    const invoiceId = onCreateInvoice(container.id);
    if (invoiceId) navigate(`/invoices/${invoiceId}`);
  }

  return (
    <div>
      <Link
        to="/containers"
        style={{
          color: "var(--text-secondary)",
          fontSize: 13,
          textDecoration: "none",
          marginBottom: 16,
          display: "flex",
          alignItems: "center",
          gap: 4,
          width: "fit-content",
        }}
      >
        <i className="ti ti-arrow-left" aria-hidden="true" /> Containers
      </Link>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <h1 style={{ marginBottom: 4, fontFamily: "var(--font-mono)" }}>{container.code}</h1>
          <p style={{ color: "var(--text-secondary)", marginTop: 0, marginBottom: "1.5rem" }}>
            {container.yard} · {containerAssets.length} assets
            {assignedCustomer ? ` · ${assignedCustomer.name}` : ""}
          </p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button
            onClick={editing ? () => setEditing(false) : startEdit}
            style={{
              border: "0.5px solid var(--border-strong)",
              background: "var(--surface-2)",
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
            <i className={`ti ${editing ? "ti-x" : "ti-edit"}`} style={{ fontSize: 16 }} aria-hidden="true" />
            {editing ? "Cancel" : "Edit container"}
          </button>
          <button
            onClick={handleCreateInvoice}
            disabled={containerAssets.length === 0}
            style={{
              border: "0.5px solid var(--border-accent)",
              background: "var(--bg-accent)",
              color: "var(--text-accent)",
              borderRadius: "var(--radius)",
              padding: "8px 14px",
              fontSize: 13,
              fontWeight: 500,
              cursor: containerAssets.length === 0 ? "not-allowed" : "pointer",
              opacity: containerAssets.length === 0 ? 0.5 : 1,
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <i className="ti ti-file-invoice" style={{ fontSize: 16 }} aria-hidden="true" />
            Invoice for container
          </button>
          <button
            onClick={handleResetTimers}
            disabled={containerAssets.length === 0}
            style={{
              border: "0.5px solid var(--border-strong)",
              background: "var(--surface-2)",
              color: "var(--text-primary)",
              borderRadius: "var(--radius)",
              padding: "8px 14px",
              fontSize: 13,
              fontWeight: 500,
              cursor: containerAssets.length === 0 ? "not-allowed" : "pointer",
              opacity: containerAssets.length === 0 ? 0.5 : 1,
            }}
          >
            Reset all timers
          </button>
          <button
            onClick={handleDeleteContainer}
            style={{
              border: "0.5px solid var(--border-strong)",
              background: "var(--surface-2)",
              color: "var(--text-danger)",
              borderRadius: "var(--radius)",
              padding: "8px 14px",
              fontSize: 13,
              fontWeight: 500,
              cursor: "pointer",
            }}
          >
            Delete container
          </button>
        </div>
      </div>

      {editing && (
        <form
          onSubmit={saveEdit}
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
              value={editForm.code}
              onChange={(e) => setEditForm((f) => ({ ...f, code: e.target.value }))}
              required
            />
            <TextField
              label="Yard / location"
              value={editForm.yard}
              onChange={(e) => setEditForm((f) => ({ ...f, yard: e.target.value }))}
            />
            <label style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 13, color: "var(--text-secondary)" }}>
              Customer
              <select
                value={editForm.customerId}
                onChange={(e) => setEditForm((f) => ({ ...f, customerId: e.target.value }))}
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
                <option value="">No customer</option>
                {customers.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                    {c.company ? ` (${c.company})` : ""}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <ColorSwatchPicker
            value={editForm.colorId}
            onChange={(colorId) => setEditForm((f) => ({ ...f, colorId }))}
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
              Save changes
            </button>
          </div>
        </form>
      )}

      <h3 style={{ marginBottom: 8 }}>Assets</h3>

      {containerAssets.length === 0 ? (
        <p style={{ color: "var(--text-muted)" }}>No assets assigned to this container yet.</p>
      ) : (
        <div
          style={{
            background: "var(--surface-2)",
            border: "0.5px solid var(--border)",
            borderRadius: 12,
            marginBottom: "1.5rem",
          }}
        >
          {containerAssets.map((a) => (
            <AssetRow
              key={a.id}
              asset={a}
              tick={tick}
              onToggle={onToggle}
              showContainer={false}
              onDelete={onDeleteAsset}
            />
          ))}
        </div>
      )}

      <h3 style={{ marginBottom: 8 }}>Assign assets</h3>
      <form onSubmit={submitAssign} style={{ display: "flex", alignItems: "flex-end", gap: 8 }}>
        <label style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 13, color: "var(--text-secondary)" }}>
          Move existing asset here
          <select
            value={assignId}
            onChange={(e) => setAssignId(e.target.value)}
            style={{
              height: 36,
              padding: "0 10px",
              borderRadius: "var(--radius)",
              border: "0.5px solid var(--border-strong)",
              background: "var(--surface-1)",
              color: "var(--text-primary)",
              fontSize: 14,
              minWidth: 200,
            }}
          >
            <option value="">Select an asset&hellip;</option>
            {otherAssets.map((a) => (
              <option key={a.id} value={a.id}>
                {a.tag} ({a.kind})
              </option>
            ))}
          </select>
        </label>
        <button
          type="submit"
          style={{
            border: "0.5px solid var(--border-strong)",
            background: "var(--surface-2)",
            color: "var(--text-primary)",
            borderRadius: "var(--radius)",
            padding: "8px 14px",
            fontSize: 13,
            fontWeight: 500,
            cursor: "pointer",
            height: 36,
          }}
        >
          Assign
        </button>
      </form>
    </div>
  );
}
