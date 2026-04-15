import type {
  KbResponse,
  KbListResponse,
  CreateKbRequest,
  ImportFilesRequest,
  ImportFilesResponse,
  FileItem,
  FileListResponse,
  DeleteResponse,
} from "@/types";

const BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

// ─── KB Operations ────────────────────────────────────────────────────────────

export async function createKb(payload: CreateKbRequest): Promise<KbResponse> {
  const res = await fetch(`${BASE}/api/kb/create`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Create KB failed: ${res.status}`);
  return res.json();
}

export async function getKb(kb_id: string): Promise<KbResponse> {
  const res = await fetch(`${BASE}/api/kb/get?kb_id=${kb_id}`);
  if (!res.ok) throw new Error(`Get KB failed: ${res.status}`);
  return res.json();
}

export async function listAllKbs(): Promise<KbListResponse> {
  const res = await fetch(`${BASE}/api/kb/list`);
  if (!res.ok) throw new Error(`List KBs failed: ${res.status}`);
  return res.json();
}

export async function deleteKb(kb_id: string): Promise<DeleteResponse> {
  const res = await fetch(`${BASE}/api/kb/delete?kb_id=${kb_id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error(`Delete KB failed: ${res.status}`);
  return res.json();
}

// ─── File Operations ──────────────────────────────────────────────────────────

export async function uploadFile(
  kb_id: string,
  file: File,
  file_display_name: string,
  file_description: string
): Promise<FileItem> {
  const form = new FormData();
  form.append("file", file);
  const res = await fetch(
    `${BASE}/api/kb/file/upload?kb_id=${kb_id}&file_display_name=${encodeURIComponent(file_display_name)}&file_description=${encodeURIComponent(file_description)}`,
    { method: "POST", body: form }
  );
  if (!res.ok) throw new Error(`Upload failed: ${res.status}`);
  return res.json();
}

export async function importFiles(payload: ImportFilesRequest): Promise<ImportFilesResponse> {
  const res = await fetch(`${BASE}/api/kb/file/import`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Import failed: ${res.status}`);
  return res.json();
}

export async function getFile(file_id: string, kb_id: string): Promise<FileItem> {
  const res = await fetch(`${BASE}/api/kb/file/get?file_id=${file_id}&kb_id=${kb_id}`);
  if (!res.ok) throw new Error(`Get file failed: ${res.status}`);
  return res.json();
}

export async function listFiles(kb_id: string): Promise<FileListResponse> {
  const res = await fetch(`${BASE}/api/kb/file/list?kb_id=${kb_id}`);
  if (!res.ok) throw new Error(`List files failed: ${res.status}`);
  return res.json();
}

export async function deleteFile(file_id: string, kb_id: string): Promise<DeleteResponse> {
  const res = await fetch(`${BASE}/api/kb/file/delete?file_id=${file_id}&kb_id=${kb_id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error(`Delete file failed: ${res.status}`);
  return res.json();
}
