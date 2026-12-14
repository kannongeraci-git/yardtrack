import React, { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

function PlaceholderLogo() {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden="true">
      <circle cx="28" cy="28" r="26" fill="none" stroke="var(--border-strong)" strokeWidth="2.5" strokeDasharray="4 5" />
      <text
        x="28"
        y="34"
        textAnchor="middle"
        fontFamily="var(--font-display)"
        fontSize="18"
        fontWeight="700"
        fill="var(--text-muted)"
      >
        LOGO
      </text>
    </svg>
  );
}

export default function InvoiceDetailPage({ invoices, containers, customers, companies, onUpdateInvoice, onDeleteInvoice }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const invoice = invoices.find((inv) => inv.id === id);

  const [draft, setDraft] = useState(invoice);
  const [savedFlash, setSavedFlash] = useState(false);

  useEffect(() => {
    setDraft(invoice);
  }, [id]);

  if (!invoice || !draft) {
    return (
      <div>
        <Link to="/invoices" style={{ color: "var(--text-secondary)", fontSize: 13 }}>
          <i className="ti ti-arrow-left" aria-hidden="true" /> Invoices
        </Link>
        <p style={{ color: "var(--text-muted)", marginTop: 24 }}>Invoice not found.</p>
      </div>
    );
  }

  const selectedCustomer = customers.find((c) => c.id === draft.customerId);
  const isDirty = JSON.stringify(draft) !== JSON.stringify(invoice);

  function patch(updates) {
    setDraft((d) => ({ ...d, ...updates }));
  }

  function updateLineItem(lineId, updates) {
    patch({
      lineItems: draft.lineItems.map((li) => (li.id === lineId ? { ...li, ...updates } : li)),
    });
  }

  function addLineItem() {
    patch({
      lineItems: [
        ...draft.lineItems,
        { id: `li${Date.now()}`, partNumber: "", description: "", unitPrice: 0, quantity: 1 },
      ],
    });
  }

  function removeLineItem(lineId) {
    patch({ lineItems: draft.lineItems.filter((li) => li.id !== lineId) });
  }

  function handleSave() {
    onUpdateInvoice(invoice.id, draft);
    setSavedFlash(true);
    setTimeout(() => setSavedFlash(false), 1600);
  }

  function handleDelete() {
    if (window.confirm(`Delete invoice ${invoice.invoiceNumber}?`)) {
      onDeleteInvoice(invoice.id);
      navigate("/invoices");
    }
  }

  const subtotal = draft.lineItems.reduce((sum, li) => sum + (Number(li.unitPrice) || 0) * (Number(li.quantity) || 0), 0);
  const taxAmount = subtotal * ((Number(draft.taxRatePercent) || 0) / 100);
  const total = subtotal + taxAmount;

  const fieldInputStyle = {
    border: "0.5px solid var(--border-strong)",
    background: "var(--surface-1)",
    color: "var(--text-primary)",
    borderRadius: "var(--radius)",
    padding: "6px 8px",
    fontSize: 13,
    width: "100%",
    fontFamily: "inherit",
  };

  return (
    <div>
      <div className="no-print" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <Link
          to="/invoices"
          style={{ color: "var(--text-secondary)", fontSize: 13, textDecoration: "none", display: "flex", alignItems: "center", gap: 4 }}
        >
          <i className="ti ti-arrow-left" aria-hidden="true" /> Invoices
        </Link>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {savedFlash && (
            <span style={{ fontSize: 12, color: "var(--text-success)" }}>Saved</span>
          )}
          {isDirty && !savedFlash && (
            <span style={{ fontSize: 12, color: "var(--text-muted)" }}>Unsaved changes</span>
          )}
          <button
            onClick={handleSave}
            disabled={!isDirty}
            style={{
              border: "0.5px solid var(--border-strong)",
              background: isDirty ? "var(--surface-2)" : "var(--surface-1)",
              color: isDirty ? "var(--text-primary)" : "var(--text-muted)",
              borderRadius: "var(--radius)",
              padding: "8px 14px",
              fontSize: 13,
              fontWeight: 500,
              cursor: isDirty ? "pointer" : "default",
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <i className="ti ti-device-floppy" style={{ fontSize: 16 }} aria-hidden="true" />
            Save
          </button>
          <button
            onClick={() => window.print()}
            style={{
              border: "0.5px solid var(--border-accent)",
              background: "var(--bg-accent)",
              color: "var(--text-accent)",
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
            <i className="ti ti-download" style={{ fontSize: 16 }} aria-hidden="true" />
            Download as PDF
          </button>
          <button
            onClick={handleDelete}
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
            Delete invoice
          </button>
        </div>
      </div>

      <p className="no-print" style={{ color: "var(--text-muted)", fontSize: 12, marginTop: 0, marginBottom: 12 }}>
        Edit any field below, then click &ldquo;Save&rdquo; to keep your changes. &ldquo;Download as PDF&rdquo; opens your browser&rsquo;s print dialog &mdash; choose &ldquo;Save as PDF&rdquo; as the destination.
      </p>

      <div
        id="invoice-print"
        style={{
          background: "var(--surface-2)",
          border: "0.5px solid var(--border)",
          borderRadius: 12,
          padding: "2rem",
          maxWidth: 760,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
          <div>
            <select
              value={draft.companyId}
              onChange={(e) => patch({ companyId: e.target.value })}
              style={{
                border: "none",
                background: "transparent",
                color: "var(--text-primary)",
                fontFamily: "var(--font-display)",
                fontSize: 24,
                fontWeight: 700,
                padding: 0,
                marginBottom: 4,
                width: "100%",
                appearance: "none",
                WebkitAppearance: "none",
              }}
            >
              {companies.length === 0 && <option value="">No companies yet</option>}
              {companies.map((co) => (
                <option key={co.id} value={co.id}>
                  {co.name}
                </option>
              ))}
            </select>
            <p style={{ margin: 0, fontSize: 14, color: "var(--text-secondary)" }}>Invoice</p>
            <p style={{ margin: 0, fontSize: 13, color: "var(--text-muted)" }}>Invoice #: {draft.invoiceNumber}</p>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ fontSize: 13, color: "var(--text-muted)" }}>Date:</span>
              <input
                type="date"
                value={draft.date}
                onChange={(e) => patch({ date: e.target.value })}
                style={{ border: "none", background: "transparent", color: "var(--text-muted)", fontSize: 13, padding: 0 }}
              />
            </div>
          </div>
          <PlaceholderLogo />
        </div>

        <div style={{ borderTop: "2px solid var(--text-primary)", marginBottom: 16 }} />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 12,
            marginBottom: 20,
            fontSize: 12,
          }}
        >
          <div>
            <p style={{ margin: "0 0 4px", color: "var(--text-muted)", fontWeight: 500, letterSpacing: "0.03em" }}>BILL TO</p>
            <select
              value={draft.customerId}
              onChange={(e) => patch({ customerId: e.target.value })}
              style={fieldInputStyle}
            >
              <option value="">Select a customer&hellip;</option>
              {customers.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                  {c.company ? ` (${c.company})` : ""}
                </option>
              ))}
            </select>
            {selectedCustomer && (
              <p style={{ margin: "6px 0 0", fontSize: 11, color: "var(--text-muted)", lineHeight: 1.5 }}>
                {selectedCustomer.company && <>{selectedCustomer.company}<br /></>}
                {selectedCustomer.address}
                {selectedCustomer.address && <br />}
                {selectedCustomer.email}
              </p>
            )}
          </div>
          <div>
            <p style={{ margin: "0 0 4px", color: "var(--text-muted)", fontWeight: 500, letterSpacing: "0.03em" }}>PO NUMBER</p>
            <input
              value={draft.poNumber}
              onChange={(e) => patch({ poNumber: e.target.value })}
              style={fieldInputStyle}
            />
          </div>
          <div>
            <p style={{ margin: "0 0 4px", color: "var(--text-muted)", fontWeight: 500, letterSpacing: "0.03em" }}>PAYMENT TERMS</p>
            <input
              value={draft.paymentTerms}
              onChange={(e) => patch({ paymentTerms: e.target.value })}
              style={fieldInputStyle}
            />
          </div>
        </div>

        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, marginBottom: 12 }}>
          <thead>
            <tr style={{ background: "var(--text-primary)" }}>
              <th style={{ color: "var(--surface-2)", textAlign: "left", padding: "6px 8px", width: 28 }}>#</th>
              <th style={{ color: "var(--surface-2)", textAlign: "left", padding: "6px 8px" }}>Part number</th>
              <th style={{ color: "var(--surface-2)", textAlign: "left", padding: "6px 8px" }}>Description</th>
              <th style={{ color: "var(--surface-2)", textAlign: "right", padding: "6px 8px", width: 90 }}>Unit price</th>
              <th style={{ color: "var(--surface-2)", textAlign: "right", padding: "6px 8px", width: 70 }}>Quantity</th>
              <th style={{ color: "var(--surface-2)", textAlign: "right", padding: "6px 8px", width: 90 }}>Total</th>
              <th className="no-print" style={{ width: 32 }} />
            </tr>
          </thead>
          <tbody>
            {draft.lineItems.map((li, i) => (
              <tr key={li.id} style={{ borderBottom: "0.5px solid var(--border)" }}>
                <td style={{ padding: "6px 8px", color: "var(--text-muted)" }}>{i + 1}</td>
                <td style={{ padding: "6px 8px" }}>
                  <input
                    value={li.partNumber}
                    onChange={(e) => updateLineItem(li.id, { partNumber: e.target.value })}
                    style={fieldInputStyle}
                  />
                </td>
                <td style={{ padding: "6px 8px" }}>
                  <input
                    value={li.description}
                    onChange={(e) => updateLineItem(li.id, { description: e.target.value })}
                    style={fieldInputStyle}
                  />
                </td>
                <td style={{ padding: "6px 8px" }}>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={li.unitPrice}
                    onChange={(e) => updateLineItem(li.id, { unitPrice: e.target.value === "" ? "" : Number(e.target.value) })}
                    style={{ ...fieldInputStyle, textAlign: "right" }}
                  />
                </td>
                <td style={{ padding: "6px 8px" }}>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={li.quantity}
                    onChange={(e) => updateLineItem(li.id, { quantity: e.target.value === "" ? "" : Number(e.target.value) })}
                    style={{ ...fieldInputStyle, textAlign: "right" }}
                  />
                </td>
                <td style={{ padding: "6px 8px", textAlign: "right", fontFamily: "var(--font-mono)" }}>
                  ${((Number(li.unitPrice) || 0) * (Number(li.quantity) || 0)).toFixed(2)}
                </td>
                <td className="no-print" style={{ padding: "6px 8px", textAlign: "center" }}>
                  <button
                    onClick={() => removeLineItem(li.id)}
                    aria-label="Remove line item"
                    style={{
                      border: "none",
                      background: "none",
                      color: "var(--text-danger)",
                      cursor: "pointer",
                      display: "flex",
                    }}
                  >
                    <i className="ti ti-trash" style={{ fontSize: 15 }} aria-hidden="true" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <button
          onClick={addLineItem}
          className="no-print"
          style={{
            border: "0.5px solid var(--border-strong)",
            background: "var(--surface-1)",
            color: "var(--text-primary)",
            borderRadius: "var(--radius)",
            padding: "6px 12px",
            fontSize: 12,
            fontWeight: 500,
            cursor: "pointer",
            marginBottom: 16,
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          <i className="ti ti-plus" style={{ fontSize: 14 }} aria-hidden="true" />
          Add line item
        </button>

        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 20 }}>
          <table style={{ fontSize: 13, minWidth: 220 }}>
            <tbody>
              <tr>
                <td style={{ padding: "4px 8px", color: "var(--text-secondary)" }}>Subtotal</td>
                <td style={{ padding: "4px 8px", textAlign: "right", fontFamily: "var(--font-mono)" }}>${subtotal.toFixed(2)}</td>
              </tr>
              <tr>
                <td style={{ padding: "4px 8px", color: "var(--text-secondary)" }}>
                  Tax (
                  <input
                    type="number"
                    min="0"
                    step="0.1"
                    value={draft.taxRatePercent}
                    onChange={(e) => patch({ taxRatePercent: e.target.value === "" ? 0 : Number(e.target.value) })}
                    style={{
                      border: "none",
                      borderBottom: "0.5px solid var(--border-strong)",
                      background: "transparent",
                      color: "var(--text-primary)",
                      width: 40,
                      fontSize: 13,
                      padding: 0,
                    }}
                  />
                  %)
                </td>
                <td style={{ padding: "4px 8px", textAlign: "right", fontFamily: "var(--font-mono)" }}>${taxAmount.toFixed(2)}</td>
              </tr>
              <tr style={{ borderTop: "1px solid var(--border-strong)" }}>
                <td style={{ padding: "6px 8px", fontWeight: 700 }}>Total</td>
                <td style={{ padding: "6px 8px", textAlign: "right", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15 }}>
                  ${total.toFixed(2)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div style={{ borderTop: "0.5px solid var(--border)", paddingTop: 12, marginBottom: 24 }}>
          <p style={{ margin: "0 0 4px", fontSize: 11, fontWeight: 700, color: "var(--text-muted)" }}>TERMS &amp; CONDITIONS</p>
          <textarea
            value={draft.terms}
            onChange={(e) => patch({ terms: e.target.value })}
            rows={2}
            style={{ ...fieldInputStyle, fontSize: 11, color: "var(--text-muted)", resize: "vertical" }}
          />
        </div>

        <div style={{ display: "flex", gap: 48, fontSize: 12, color: "var(--text-secondary)" }}>
          <span>Authorized by: ________________________</span>
          <span>Date: ________________________</span>
        </div>
      </div>
    </div>
  );
}
