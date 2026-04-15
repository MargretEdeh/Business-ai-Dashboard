"use client";
import { useEffect, useState } from "react";
import { listTools } from "@/lib/api/tools";
import type { ToolsListResponse } from "@/types";

export default function ToolsPage() {
  const [tools, setTools] = useState<ToolsListResponse>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    listTools()
      .then(setTools)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const toolNames = Object.keys(tools);

  return (
    <div style={{ padding: "32px", maxWidth: "800px" }}>
      <div style={{ marginBottom: "32px" }}>
        <div style={{
          fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--accent-2)",
          letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "6px",
        }}>• Tools</div>
        <h1 style={{ fontSize: "28px", fontWeight: 700, letterSpacing: "-0.02em", fontFamily: "var(--font-heading)" }}>
          Available Tools
        </h1>
        <p style={{ color: "var(--text-secondary)", fontSize: "14px", marginTop: "6px" }}>
          Tools your agents can use during conversations
        </p>
      </div>

      {loading && (
        <div style={{ fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}>Loading tools...</div>
      )}
      {error && (
        <div style={{
          padding: "12px 16px", borderRadius: "var(--radius)",
          background: "rgba(255,60,60,0.08)", border: "1px solid rgba(255,60,60,0.2)",
          color: "#ff6b6b", fontFamily: "var(--font-mono)", fontSize: "12px",
        }}>⚠ {error}</div>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {toolNames.map((name) => {
          const tool = tools[name];
          const isOpen = expanded === name;
          return (
            <div key={name} style={{
              background: "var(--bg-elevated)", border: "1px solid var(--border)",
              borderRadius: "var(--radius-lg)", overflow: "hidden",
              transition: "border-color 0.15s",
              boxShadow: "var(--shadow-card)",
            }}>
              <button
                onClick={() => setExpanded(isOpen ? null : name)}
                style={{
                  width: "100%", padding: "18px 20px",
                  background: "transparent", border: "none", cursor: "pointer",
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  textAlign: "left",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div style={{
                    width: "36px", height: "36px", borderRadius: "8px",
                    background: "linear-gradient(135deg, rgba(127,154,114,0.2), rgba(111,143,136,0.16))",
                    border: "1px solid rgba(127,154,114,0.25)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontFamily: "var(--font-mono)", fontSize: "14px", color: "var(--accent-2)",
                  }}>⚙</div>
                  <div>
                    <div style={{
                      fontFamily: "var(--font-mono)", fontWeight: 500,
                      fontSize: "14px", color: "var(--accent-2)",
                    }}>{name}</div>
                    <div style={{
                      fontSize: "12px", color: "var(--text-secondary)", marginTop: "2px",
                      maxWidth: "500px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                    }}>{tool.description}</div>
                  </div>
                </div>
                <span style={{
                  color: "var(--text-muted)", fontFamily: "var(--font-mono)", fontSize: "12px",
                  transform: isOpen ? "rotate(180deg)" : "none", transition: "transform 0.2s",
                }}>▾</span>
              </button>

              {isOpen && (
                <div style={{
                  padding: "0 20px 20px",
                  borderTop: "1px solid var(--border)",
                  paddingTop: "16px",
                  animation: "fadeInUp 0.2s ease forwards",
                }}>
                  <div style={{ marginBottom: "14px" }}>
                    <div style={{
                      fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--text-muted)",
                      textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "8px",
                    }}>Arguments</div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                      {Object.entries(tool.arguments).map(([arg, type]) => (
                        <div key={arg} style={{
                          padding: "5px 10px", borderRadius: "6px",
                          background: "var(--bg-elevated)", border: "1px solid var(--border)",
                          fontFamily: "var(--font-mono)", fontSize: "11px",
                          display: "flex", gap: "6px",
                        }}>
                          <span style={{ color: "var(--accent-2)" }}>{arg}</span>
                          <span style={{ color: "var(--text-muted)" }}>{String(type).replace("<class '", "").replace("'>", "")}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div style={{
                      fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--text-muted)",
                      textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "8px",
                    }}>Docstring</div>
                    <pre style={{
                      fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--text-secondary)",
                      background: "var(--bg-base)", border: "1px solid var(--border)",
                      borderRadius: "var(--radius)", padding: "12px 14px",
                      whiteSpace: "pre-wrap", lineHeight: "1.7", margin: 0,
                    }}>{tool.docstring.trim()}</pre>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!loading && toolNames.length === 0 && !error && (
        <div style={{
          textAlign: "center", padding: "60px",
          color: "var(--text-muted)", fontFamily: "var(--font-mono)", fontSize: "13px",
        }}>No tools available</div>
      )}
    </div>
  );
}
