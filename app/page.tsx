"use client";
import { useEffect, useRef, useState } from "react";
import { useChat } from "@/hooks/useChat";
import MessageBubble from "@/components/chat/MessageBubble";
import TypingIndicator from "@/components/chat/TypingIndicator";
import AgentConfigPanel from "@/components/agent/AgentConfigPanel";

export default function ChatPage() {
  const { messages, isLoading, error, config, setConfig, sendMessage, clearChat } = useChat();
  const [input, setInput] = useState("");
  const [showConfig, setShowConfig] = useState(true);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSend = () => {
    if (!input.trim()) return;
    sendMessage(input);
    setInput("");
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); }
  };

  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden" }}>
      {/* Chat area */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>

        {/* Header */}
        <div style={{
          padding: "16px 24px", borderBottom: "1px solid var(--border)",
          background: "var(--bg-surface)",
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: "16px", letterSpacing: "-0.01em", fontFamily: "var(--font-heading)" }}>
              {config.name}
              <span style={{
                marginLeft: "10px", padding: "2px 8px", borderRadius: "20px",
                background: "var(--chip-bg)", border: "1px solid var(--chip-border)",
                fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--chip-text)",
                verticalAlign: "middle",
              }}>{config.model}</span>
            </div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--text-muted)", marginTop: "2px" }}>
              {messages.length} messages · {config.knowledge_base.length} KB · {config.tools.length} tools
            </div>
          </div>
          <div style={{ display: "flex", gap: "8px" }}>
            <button onClick={clearChat} style={btnStyle("var(--text-muted)", "var(--border)")}>
              Clear
            </button>
            <button onClick={() => setShowConfig((v) => !v)} style={btnStyle("var(--accent-2)", "rgba(111,143,136,0.35)")}>
              {showConfig ? "Hide Config" : "Config"}
            </button>
          </div>
        </div>

        {/* Messages */}
        <div style={{
          flex: 1, overflowY: "auto", padding: "24px",
          background: `radial-gradient(ellipse at 20% 20%, rgba(184,141,114,0.12) 0%, transparent 60%),
                       radial-gradient(ellipse at 80% 10%, rgba(111,143,136,0.1) 0%, transparent 55%),
                       var(--bg-base)`,
        }}>
          {messages.length === 0 && (
            <div style={{
              display: "flex", flexDirection: "column", alignItems: "center",
              justifyContent: "center", height: "100%", gap: "16px",
            }}>
              <div style={{
                width: "62px", height: "62px", borderRadius: "18px",
                background: "linear-gradient(135deg, rgba(111,143,136,0.2), rgba(184,141,114,0.2))",
                border: "1px solid rgba(111,143,136,0.3)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "22px", fontFamily: "var(--font-heading)", color: "var(--accent)",
              }}>E</div>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontWeight: 600, fontSize: "18px", marginBottom: "8px", fontFamily: "var(--font-heading)" }}>
                  Start a conversation
                </div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "var(--text-muted)" }}>
                  Configure your agent on the right, then type below
                </div>
              </div>
            </div>
          )}

          {messages.map((msg) => <MessageBubble key={msg.id} message={msg} />)}
          {isLoading && <TypingIndicator />}

          {error && (
            <div style={{
              padding: "12px 16px", borderRadius: "var(--radius)",
              background: "rgba(255,60,60,0.08)", border: "1px solid rgba(255,60,60,0.25)",
              color: "#ff6b6b", fontFamily: "var(--font-mono)", fontSize: "12px", marginBottom: "12px",
            }}>
              ⚠ {error}
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div style={{
          padding: "16px 24px", borderTop: "1px solid var(--border)",
          background: "var(--bg-surface)",
        }}>
          <div style={{
            display: "flex", gap: "10px", alignItems: "flex-end",
            background: "var(--bg-elevated)", border: "1px solid var(--border-bright)",
            borderRadius: "var(--radius-lg)", padding: "12px 16px",
            transition: "border-color 0.2s, box-shadow 0.2s",
            boxShadow: "var(--shadow-card)",
          }}>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Message your agent... (Enter to send, Shift+Enter for newline)"
              rows={1}
              style={{
                flex: 1, background: "transparent", border: "none", outline: "none",
                color: "var(--text-primary)", fontFamily: "var(--font-display)", fontSize: "14px",
                resize: "none", lineHeight: "1.5", maxHeight: "120px", overflowY: "auto",
              }}
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              style={{
                width: "36px", height: "36px", borderRadius: "8px", flexShrink: 0,
                background: input.trim() && !isLoading
                  ? "linear-gradient(135deg, var(--accent-2), var(--accent-3))"
                  : "var(--bg-hover)",
                border: "none", cursor: input.trim() && !isLoading ? "pointer" : "not-allowed",
                color: "white", fontSize: "16px", display: "flex",
                alignItems: "center", justifyContent: "center",
                transition: "all 0.2s",
              }}
            >→</button>
          </div>
          <div style={{
            fontFamily: "var(--font-mono)", fontSize: "10px",
            color: "var(--text-muted)", marginTop: "8px", textAlign: "center",
          }}>
            Powered by {config.model} · {config.name}
          </div>
        </div>
      </div>

      {/* Config Panel */}
      {showConfig && <AgentConfigPanel config={config} onChange={setConfig} />}
    </div>
  );
}

function btnStyle(color: string, borderColor: string): React.CSSProperties {
  return {
    padding: "7px 14px", borderRadius: "var(--radius)",
    background: "transparent", border: `1px solid ${borderColor}`,
    color, fontFamily: "var(--font-mono)", fontSize: "11px",
    cursor: "pointer", transition: "all 0.15s",
  };
}
