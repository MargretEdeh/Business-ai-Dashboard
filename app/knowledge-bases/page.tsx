"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useKnowledgeBase } from "@/hooks/useKnowledgeBase";

export default function KnowledgeBasesPage() {
  const { kbs, loading, error, fetchAll, create, remove } = useKnowledgeBase();
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: "", description: "" });
  const [creating, setCreating] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  const handleCreate = async () => {
    if (!form.name.trim()) return;
    setCreating(true);
    try {
      await create(form.name, form.description);
      setForm({ name: "", description: "" });
      setShowModal(false);
    } finally {
      setCreating(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this knowledge base and all its files?")) return;
    setDeletingId(id);
    try { await remove(id); } finally { setDeletingId(null); }
  };

  return (
    <div style={{ padding: "32px", maxWidth: "1000px" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "32px" }}>
        <div>
          <div style={{
            fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--accent-2)",
            letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "6px",
          }}>• Knowledge Bases</div>
          <h1 style={{ fontSize: "28px", fontWeight: 700, letterSpacing: "-0.02em", fontFamily: "var(--font-heading)" }}>
            Research Corpora
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "14px", marginTop: "6px" }}>
            Manage knowledge bases your agents can query
          </p>
        </div>
        <button onClick={() => setShowModal(true)} style={{
          padding: "10px 20px", borderRadius: "var(--radius)",
          background: "linear-gradient(135deg, rgba(111,143,136,0.2), rgba(184,141,114,0.18))",
          border: "1px solid rgba(111,143,136,0.35)", color: "var(--accent-2)",
          fontFamily: "var(--font-mono)", fontSize: "12px", cursor: "pointer",
          letterSpacing: "0.05em",
        }}>+ New KB</button>
      </div>

      {/* States */}
      {loading && (
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "13px", color: "var(--text-muted)" }}>
          Loading...
        </div>
      )}
      {error && (
        <div style={{
          padding: "12px 16px", borderRadius: "var(--radius)",
          background: "rgba(255,60,60,0.08)", border: "1px solid rgba(255,60,60,0.2)",
          color: "#ff6b6b", fontFamily: "var(--font-mono)", fontSize: "12px", marginBottom: "16px",
        }}>⚠ {error}</div>
      )}

      {/* Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "16px" }}>
        {kbs.map((kb) => (
          <div key={kb.kb_id} style={{
            background: "var(--bg-elevated)", border: "1px solid var(--border)",
            borderRadius: "var(--radius-lg)", padding: "20px",
            transition: "border-color 0.15s, box-shadow 0.15s",
            position: "relative", overflow: "hidden",
            boxShadow: "var(--shadow-card)",
          }}>
            {/* accent line */}
            <div style={{
              position: "absolute", top: 0, left: 0, right: 0, height: "2px",
              background: "linear-gradient(90deg, var(--accent-2), var(--accent-3))",
            }} />

            <div style={{ fontFamily: "var(--font-mono)", fontSize: "9px", color: "var(--text-muted)", marginBottom: "8px" }}>
              ID: {kb.kb_id}
            </div>
            <div style={{ fontWeight: 700, fontSize: "16px", marginBottom: "6px", letterSpacing: "-0.01em" }}>
              {kb.kb_display_name}
            </div>
            <div style={{
              fontSize: "13px", color: "var(--text-secondary)", marginBottom: "18px",
              lineHeight: "1.5", minHeight: "40px",
            }}>
              {kb.kb_description || "No description"}
            </div>

            <div style={{ display: "flex", gap: "8px" }}>
              <Link href={`/knowledge-bases/${kb.kb_id}`} style={{
                flex: 1, padding: "8px", borderRadius: "var(--radius)",
                background: "rgba(111,143,136,0.14)", border: "1px solid rgba(111,143,136,0.3)",
                color: "var(--accent-2)", fontFamily: "var(--font-mono)", fontSize: "11px",
                cursor: "pointer", textDecoration: "none", textAlign: "center",
                transition: "all 0.15s",
              }}>View Files</Link>
              <button
                onClick={() => handleDelete(kb.kb_id)}
                disabled={deletingId === kb.kb_id}
                style={{
                  padding: "8px 12px", borderRadius: "var(--radius)",
                  background: "transparent", border: "1px solid rgba(255,60,60,0.2)",
                  color: "#ff6b6b", fontFamily: "var(--font-mono)", fontSize: "11px",
                  cursor: "pointer", transition: "all 0.15s",
                }}
              >{deletingId === kb.kb_id ? "..." : "Delete"}</button>
            </div>
          </div>
        ))}
      </div>

      {!loading && kbs.length === 0 && (
        <div style={{
          textAlign: "center", padding: "60px 0",
          color: "var(--text-muted)", fontFamily: "var(--font-mono)", fontSize: "13px",
        }}>
          No knowledge bases yet. Create one to get started.
        </div>
      )}

      {/* Create Modal */}
      {showModal && (
        <div style={{
          position: "fixed", inset: 0, background: "rgba(47,42,37,0.35)",
          display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100,
          backdropFilter: "blur(4px)",
        }}>
          <div style={{
            background: "var(--bg-surface)", border: "1px solid var(--border-bright)",
            borderRadius: "var(--radius-lg)", padding: "28px", width: "420px",
            boxShadow: "0 20px 60px rgba(79,63,49,0.25)",
          }}>
            <div style={{
              fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--accent-2)",
              letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "16px",
            }}>Create Knowledge Base</div>

            {["name", "description"].map((field) => (
              <div key={field} style={{ marginBottom: "14px" }}>
                <label style={{
                  fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--text-muted)",
                  textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: "6px",
                }}>{field}</label>
                <input
                  value={form[field as "name" | "description"]}
                  onChange={(e) => setForm((p) => ({ ...p, [field]: e.target.value }))}
                  style={{
                    width: "100%", padding: "9px 12px",
                    background: "var(--bg-elevated)", border: "1px solid var(--border)",
                    borderRadius: "var(--radius)", color: "var(--text-primary)",
                    fontFamily: "var(--font-display)", fontSize: "13px", outline: "none",
                  }}
                />
              </div>
            ))}

            <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
              <button onClick={() => setShowModal(false)} style={{
                flex: 1, padding: "10px", borderRadius: "var(--radius)",
                background: "transparent", border: "1px solid var(--border)",
                color: "var(--text-secondary)", fontFamily: "var(--font-mono)",
                fontSize: "12px", cursor: "pointer",
              }}>Cancel</button>
              <button onClick={handleCreate} disabled={creating || !form.name.trim()} style={{
                flex: 1, padding: "10px", borderRadius: "var(--radius)",
                background: "linear-gradient(135deg, rgba(111,143,136,0.24), rgba(184,141,114,0.2))",
                border: "1px solid rgba(111,143,136,0.35)",
                color: "var(--accent-2)", fontFamily: "var(--font-mono)",
                fontSize: "12px", cursor: "pointer",
              }}>{creating ? "Creating..." : "Create"}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
