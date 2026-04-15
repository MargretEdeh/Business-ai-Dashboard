export default function TypingIndicator() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
      <div style={{
        width: "30px", height: "30px", borderRadius: "50%",
        background: "linear-gradient(135deg, rgba(111,143,136,0.28), rgba(184,141,114,0.25))",
        border: "1px solid rgba(111,143,136,0.3)",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: "12px", fontFamily: "var(--font-heading)", color: "var(--accent)",
      }}>E</div>
      <div style={{
        padding: "12px 18px",
        background: "var(--bg-elevated)",
        border: "1px solid var(--border)",
        borderRadius: "4px 14px 14px 14px",
        display: "flex", gap: "5px", alignItems: "center",
      }}>
        {[0, 1, 2].map((i) => (
          <span key={i} style={{
            width: "6px", height: "6px", borderRadius: "50%",
            background: "var(--accent-2)",
            display: "inline-block",
            animation: `pulse-dot 1.2s ease-in-out ${i * 0.2}s infinite`,
          }} />
        ))}
      </div>
    </div>
  );
}
