import React, { useState } from "react";
import { TextField } from "../components/FormFields.jsx";

function TypeList({ types, onAddType, onDeleteType }) {
  const [value, setValue] = useState("");

  function submit(e) {
    e.preventDefault();
    if (!value.trim()) return;
    onAddType(value.trim());
    setValue("");
  }

  return (
    <div style={{ background: "var(--surface-2)", border: "0.5px solid var(--border)", borderRadius: 12, padding: "1.25rem" }}>
      <h2 style={{ marginTop: 0, marginBottom: 4 }}>Type</h2>
      <p style={{ color: "var(--text-secondary)", fontSize: 13, marginTop: 0, marginBottom: 16 }}>
        Reference list of asset types.
      </p>

      {types.length === 0 ? (
        <p style={{ color: "var(--text-muted)", fontSize: 13 }}>No types yet.</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 16 }}>
          {types.map((t) => (
            <div
              key={t}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "8px 12px",
                background: "var(--surface-1)",
                borderRadius: "var(--radius)",
              }}
            >
              <span style={{ fontSize: 14 }}>{t}</span>
              <button
                onClick={() => onDeleteType(t)}
                aria-label={`Delete ${t}`}
                style={{
                  border: "0.5px solid var(--border-strong)",
                  background: "var(--surface-2)",
                  color: "var(--text-danger)",
                  cursor: "pointer",
                  borderRadius: "var(--radius)",
                  padding: "4px 10px",
                  fontSize: 12,
                  fontWeight: 500,
                }}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}

      <form onSubmit={submit} style={{ display: "flex", gap: 8 }}>
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Add a type"
          style={{
            flex: 1,
            height: 36,
            padding: "0 10px",
            borderRadius: "var(--radius)",
            border: "0.5px solid var(--border-strong)",
            background: "var(--surface-1)",
            color: "var(--text-primary)",
            fontSize: 14,
          }}
        />
        <button
          type="submit"
          style={{
            border: "0.5px solid var(--border-accent)",
            background: "var(--bg-accent)",
            color: "var(--text-accent)",
            borderRadius: "var(--radius)",
            padding: "0 14px",
            fontSize: 13,
            fontWeight: 500,
            cursor: "pointer",
          }}
        >
          Add
        </button>
      </form>
    </div>
  );
}

const emptyCustomer = { name: "", company: "", email: "", phone: "", address: "" };

