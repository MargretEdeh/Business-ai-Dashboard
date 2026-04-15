"use client";
import { useState } from "react";
import { useChat } from "@/hooks/useChat";
import AgentConfigPanel from "@/components/agent/AgentConfigPanel";

export default function AgentPage() {
  const { config, setConfig } = useChat();
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div style={{ padding: "32px", maxWidth: "700px" }}>
      <div style={{ marginBottom: "32px" }}>
        <div style={{
          fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--accent-2)",
          letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "6px",
        }}>• Agent Config</div>
        <h1 style={{ fontSize: "28px", fontWeight: 700, letterSpacing: "-0.02em", fontFamily: "var(--font-heading)" }}>
          Configure Agent
        </h1>
        <p style={{ color: "var(--text-secondary)", fontSize: "14px", marginTop: "6px" }}>
          Define your agent's persona, model, tools, and knowledge
        </p>
      </div>

      <div style={{
        background: "var(--bg-elevated)", border: "1px solid var(--border)",
        borderRadius: "var(--radius-lg)", padding: "24px",
        boxShadow: "var(--shadow-card)",
      }}>
        {/* Inline version of config panel without border */}
        <AgentConfigPanel config={config} onChange={setConfig} />

        <div style={{ marginTop: "20px", paddingTop: "20px", borderTop: "1px solid var(--border)" }}>
          <button onClick={handleSave} style={{
            padding: "11px 28px", borderRadius: "var(--radius)",
            background: saved
              ? "rgba(127,154,114,0.2)"
              : "linear-gradient(135deg, rgba(111,143,136,0.22), rgba(184,141,114,0.18))",
            border: saved ? "1px solid rgba(127,154,114,0.35)" : "1px solid rgba(111,143,136,0.3)",
            color: saved ? "var(--accent-2)" : "var(--accent-2)",
            fontFamily: "var(--font-mono)", fontSize: "12px", cursor: "pointer",
            transition: "all 0.2s",
          }}>
            {saved ? "✓ Saved" : "Save Config"}
          </button>
        </div>
      </div>

      {/* Preview */}
      <div style={{
        marginTop: "24px", padding: "20px",
        background: "var(--bg-elevated)", border: "1px solid var(--border)",
        borderRadius: "var(--radius-lg)",
        boxShadow: "var(--shadow-card)",
      }}>
        <div style={{
          fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--text-muted)",
          textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "14px",
        }}>Current Config Preview</div>
        <pre style={{
          fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--text-secondary)",
          background: "var(--bg-elevated)", border: "1px solid var(--border)",
          borderRadius: "var(--radius)", padding: "14px", overflowX: "auto",
          whiteSpace: "pre-wrap", lineHeight: "1.7", margin: 0,
        }}>{JSON.stringify(config, null, 2)}</pre>
      </div>
    </div>
  );
}
