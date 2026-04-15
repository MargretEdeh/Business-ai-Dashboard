"use client";
import { useState, useCallback } from "react";
import { sendChatMessage } from "@/lib/api/agent";
import type { MessageHistory, AgentConfig } from "@/types";

export interface ChatMessage extends MessageHistory {
  id: string;
  timestamp: Date;
  isLoading?: boolean;
}

const DEFAULT_CONFIG: AgentConfig = {
  name: "Esdiac Agents Platform",
  model: "gemini-2.5-flash",
  description: "Classic, calm AI workspace",
  system_prompt: "You are a helpful AI assistant.",
  tools: [],
  knowledge_base: [],
};

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [config, setConfig] = useState<AgentConfig>(DEFAULT_CONFIG);
  const [agentId] = useState(() => crypto.randomUUID());
  const [threadId] = useState(() => crypto.randomUUID());

  const sendMessage = useCallback(
    async (content: string) => {
      if (!content.trim() || isLoading) return;

      const userMsg: ChatMessage = {
        id: crypto.randomUUID(),
        role: "user",
        content,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, userMsg]);
      setIsLoading(true);
      setError(null);

      const history: MessageHistory[] = messages.map(({ role, content }) => ({
        role,
        content,
      }));

      try {
        const res = await sendChatMessage({
          agent_id: agentId,
          message: content,
          thread_id: threadId,
          history,
          config,
        });

        const assistantMsg: ChatMessage = {
          id: crypto.randomUUID(),
          role: "assistant",
          content: res.response,
          timestamp: new Date(),
        };

        setMessages((prev) => [...prev, assistantMsg]);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong");
      } finally {
        setIsLoading(false);
      }
    },
    [messages, isLoading, config, agentId, threadId]
  );

  const clearChat = useCallback(() => {
    setMessages([]);
    setError(null);
  }, []);

  return { messages, isLoading, error, config, setConfig, sendMessage, clearChat };
}