function CustomerRow({ customer, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(customer);

  function startEdit() {
    setForm(customer);
    setEditing(true);
  }

  function save(e) {
    e.preventDefault();
    onUpdate(customer.id, form);
    setEditing(false);
  }

  if (editing) {
    return (
      <form
        onSubmit={save}
        style={{
          padding: "12px 14px",
          borderBottom: "0.5px solid var(--border)",
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}
      >
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <TextField label="Name" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} required />
          <TextField label="Company" value={form.company} onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))} />
          <TextField label="Email" type="email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
          <TextField label="Phone" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
          <TextField label="Address" value={form.address} onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))} />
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
        justifyContent: "space-between",
        alignItems: "center",
        padding: "12px 14px",
        borderBottom: "0.5px solid var(--border)",
        gap: 12,
      }}
    >
      <div style={{ minWidth: 0 }}>
        <p style={{ margin: 0, fontSize: 14, fontWeight: 500 }}>{customer.name}</p>
        <p style={{ margin: 0, fontSize: 12, color: "var(--text-secondary)" }}>
          {customer.company}
          {customer.company && (customer.email || customer.phone) ? " · " : ""}
          {customer.email}
          {customer.email && customer.phone ? " · " : ""}
          {customer.phone}
        </p>
        {customer.address && (
          <p style={{ margin: 0, fontSize: 12, color: "var(--text-muted)" }}>{customer.address}</p>
        )}
      </div>
      <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
        <button
          onClick={startEdit}
          aria-label={`Edit ${customer.name}`}
          style={{
            border: "0.5px solid var(--border-strong)",
            background: "var(--surface-2)",
            color: "var(--text-primary)",
            cursor: "pointer",
            borderRadius: "var(--radius)",
            padding: "4px 10px",
            fontSize: 12,
            fontWeight: 500,
          }}
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(customer.id)}
          aria-label={`Delete ${customer.name}`}
          style={{
            border: "0.5px solid var(--border-strong)",
            background: "var(--surface-2)",
            color: "var(--text-danger)",
            cursor: "pointer",
            borderRadius: "var(--radius)",
            padding: "4px 10px",
            fontSize: 12,
            fontWeight: 500,
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

function CustomerList({ customers, onAddCustomer, onUpdateCustomer, onDeleteCustomer }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyCustomer);

  function submit(e) {
    e.preventDefault();
    if (!form.name.trim()) return;
    onAddCustomer(form);
    setForm(emptyCustomer);
    setShowForm(false);
  }

  return (
    <div style={{ background: "var(--surface-2)", border: "0.5px solid var(--border)", borderRadius: 12, padding: "1.25rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <h2 style={{ marginTop: 0, marginBottom: 4 }}>Customers</h2>
          <p style={{ color: "var(--text-secondary)", fontSize: 13, marginTop: 0, marginBottom: 16 }}>
            Contacts for billing and invoicing.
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
          New customer
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={submit}
          style={{
            background: "var(--surface-1)",
            borderRadius: "var(--radius)",
            padding: "1rem",
            marginBottom: 16,
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <TextField label="Name" placeholder="Jordan Lee" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} required />
            <TextField label="Company" placeholder="Lee Freight" value={form.company} onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))} />
            <TextField label="Email" type="email" placeholder="jordan@leefreight.com" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
            <TextField label="Phone" placeholder="(555) 010-2020" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
            <TextField label="Address" placeholder="100 Port Way, Miami, FL" value={form.address} onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))} />
          </div>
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
              Create customer
            </button>
          </div>
        </form>
      )}

      {customers.length === 0 ? (
        <p style={{ color: "var(--text-muted)", fontSize: 13 }}>No customers yet.</p>
      ) : (
        <div>
          {customers.map((c) => (
            <CustomerRow key={c.id} customer={c} onUpdate={onUpdateCustomer} onDelete={onDeleteCustomer} />
          ))}
        </div>
      )}
    </div>
  );
}

const emptyCompany = { name: "", address: "", phone: "", email: "" };

function CompanyRow({ company, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(company);

  function startEdit() {
    setForm(company);
    setEditing(true);
  }

  function save(e) {
    e.preventDefault();
    onUpdate(company.id, form);
    setEditing(false);
  }

  if (editing) {
    return (
      <form
        onSubmit={save}
        style={{
          padding: "12px 14px",
          borderBottom: "0.5px solid var(--border)",
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}
      >
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <TextField label="Company name" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} required />
          <TextField label="Address" value={form.address} onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))} />
          <TextField label="Phone" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
          <TextField label="Email" type="email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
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
        justifyContent: "space-between",
        alignItems: "center",
        padding: "12px 14px",
        borderBottom: "0.5px solid var(--border)",
        gap: 12,
      }}
    >
      <div style={{ minWidth: 0 }}>
        <p style={{ margin: 0, fontSize: 14, fontWeight: 500 }}>{company.name}</p>
        {company.address && (
          <p style={{ margin: 0, fontSize: 12, color: "var(--text-secondary)" }}>{company.address}</p>
        )}
        {(company.phone || company.email) && (
          <p style={{ margin: 0, fontSize: 12, color: "var(--text-muted)" }}>
            {company.phone}
            {company.phone && company.email ? " · " : ""}
            {company.email}
          </p>
        )}
      </div>
      <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
        <button
          onClick={startEdit}
          aria-label={`Edit ${company.name}`}
          style={{
            border: "0.5px solid var(--border-strong)",
            background: "var(--surface-2)",
            color: "var(--text-primary)",
            cursor: "pointer",
            borderRadius: "var(--radius)",
            padding: "4px 10px",
            fontSize: 12,
            fontWeight: 500,
          }}
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(company.id)}
          aria-label={`Delete ${company.name}`}
          style={{
            border: "0.5px solid var(--border-strong)",
            background: "var(--surface-2)",
            color: "var(--text-danger)",
            cursor: "pointer",
            borderRadius: "var(--radius)",
            padding: "4px 10px",
            fontSize: 12,
            fontWeight: 500,
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

function CompanyList({ companies, onAddCompany, onUpdateCompany, onDeleteCompany }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyCompany);

  function submit(e) {
    e.preventDefault();
    if (!form.name.trim()) return;
    onAddCompany(form);
    setForm(emptyCompany);
    setShowForm(false);
  }

  return (
    <div style={{ background: "var(--surface-2)", border: "0.5px solid var(--border)", borderRadius: 12, padding: "1.25rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <h2 style={{ marginTop: 0, marginBottom: 4 }}>Company</h2>
          <p style={{ color: "var(--text-secondary)", fontSize: 13, marginTop: 0, marginBottom: 16 }}>
            Companies you work with, separate from individual customer contacts.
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
          New company
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={submit}
          style={{
            background: "var(--surface-1)",
            borderRadius: "var(--radius)",
            padding: "1rem",
            marginBottom: 16,
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <TextField label="Company name" placeholder="Lee Freight" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} required />
            <TextField label="Address" placeholder="100 Port Way, Miami, FL" value={form.address} onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))} />
            <TextField label="Phone" placeholder="(555) 010-2020" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
            <TextField label="Email" type="email" placeholder="info@leefreight.com" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
          </div>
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
              Create company
            </button>
          </div>
        </form>
      )}

      {companies.length === 0 ? (
        <p style={{ color: "var(--text-muted)", fontSize: 13 }}>No companies yet.</p>
      ) : (
        <div>
          {companies.map((c) => (
            <CompanyRow key={c.id} company={c} onUpdate={onUpdateCompany} onDelete={onDeleteCompany} />
          ))}
        </div>
      )}
    </div>
  );
}

