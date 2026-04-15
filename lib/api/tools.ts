import type { ToolsListResponse, WebSearchResponse } from "@/types";

const BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

export async function listTools(): Promise<ToolsListResponse> {
  const res = await fetch(`${BASE}/api/tools`);
  if (!res.ok) throw new Error(`Failed to fetch tools: ${res.status}`);
  return res.json();
}

export async function webSearch(query: string): Promise<WebSearchResponse> {
  const res = await fetch(`${BASE}/api/tools/web-search`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query }),
  });
  if (!res.ok) throw new Error(`Web search failed: ${res.status}`);
  return res.json();
}
