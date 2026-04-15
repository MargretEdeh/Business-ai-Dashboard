import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/ui/Sidebar";

export const metadata: Metadata = {
  title: "Esdiac Agents Platform",
  description: "Esdiac Agents Platform for managing AI agents and knowledge bases.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="noise-overlay">
        <div style={{ display: "flex", height: "100vh", overflow: "hidden" }}>
          <Sidebar />
          <main style={{
            flex: 1,
            overflow: "auto",
            background: "var(--bg-base)",
            position: "relative",
          }}>
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
