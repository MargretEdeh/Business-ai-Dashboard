"use client";
import { useEffect, useState } from "react";
import { listTools } from "@/lib/api/tools";
import { listAllKbs } from "@/lib/api/kb";
import type { AgentConfig } from "@/types";

interface Props {
  config: AgentConfig;
  onChange: (config: AgentConfig) => void;
}

const MODELS = ["gemini-2.5-flash", "gemini-2.0-flash", "gemini-1.5-pro"];

export default function AgentConfigPanel({ config, onChange }: Props) {
  const [availableTools, setAvailableTools] = useState<string[]>([]);
  const [availableKbs, setAvailableKbs] = useState<{ id: string; name: string; kb_name: string }[]>([]);

  useEffect(() => {
    listTools().then((t) => setAvailableTools(Object.keys(t))).catch(() => {});
    listAllKbs().then((d) => setAvailableKbs(
      d.all_available_kb.map((kb) => ({ id: kb.kb_id, name: kb.kb_display_name, kb_name: kb.kb_name }))
    )).catch(() => {});
  }, []);

  const field = (label: string, children: React.ReactNode) => (
    <div style={{ marginBottom: "16px" }}>
      <label style={{
        fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.1em",
        color: "var(--text-muted)", textTransform: "uppercase", display: "block", marginBottom: "6px",
      }}>{label}</label>
      {children}
    </div>
  );

  const inputStyle: React.CSSProperties = {
    width: "100%", padding: "8px 12px",
    background: "var(--bg-elevated)", border: "1px solid var(--border-bright)",
    borderRadius: "var(--radius)", color: "var(--text-primary)",
    fontFamily: "var(--font-display)", fontSize: "13px", outline: "none",
    transition: "border-color 0.15s",
  };

  const toggleTool = (tool: string) => {
    const tools = config.tools.includes(tool)
      ? config.tools.filter((t) => t !== tool)
      : [...config.tools, tool];
    onChange({ ...config, tools });
  };

  const toggleKb = (kb_name: string) => {
    const kbs = config.knowledge_base.includes(kb_name)
      ? config.knowledge_base.filter((k) => k !== kb_name)
      : [...config.knowledge_base, kb_name];
    onChange({ ...config, knowledge_base: kbs });
  };

  return (
    <div style={{
      width: "260px", minWidth: "260px",
      background: "var(--bg-surface)",
      borderLeft: "1px solid var(--border)",
      padding: "20px 16px",
      overflowY: "auto",
    }}>
      <div style={{
        fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.15em",
        color: "var(--accent-2)", textTransform: "uppercase", marginBottom: "20px",
        display: "flex", alignItems: "center", gap: "8px",
      }}>
        <span>•</span> Agent Config
      </div>

      {field("Agent Name",
        <input style={inputStyle} value={config.name}
          onChange={(e) => onChange({ ...config, name: e.target.value })} />
      )}

      {field("Model",
        <select style={{ ...inputStyle, cursor: "pointer" }} value={config.model}
          onChange={(e) => onChange({ ...config, model: e.target.value })}>
          {MODELS.map((m) => <option key={m} value={m}>{m}</option>)}
        </select>
      )}

      {field("Description",
        <input style={inputStyle} value={config.description}
          onChange={(e) => onChange({ ...config, description: e.target.value })} />
      )}

      {field("System Prompt",
        <textarea style={{ ...inputStyle, minHeight: "90px", resize: "vertical", lineHeight: "1.5" }}
          value={config.system_prompt}
          onChange={(e) => onChange({ ...config, system_prompt: e.target.value })} />
      )}

      {availableTools.length > 0 && field("Tools",
        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          {availableTools.map((tool) => {
            const active = config.tools.includes(tool);
            return (
              <button key={tool} onClick={() => toggleTool(tool)} style={{
                padding: "7px 10px", borderRadius: "var(--radius)",
                background: active ? "rgba(127,154,114,0.18)" : "var(--bg-elevated)",
                border: active ? "1px solid rgba(127,154,114,0.35)" : "1px solid var(--border)",
                color: active ? "var(--accent-2)" : "var(--text-secondary)",
                fontFamily: "var(--font-mono)", fontSize: "11px", cursor: "pointer",
                textAlign: "left", display: "flex", justifyContent: "space-between", alignItems: "center",
                transition: "all 0.15s",
              }}>
                {tool}
                {active && <span style={{ fontSize: "10px" }}>✓</span>}
              </button>
            );
          })}
        </div>
      )}

      {availableKbs.length > 0 && field("Knowledge Bases",
        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          {availableKbs.map((kb) => {
            const active = config.knowledge_base.includes(kb.kb_name);
            return (
              <button key={kb.id} onClick={() => toggleKb(kb.kb_name)} style={{
                padding: "7px 10px", borderRadius: "var(--radius)",
                background: active ? "rgba(184,141,114,0.18)" : "var(--bg-elevated)",
                border: active ? "1px solid rgba(184,141,114,0.3)" : "1px solid var(--border)",
                color: active ? "var(--accent)" : "var(--text-secondary)",
                fontFamily: "var(--font-mono)", fontSize: "11px", cursor: "pointer",
                textAlign: "left", display: "flex", justifyContent: "space-between", alignItems: "center",
                transition: "all 0.15s",
              }}>
                <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: "170px" }}>
                  {kb.name}
                </span>
                {active && <span style={{ fontSize: "10px", flexShrink: 0 }}>✓</span>}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
