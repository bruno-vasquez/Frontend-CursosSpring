export default function Nav({ tab, setTab }) {
  const btn = (key, label) => (
    <button
      onClick={() => setTab(key)}
      style={{
        padding: "10px 14px",
        borderRadius: 8,
        border: "1px solid #ddd",
        background: tab === key ? "#34495e" : "white",
        color: tab === key ? "white" : "#333",
        cursor: "pointer",
      }}
    >
      {label}
    </button>
  );

  return (
    <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
      {btn("clientes", "Clientes")}
      {btn("tecnicos", "Técnicos")}
      {btn("tickets", "Tickets")}
    </div>
  );
}
