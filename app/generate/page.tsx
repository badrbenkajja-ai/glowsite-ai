"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { GeneratedOutput, SalonInput } from "@/lib/types";
import { ResultsLayout } from "@/components/output/ResultsLayout";
import { SidebarNav } from "@/components/output/SidebarNav";
import { LoadingState } from "@/components/ui/LoadingState";
import { Download, Monitor, FileText } from "lucide-react";

type Tab = "preview" | "copy";

export default function GeneratePage() {
  const router = useRouter();
  const [output, setOutput] = useState<GeneratedOutput | null>(null);
  const [input, setInput]   = useState<SalonInput | null>(null);
  const [html, setHtml]     = useState<string | null>(null);
  const [error, setError]   = useState<string | null>(null);
  const [tab, setTab]       = useState<Tab>("preview");
  const iframeRef           = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    try {
      const rawOutput = sessionStorage.getItem("glowsite_output");
      const rawInput  = sessionStorage.getItem("glowsite_input");
      const rawHtml   = sessionStorage.getItem("glowsite_html");
      if (!rawOutput || !rawInput) { router.replace("/"); return; }
      setOutput(JSON.parse(rawOutput));
      setInput(JSON.parse(rawInput));
      setHtml(rawHtml ?? null);
    } catch {
      setError("Failed to load generated content.");
    }
  }, [router]);

  // Inject HTML into iframe via blob URL
  useEffect(() => {
    if (!html || !iframeRef.current || tab !== "preview") return;
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    iframeRef.current.src = url;
    return () => URL.revokeObjectURL(url);
  }, [html, tab]);

  function handleDownload() {
    if (!html || !input) return;
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${input.name.toLowerCase().replace(/\s+/g, "-")}-website.html`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const ready = !!output && !!input;

  return (
    <main className="relative min-h-screen px-5 py-12">

      {/* Background */}
      <div className="aurora-bg fixed inset-0 z-0" />
      <div className="grid-bg fixed inset-0 z-0 opacity-40" />

      {/* Orbs */}
      <div
        className="pointer-events-none fixed top-0 left-0 z-0"
        style={{
          width: 550, height: 550,
          background: "rgba(212,175,55,0.04)",
          borderRadius: "50%",
          filter: "blur(110px)",
          animation: "glow-breathe 12s ease-in-out infinite",
        }}
      />
      <div
        className="pointer-events-none fixed bottom-0 right-0 z-0"
        style={{
          width: 450, height: 450,
          background: "rgba(212,175,55,0.03)",
          borderRadius: "50%",
          filter: "blur(100px)",
          animation: "glow-breathe 16s ease-in-out infinite 4s",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 mb-8 flex-wrap">
          <button
            onClick={() => router.push("/")}
            className="inline-flex items-center gap-2 transition-all duration-200"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.6rem",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "var(--text-muted)",
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: "8px",
              padding: "0.5rem 0.875rem",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "#D4AF37";
              (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(212,175,55,0.25)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "var(--text-muted)";
              (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.07)";
            }}
          >
            ← Generate Again
          </button>

          {ready && html && (
            <div className="flex items-center gap-3">
              {/* Tab switcher */}
              <div
                className="flex items-center gap-1 p-1 rounded-xl"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}
              >
                <button
                  onClick={() => setTab("preview")}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all duration-200"
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.6rem",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    background: tab === "preview" ? "rgba(212,175,55,0.1)" : "transparent",
                    color: tab === "preview" ? "#D4AF37" : "var(--text-muted)",
                    border: tab === "preview" ? "1px solid rgba(212,175,55,0.2)" : "1px solid transparent",
                  }}
                >
                  <Monitor size={10} />
                  Website Preview
                </button>
                <button
                  onClick={() => setTab("copy")}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all duration-200"
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.6rem",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    background: tab === "copy" ? "rgba(212,175,55,0.1)" : "transparent",
                    color: tab === "copy" ? "#D4AF37" : "var(--text-muted)",
                    border: tab === "copy" ? "1px solid rgba(212,175,55,0.2)" : "1px solid transparent",
                  }}
                >
                  <FileText size={10} />
                  Copy Sections
                </button>
              </div>

              {/* Download */}
              <button
                onClick={handleDownload}
                className="inline-flex items-center gap-2 btn-primary px-4 py-2 rounded-xl"
                style={{ fontSize: "0.8rem", fontWeight: 600 }}
              >
                <Download size={13} />
                Download HTML
              </button>
            </div>
          )}
        </div>

        {/* Content */}
        {error ? (
          <div className="glass-card p-8 text-center space-y-4">
            <p className="font-body text-sm" style={{ color: "#FCA5A5" }}>{error}</p>
            <button onClick={() => router.push("/")} className="btn-primary px-6 py-2.5 rounded-xl text-sm">
              Back to Form
            </button>
          </div>
        ) : !ready ? (
          <LoadingState />
        ) : tab === "preview" ? (
          /* ── Website Preview ── */
          <div
            className="glass-card overflow-hidden animate-fade-up"
            style={{ padding: 0 }}
          >
            {/* Browser chrome */}
            <div
              className="flex items-center gap-3 px-4 py-3"
              style={{
                background: "rgba(255,255,255,0.03)",
                borderBottom: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full" style={{ background: "rgba(255,95,87,0.6)" }} />
                <div className="w-3 h-3 rounded-full" style={{ background: "rgba(255,189,46,0.6)" }} />
                <div className="w-3 h-3 rounded-full" style={{ background: "rgba(40,200,64,0.6)" }} />
              </div>
              <div
                className="flex-1 rounded-md px-3 py-1 font-mono text-xs truncate"
                style={{ background: "rgba(255,255,255,0.04)", color: "var(--text-muted)", fontSize: "0.68rem", letterSpacing: "0.04em" }}
              >
                {input!.name.toLowerCase().replace(/\s+/g, "-")}-website.html
              </div>
              <button
                onClick={handleDownload}
                className="inline-flex items-center gap-1.5 transition-colors duration-200"
                style={{ color: "var(--text-muted)", fontSize: "0.65rem", fontFamily: "var(--font-mono)", letterSpacing: "0.1em" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "#D4AF37"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "var(--text-muted)"; }}
              >
                <Download size={11} />
                Download
              </button>
            </div>

            {/* iFrame */}
            <iframe
              ref={iframeRef}
              title="Website Preview"
              style={{
                width: "100%",
                height: "80vh",
                minHeight: "600px",
                border: "none",
                display: "block",
                background: "#fff",
              }}
              sandbox="allow-scripts allow-same-origin"
            />
          </div>
        ) : (
          /* ── Copy Sections ── */
          <div className="flex gap-8 items-start">
            <SidebarNav />
            <div className="flex-1 min-w-0">
              <ResultsLayout output={output!} input={input!} />
            </div>
          </div>
        )}

      </div>
    </main>
  );
}