const emptyTerms = { label: "", text: "" };

function TermsRow({ entry, onUpdate, onDelete, onSetDefault }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(entry);

  function startEdit() {
    setForm(entry);
    setEditing(true);
  }

  function save(e) {
    e.preventDefault();
    onUpdate(entry.id, form);
    setEditing(false);
  }

  if (editing) {
    return (
      <form
        onSubmit={save}
        style={{
          padding: "12px 14px",
          borderBottom: "0.5px solid var(--border)",
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}
      >
        <TextField label="Label" value={form.label} onChange={(e) => setForm((f) => ({ ...f, label: e.target.value }))} required />
        <label style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 13, color: "var(--text-secondary)" }}>
          Text
          <textarea
            value={form.text}
            onChange={(e) => setForm((f) => ({ ...f, text: e.target.value }))}
            rows={3}
            style={{
              padding: "8px 10px",
              borderRadius: "var(--radius)",
              border: "0.5px solid var(--border-strong)",
              background: "var(--surface-1)",
              color: "var(--text-primary)",
              fontSize: 13,
              fontFamily: "inherit",
              resize: "vertical",
            }}
          />
        </label>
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
        justifyContent: "space-between",
        alignItems: "flex-start",
        padding: "12px 14px",
        borderBottom: "0.5px solid var(--border)",
        gap: 12,
      }}
    >
      <div style={{ minWidth: 0 }}>
        <p style={{ margin: 0, fontSize: 14, fontWeight: 500, display: "flex", alignItems: "center", gap: 6 }}>
          {entry.label}
          {entry.isDefault && (
            <span
              style={{
                fontSize: 11,
                fontWeight: 500,
                color: "var(--text-accent)",
                background: "var(--bg-accent)",
                borderRadius: "var(--radius)",
                padding: "1px 8px",
              }}
            >
              Default
            </span>
          )}
        </p>
        <p style={{ margin: "2px 0 0", fontSize: 12, color: "var(--text-muted)", maxWidth: 480 }}>{entry.text}</p>
      </div>
      <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
        {!entry.isDefault && (
          <button
            onClick={() => onSetDefault(entry.id)}
            style={{
              border: "0.5px solid var(--border-strong)",
              background: "var(--surface-2)",
              color: "var(--text-primary)",
              cursor: "pointer",
              borderRadius: "var(--radius)",
              padding: "4px 10px",
              fontSize: 12,
              fontWeight: 500,
            }}
          >
            Set as default
          </button>
        )}
        <button
          onClick={startEdit}
          aria-label={`Edit ${entry.label}`}
          style={{
            border: "0.5px solid var(--border-strong)",
            background: "var(--surface-2)",
            color: "var(--text-primary)",
            cursor: "pointer",
            borderRadius: "var(--radius)",
            padding: "4px 10px",
            fontSize: 12,
            fontWeight: 500,
          }}
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(entry.id)}
          aria-label={`Delete ${entry.label}`}
          style={{
            border: "0.5px solid var(--border-strong)",
            background: "var(--surface-2)",
            color: "var(--text-danger)",
            cursor: "pointer",
            borderRadius: "var(--radius)",
            padding: "4px 10px",
            fontSize: 12,
            fontWeight: 500,
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

function TermsList({ termsList, onAddTerms, onUpdateTerms, onDeleteTerms, onSetDefaultTerms }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyTerms);

  function submit(e) {
    e.preventDefault();
    if (!form.label.trim() || !form.text.trim()) return;
    onAddTerms(form);
    setForm(emptyTerms);
    setShowForm(false);
  }

  return (
    <div style={{ background: "var(--surface-2)", border: "0.5px solid var(--border)", borderRadius: 12, padding: "1.25rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <h2 style={{ marginTop: 0, marginBottom: 4 }}>Terms and conditions</h2>
          <p style={{ color: "var(--text-secondary)", fontSize: 13, marginTop: 0, marginBottom: 16 }}>
            The default entry auto-fills new invoices generated from a container.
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
          New entry
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={submit}
          style={{
            background: "var(--surface-1)",
            borderRadius: "var(--radius)",
            padding: "1rem",
            marginBottom: 16,
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
          <TextField label="Label" placeholder="Standard rental terms" value={form.label} onChange={(e) => setForm((f) => ({ ...f, label: e.target.value }))} required />
          <label style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 13, color: "var(--text-secondary)" }}>
            Text
            <textarea
              value={form.text}
              onChange={(e) => setForm((f) => ({ ...f, text: e.target.value }))}
              rows={3}
              placeholder="Terms and conditions of sale can be found at..."
              style={{
                padding: "8px 10px",
                borderRadius: "var(--radius)",
                border: "0.5px solid var(--border-strong)",
                background: "var(--surface-2)",
                color: "var(--text-primary)",
                fontSize: 13,
                fontFamily: "inherit",
                resize: "vertical",
              }}
            />
          </label>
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
              Create entry
            </button>
          </div>
        </form>
      )}

      {termsList.length === 0 ? (
        <p style={{ color: "var(--text-muted)", fontSize: 13 }}>No terms and conditions yet.</p>
      ) : (
        <div>
          {termsList.map((t) => (
            <TermsRow
              key={t.id}
              entry={t}
              onUpdate={onUpdateTerms}
              onDelete={onDeleteTerms}
              onSetDefault={onSetDefaultTerms}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ListsPage({
  types,
  customers,
  companies,
  termsList,
  onAddType,
  onDeleteType,
  onAddCustomer,
  onUpdateCustomer,
  onDeleteCustomer,
  onAddCompany,
  onUpdateCompany,
  onDeleteCompany,
  onAddTerms,
  onUpdateTerms,
  onDeleteTerms,
  onSetDefaultTerms,
}) {
  return (
    <div>
      <h1 style={{ marginBottom: 4 }}>Lists</h1>
      <p style={{ color: "var(--text-secondary)", marginTop: 0, marginBottom: "1.5rem" }}>
        Reference lists used elsewhere in the app.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 16, alignItems: "start", marginBottom: 16 }}>
        <TypeList types={types} onAddType={onAddType} onDeleteType={onDeleteType} />
        <CustomerList
          customers={customers}
          onAddCustomer={onAddCustomer}
          onUpdateCustomer={onUpdateCustomer}
          onDeleteCustomer={onDeleteCustomer}
        />
      </div>

      <div style={{ marginBottom: 16 }}>
        <CompanyList
          companies={companies}
          onAddCompany={onAddCompany}
          onUpdateCompany={onUpdateCompany}
          onDeleteCompany={onDeleteCompany}
        />
      </div>

      <TermsList
        termsList={termsList}
        onAddTerms={onAddTerms}
        onUpdateTerms={onUpdateTerms}
        onDeleteTerms={onDeleteTerms}
        onSetDefaultTerms={onSetDefaultTerms}
      />
    </div>
  );
}
