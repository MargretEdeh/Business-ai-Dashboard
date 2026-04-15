"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/", label: "Chat", icon: "◦" },
  { href: "/knowledge-bases", label: "Knowledge Bases", icon: "◍" },
  { href: "/tools", label: "Tools", icon: "◈" },
  { href: "/agent", label: "Agent Config", icon: "◎" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside style={{
      width: "232px",
      minWidth: "232px",
      background: "var(--bg-surface)",
      borderRight: "1px solid var(--border)",
      display: "flex",
      flexDirection: "column",
      padding: "0",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* ambient glow */}
      <div style={{
        position: "absolute",
        top: "-60px",
        left: "-60px",
        width: "200px",
        height: "200px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(111,143,136,0.14) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      {/* Logo */}
      <div style={{
        padding: "28px 24px 24px",
        borderBottom: "1px solid var(--border)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={{
            width: "30px",
            height: "30px",
            borderRadius: "50%",
            background: "linear-gradient(135deg, rgba(111,143,136,0.35), rgba(184,141,114,0.35))",
            border: "1px solid var(--border-strong)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "13px",
            fontFamily: "var(--font-heading)",
            color: "var(--accent)",
            flexShrink: 0,
          }}>E</span>
          <div>
            <div style={{
              fontFamily: "var(--font-heading)",
              fontWeight: 700,
              fontSize: "18px",
              letterSpacing: "-0.01em",
              color: "var(--text-primary)",
            }}>
              Esdiac Agents
            </div>
            <div style={{
              fontFamily: "var(--font-mono)",
              fontSize: "10px",
              color: "var(--text-muted)",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              marginTop: "2px",
            }}>
              Platform
            </div>
          </div>
        </div>
        <div style={{
          fontFamily: "var(--font-mono)",
          fontSize: "10px",
          color: "var(--text-muted)",
          marginTop: "4px",
          letterSpacing: "0.08em",
        }}>v0.1.0</div>
      </div>

      {/* Nav */}
      <nav style={{ padding: "16px 12px", flex: 1 }}>
        <div style={{
          fontFamily: "var(--font-mono)",
          fontSize: "9px",
          letterSpacing: "0.15em",
          color: "var(--text-muted)",
          padding: "0 12px",
          marginBottom: "8px",
          textTransform: "uppercase",
        }}>Navigation</div>

        {NAV.map(({ href, label, icon }) => {
          const active = pathname === href || (href !== "/" && pathname.startsWith(href));
          return (
            <Link key={href} href={href} style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 12px",
              borderRadius: "var(--radius)",
              marginBottom: "2px",
              textDecoration: "none",
              fontFamily: "var(--font-display)",
              fontWeight: active ? 600 : 400,
              fontSize: "14px",
              color: active ? "var(--accent-2)" : "var(--text-secondary)",
              background: active ? "rgba(111,143,136,0.12)" : "transparent",
              border: active ? "1px solid rgba(111,143,136,0.25)" : "1px solid transparent",
              transition: "all 0.15s ease",
              position: "relative",
            }}>
              <span style={{ fontSize: "16px", lineHeight: 1 }}>{icon}</span>
              {label}
              {active && (
                <span style={{
                  position: "absolute",
                  right: "10px",
                  width: "5px",
                  height: "5px",
                  borderRadius: "50%",
                  background: "var(--accent-2)",
                  boxShadow: "0 0 6px rgba(111,143,136,0.35)",
                }} />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Status */}
      <div style={{
        padding: "16px 24px",
        borderTop: "1px solid var(--border)",
        fontFamily: "var(--font-mono)",
        fontSize: "11px",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--accent-2)" }}>
          <span style={{
            width: "6px", height: "6px", borderRadius: "50%",
            background: "var(--accent-2)",
            boxShadow: "0 0 6px rgba(111,143,136,0.4)",
            animation: "pulse-dot 2s ease-in-out infinite",
          }} />
          Service Healthy
        </div>
        <div style={{ color: "var(--text-muted)", marginTop: "4px", fontSize: "10px" }}>
          Gemini 2.5 Flash
        </div>
      </div>
    </aside>
  );
}
