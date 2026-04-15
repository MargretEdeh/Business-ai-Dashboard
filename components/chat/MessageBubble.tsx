import type { ChatMessage } from "@/hooks/useChat";

export default function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === "user";

  return (
    <div style={{
      display: "flex",
      justifyContent: isUser ? "flex-end" : "flex-start",
      marginBottom: "16px",
      animation: "fadeInUp 0.25s ease forwards",
    }}>
      {!isUser && (
        <div style={{
          width: "30px", height: "30px", borderRadius: "50%",
          background: "linear-gradient(135deg, rgba(111,143,136,0.28), rgba(184,141,114,0.25))",
          border: "1px solid rgba(111,143,136,0.3)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "12px", flexShrink: 0, marginRight: "10px", marginTop: "2px",
          fontFamily: "var(--font-heading)", color: "var(--accent)",
        }}>E</div>
      )}

      <div style={{
        maxWidth: "70%",
        padding: "12px 16px",
        borderRadius: isUser ? "14px 14px 4px 14px" : "4px 14px 14px 14px",
        background: isUser
          ? "linear-gradient(135deg, rgba(111,143,136,0.18), rgba(184,141,114,0.14))"
          : "var(--bg-elevated)",
        border: isUser
          ? "1px solid rgba(111,143,136,0.25)"
          : "1px solid var(--border)",
        boxShadow: isUser ? "var(--glow-cyan)" : "none",
      }}>
        <p style={{
          fontFamily: "var(--font-display)",
          fontSize: "14px",
          lineHeight: "1.65",
          color: "var(--text-primary)",
          whiteSpace: "pre-wrap",
          wordBreak: "break-word",
        }}>
          {message.content}
        </p>
        <div style={{
          fontFamily: "var(--font-mono)",
          fontSize: "10px",
          color: "var(--text-muted)",
          marginTop: "6px",
          textAlign: isUser ? "right" : "left",
        }}>
          {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </div>
      </div>
    </div>
  );
}
