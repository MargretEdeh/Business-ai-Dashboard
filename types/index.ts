// ─── Agent Types ─────────────────────────────────────────────────────────────

export interface MessageHistory {
  role: "user" | "assistant";
  content: string;
}

export interface AgentConfig {
  name: string;
  model: string;
  description: string;
  system_prompt: string;
  tools: string[];
  knowledge_base: string[];
}

export interface ChatRequest {
  agent_id: string;
  message: string;
  thread_id: string;
  history: MessageHistory[];
  config: AgentConfig;
}

export interface ChatResponse {
  status: string;
  response: string;
  thread_id: string;
}

// ─── Tool Types ───────────────────────────────────────────────────────────────

export interface ToolArguments {
  [key: string]: string;
}

export interface Tool {
  docstring: string;
  description: string;
  arguments: ToolArguments;
}

export interface ToolsListResponse {
  [toolName: string]: Tool;
}

export interface WebSearchRequest {
  query: string;
}

export interface WebSearchResponse {
  status: string;
  results: string[];
}

// ─── Knowledge Base Types ─────────────────────────────────────────────────────

export interface KbResponse {
  kb_id: string;
  kb_name: string;
  kb_display_name: string;
  kb_description?: string;
}

export interface KbListResponse {
  all_available_kb: KbResponse[];
}

export interface CreateKbRequest {
  kb_display_name: string;
  kb_description: string;
}

export interface ImportFilesRequest {
  kb_id: string;
  paths: string[];
}

export interface ImportFilesResponse {
  kb_id: string;
  imported_files_count: number;
  failed_files_count: number;
  skipped_files_count: number;
}

export interface FileItem {
  file_id: string;
  file_name: string;
  file_display_name: string;
  file_description?: string;
  kb_name?: string;
  kb_id?: string;
}

export interface FileListResponse {
  kb_id: string;
  files: FileItem[];
}

export interface DeleteResponse {
  status: string;
}
