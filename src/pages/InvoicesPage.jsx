import React from "react";
import { Link } from "react-router-dom";

function invoiceTotal(invoice) {
  const subtotal = invoice.lineItems.reduce((sum, li) => sum + li.unitPrice * li.quantity, 0);
  const tax = subtotal * ((invoice.taxRatePercent || 0) / 100);
  return subtotal + tax;
}

export default function InvoicesPage({ invoices, containers, onDeleteInvoice }) {
  const codeById = Object.fromEntries(containers.map((c) => [c.id, c.code]));

  return (
    <div>
      <h1 style={{ marginBottom: 4 }}>Invoices</h1>
      <p style={{ color: "var(--text-secondary)", marginTop: 0, marginBottom: "1.5rem" }}>
        Generated from a container&rsquo;s assets. Open one to edit line items or download a PDF.
      </p>

      {invoices.length === 0 ? (
        <div
          style={{
            border: "0.5px dashed var(--border-strong)",
            borderRadius: 12,
            padding: "3rem",
            textAlign: "center",
            color: "var(--text-muted)",
          }}
        >
          <i className="ti ti-file-invoice" style={{ fontSize: 28 }} aria-hidden="true" />
          <p style={{ marginTop: 12 }}>
            No invoices yet. Open a container and click &ldquo;Invoice for container&rdquo; to generate one.
          </p>
        </div>
      ) : (
        <div style={{ background: "var(--surface-2)", border: "0.5px solid var(--border)", borderRadius: 12 }}>
          {[...invoices].reverse().map((inv) => (
            <div
              key={inv.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "12px 14px",
                borderBottom: "0.5px solid var(--border)",
                gap: 12,
              }}
            >
              <Link
                to={`/invoices/${inv.id}`}
                style={{ textDecoration: "none", color: "inherit", minWidth: 0 }}
              >
                <p style={{ margin: 0, fontFamily: "var(--font-mono)", fontSize: 14, fontWeight: 500 }}>
                  {inv.invoiceNumber}
                </p>
                <p style={{ margin: 0, fontSize: 12, color: "var(--text-muted)" }}>
                  {inv.date}
                  {codeById[inv.containerId] ? ` \u00b7 ${codeById[inv.containerId]}` : ""}
                  {" \u00b7 "}
                  {inv.lineItems.length} line item{inv.lineItems.length === 1 ? "" : "s"}
                </p>
              </Link>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16 }}>
                  ${invoiceTotal(inv).toFixed(2)}
                </span>
                <button
                  onClick={() => {
                    if (window.confirm(`Delete invoice ${inv.invoiceNumber}?`)) onDeleteInvoice(inv.id);
                  }}
                  aria-label={`Delete ${inv.invoiceNumber}`}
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
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
