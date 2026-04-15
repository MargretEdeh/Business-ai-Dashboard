"use client";
import { useEffect, useState, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import { getKb, listFiles, uploadFile, importFiles, deleteFile } from "@/lib/api/kb";
import type { KbResponse, FileItem } from "@/types";

export default function KbFilesPage() {
  const params = useParams();
  const router = useRouter();
  const kb_id = params.kb_id as string;

  const [kb, setKb] = useState<KbResponse | null>(null);
  const [files, setFiles] = useState<FileItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showUpload, setShowUpload] = useState(false);
  const [showImport, setShowImport] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // upload form
  const [uploadForm, setUploadForm] = useState({ display_name: "", description: "", file: null as File | null });
  const [uploading, setUploading] = useState(false);

  // import form
  const [importPaths, setImportPaths] = useState("");
  const [importing, setImporting] = useState(false);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [kbData, filesData] = await Promise.all([getKb(kb_id), listFiles(kb_id)]);
      setKb(kbData);
      setFiles(filesData.files);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load");
    } finally {
      setLoading(false);
    }
  }, [kb_id]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const handleUpload = async () => {
    if (!uploadForm.file || !uploadForm.display_name.trim()) return;
    setUploading(true);
    try {
      const f = await uploadFile(kb_id, uploadForm.file, uploadForm.display_name, uploadForm.description);
      setFiles((p) => [...p, f]);
      setShowUpload(false);
      setUploadForm({ display_name: "", description: "", file: null });
    } catch (e) {
      alert(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleImport = async () => {
    const paths = importPaths.split("\n").map((p) => p.trim()).filter(Boolean);
    if (!paths.length) return;
    setImporting(true);
    try {
      const res = await importFiles({ kb_id, paths });
      alert(`Imported: ${res.imported_files_count}, Failed: ${res.failed_files_count}, Skipped: ${res.skipped_files_count}`);
      setShowImport(false);
      setImportPaths("");
      fetchData();
    } catch (e) {
      alert(e instanceof Error ? e.message : "Import failed");
    } finally {
      setImporting(false);
    }
  };

  const handleDelete = async (file_id: string) => {
    if (!confirm("Delete this file?")) return;
    setDeletingId(file_id);
    try {
      await deleteFile(file_id, kb_id);
      setFiles((p) => p.filter((f) => f.file_id !== file_id));
    } finally {
      setDeletingId(null);
    }
  };

  const modalStyle: React.CSSProperties = {
    position: "fixed", inset: 0, background: "rgba(47,42,37,0.35)",
    display: "flex", alignItems: "center", justifyContent: "center",
    zIndex: 100, backdropFilter: "blur(4px)",
  };
  const panelStyle: React.CSSProperties = {
    background: "var(--bg-surface)", border: "1px solid var(--border-bright)",
    borderRadius: "var(--radius-lg)", padding: "28px", width: "440px",
    boxShadow: "0 20px 60px rgba(79,63,49,0.25)",
  };
  const labelStyle: React.CSSProperties = {
    fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--text-muted)",
    textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: "6px",
  };
  const inputStyle: React.CSSProperties = {
    width: "100%", padding: "9px 12px",
    background: "var(--bg-elevated)", border: "1px solid var(--border)",
    borderRadius: "var(--radius)", color: "var(--text-primary)",
    fontFamily: "var(--font-display)", fontSize: "13px", outline: "none",
  };

  return (
    <div style={{ padding: "32px", maxWidth: "900px" }}>
      {/* Back */}
      <button onClick={() => router.back()} style={{
        background: "transparent", border: "none", color: "var(--text-muted)",
        fontFamily: "var(--font-mono)", fontSize: "12px", cursor: "pointer", marginBottom: "20px",
        display: "flex", alignItems: "center", gap: "6px",
      }}>← Back</button>

      {loading ? (
        <div style={{ fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}>Loading...</div>
      ) : (
        <>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "32px" }}>
            <div>
              <div style={{
                fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--accent-2)",
                letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "6px",
              }}>• Knowledge Base · {kb_id}</div>
              <h1 style={{ fontSize: "26px", fontWeight: 700, letterSpacing: "-0.02em", fontFamily: "var(--font-heading)" }}>
                {kb?.kb_display_name}
              </h1>
              <p style={{ color: "var(--text-secondary)", fontSize: "13px", marginTop: "4px" }}>
                {kb?.kb_description}
              </p>
            </div>
            <div style={{ display: "flex", gap: "8px" }}>
              <button onClick={() => setShowImport(true)} style={{
                padding: "9px 16px", borderRadius: "var(--radius)",
                background: "transparent", border: "1px solid var(--border-bright)",
                color: "var(--text-secondary)", fontFamily: "var(--font-mono)",
                fontSize: "11px", cursor: "pointer",
              }}>↓ Import</button>
              <button onClick={() => setShowUpload(true)} style={{
                padding: "9px 16px", borderRadius: "var(--radius)",
                background: "linear-gradient(135deg, rgba(111,143,136,0.2), rgba(184,141,114,0.18))",
                border: "1px solid rgba(111,143,136,0.35)", color: "var(--accent-2)",
                fontFamily: "var(--font-mono)", fontSize: "11px", cursor: "pointer",
              }}>+ Upload File</button>
            </div>
          </div>

          {error && (
            <div style={{
              padding: "12px 16px", borderRadius: "var(--radius)", marginBottom: "16px",
              background: "rgba(255,60,60,0.08)", border: "1px solid rgba(255,60,60,0.2)",
              color: "#ff6b6b", fontFamily: "var(--font-mono)", fontSize: "12px",
            }}>⚠ {error}</div>
          )}

          {/* Files table */}
          {files.length === 0 ? (
            <div style={{
              textAlign: "center", padding: "60px",
              color: "var(--text-muted)", fontFamily: "var(--font-mono)", fontSize: "13px",
              border: "1px dashed var(--border)", borderRadius: "var(--radius-lg)",
            }}>No files yet. Upload or import files to get started.</div>
          ) : (
            <div style={{
              background: "var(--bg-elevated)", border: "1px solid var(--border)",
              borderRadius: "var(--radius-lg)", overflow: "hidden",
              boxShadow: "var(--shadow-card)",
            }}>
              <div style={{
                display: "grid", gridTemplateColumns: "1fr 2fr auto",
                padding: "10px 20px", borderBottom: "1px solid var(--border)",
                fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--text-muted)",
                textTransform: "uppercase", letterSpacing: "0.1em",
              }}>
                <span>File ID</span><span>Display Name</span><span>Action</span>
              </div>
              {files.map((file, i) => (
                <div key={file.file_id} style={{
                  display: "grid", gridTemplateColumns: "1fr 2fr auto",
                  padding: "14px 20px", alignItems: "center",
                  borderBottom: i < files.length - 1 ? "1px solid var(--border)" : "none",
                  transition: "background 0.15s",
                }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--text-muted)" }}>
                    {file.file_id}
                  </span>
                  <span style={{ fontWeight: 500, fontSize: "14px" }}>{file.file_display_name}</span>
                  <button
                    onClick={() => handleDelete(file.file_id)}
                    disabled={deletingId === file.file_id}
                    style={{
                      padding: "6px 12px", borderRadius: "var(--radius)",
                      background: "transparent", border: "1px solid rgba(255,60,60,0.2)",
                      color: "#ff6b6b", fontFamily: "var(--font-mono)", fontSize: "11px", cursor: "pointer",
                    }}
                  >{deletingId === file.file_id ? "..." : "Delete"}</button>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* Upload Modal */}
      {showUpload && (
        <div style={modalStyle}>
          <div style={panelStyle}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--accent-2)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "18px" }}>
              Upload File
            </div>
            <div style={{ marginBottom: "14px" }}>
              <label style={labelStyle}>Display Name</label>
              <input style={inputStyle} value={uploadForm.display_name}
                onChange={(e) => setUploadForm((p) => ({ ...p, display_name: e.target.value }))} />
            </div>
            <div style={{ marginBottom: "14px" }}>
              <label style={labelStyle}>Description</label>
              <input style={inputStyle} value={uploadForm.description}
                onChange={(e) => setUploadForm((p) => ({ ...p, description: e.target.value }))} />
            </div>
            <div style={{ marginBottom: "20px" }}>
              <label style={labelStyle}>File (pdf, txt, html, md, docx, pptx)</label>
              <input type="file"
                accept=".pdf,.txt,.html,.md,.docx,.pptx"
                onChange={(e) => setUploadForm((p) => ({ ...p, file: e.target.files?.[0] ?? null }))}
                style={{ ...inputStyle, padding: "8px" }} />
            </div>
            <div style={{ display: "flex", gap: "10px" }}>
              <button onClick={() => setShowUpload(false)} style={{
                flex: 1, padding: "10px", borderRadius: "var(--radius)",
                background: "transparent", border: "1px solid var(--border)",
                color: "var(--text-secondary)", fontFamily: "var(--font-mono)", fontSize: "12px", cursor: "pointer",
              }}>Cancel</button>
              <button onClick={handleUpload} disabled={uploading || !uploadForm.file || !uploadForm.display_name.trim()} style={{
                flex: 1, padding: "10px", borderRadius: "var(--radius)",
                background: "linear-gradient(135deg, rgba(111,143,136,0.24), rgba(184,141,114,0.2))",
                border: "1px solid rgba(111,143,136,0.35)", color: "var(--accent-2)",
                fontFamily: "var(--font-mono)", fontSize: "12px", cursor: "pointer",
              }}>{uploading ? "Uploading..." : "Upload"}</button>
            </div>
          </div>
        </div>
      )}

      {/* Import Modal */}
      {showImport && (
        <div style={modalStyle}>
          <div style={panelStyle}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--accent-2)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "18px" }}>
              Import Files
            </div>
            <div style={{ marginBottom: "20px" }}>
              <label style={labelStyle}>GCS or Google Drive URLs (one per line)</label>
              <textarea value={importPaths} onChange={(e) => setImportPaths(e.target.value)}
                placeholder={"gs://my-bucket/my_dir\nhttps://drive.google.com/file/d/..."}
                style={{ ...inputStyle, minHeight: "120px", resize: "vertical", lineHeight: "1.6" }} />
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--text-muted)", marginTop: "6px" }}>
                Paths must start with gs:// or https://drive.google.com/
              </div>
            </div>
            <div style={{ display: "flex", gap: "10px" }}>
              <button onClick={() => setShowImport(false)} style={{
                flex: 1, padding: "10px", borderRadius: "var(--radius)",
                background: "transparent", border: "1px solid var(--border)",
                color: "var(--text-secondary)", fontFamily: "var(--font-mono)", fontSize: "12px", cursor: "pointer",
              }}>Cancel</button>
              <button onClick={handleImport} disabled={importing || !importPaths.trim()} style={{
                flex: 1, padding: "10px", borderRadius: "var(--radius)",
                background: "linear-gradient(135deg, rgba(111,143,136,0.24), rgba(184,141,114,0.2))",
                border: "1px solid rgba(111,143,136,0.35)", color: "var(--accent-2)",
                fontFamily: "var(--font-mono)", fontSize: "12px", cursor: "pointer",
              }}>{importing ? "Importing..." : "Import"}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
