"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { GeneratedOutput, SalonInput } from "@/lib/types";
import { ResultsLayout } from "@/components/output/ResultsLayout";
import { SidebarNav } from "@/components/output/SidebarNav";
import { LoadingState } from "@/components/ui/LoadingState";

export default function GeneratePage() {
  const router = useRouter();
  const [output, setOutput] = useState<GeneratedOutput | null>(null);
  const [input, setInput]   = useState<SalonInput | null>(null);
  const [error, setError]   = useState<string | null>(null);

  useEffect(() => {
    try {
      const rawOutput = sessionStorage.getItem("glowsite_output");
      const rawInput  = sessionStorage.getItem("glowsite_input");
      if (!rawOutput || !rawInput) { router.replace("/"); return; }
      setOutput(JSON.parse(rawOutput));
      setInput(JSON.parse(rawInput));
    } catch {
      setError("Failed to load generated content.");
    }
  }, [router]);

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
          width: 500, height: 500,
          background: "rgba(139,92,246,0.08)",
          borderRadius: "50%",
          filter: "blur(100px)",
          animation: "glow-breathe 10s ease-in-out infinite",
        }}
      />
      <div
        className="pointer-events-none fixed bottom-0 right-0 z-0"
        style={{
          width: 400, height: 400,
          background: "rgba(244,63,94,0.06)",
          borderRadius: "50%",
          filter: "blur(80px)",
          animation: "glow-breathe 14s ease-in-out infinite 3s",
        }}
      />

      <div className="relative z-10 max-w-245 mx-auto">

        {/* Back nav */}
        <div className="mb-8">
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
              (e.currentTarget as HTMLButtonElement).style.color = "var(--rose)";
              (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(244,63,94,0.25)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "var(--text-muted)";
              (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.07)";
            }}
          >
            ← Generate Again
          </button>
        </div>

        {/* Two-column layout */}
        <div className="flex gap-8 items-start">

          {/* Sticky sidebar — only when content is ready */}
          {ready && <SidebarNav />}

          {/* Main content */}
          <div className="flex-1 min-w-0">
            {error ? (
              <div className="glass-card p-8 text-center space-y-4">
                <p className="font-body text-sm" style={{ color: "#FCA5A5" }}>{error}</p>
                <button onClick={() => router.push("/")} className="btn-primary px-6 py-2.5 rounded-xl text-sm">
                  Back to Form
                </button>
              </div>
            ) : !ready ? (
              <LoadingState />
            ) : (
              <ResultsLayout output={output!} input={input!} />
            )}
          </div>

        </div>
      </div>
    </main>
  );
}
