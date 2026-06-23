"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SalonInput, GeneratedOutput } from "@/lib/types";
import { SalonForm } from "@/components/form/SalonForm";
import { GeneratingState } from "@/components/GeneratingState";
import { TiltCard } from "@/components/ui/TiltCard";

type Phase = "idle" | "generating";

const TICKER_ITEMS = [
  { icon: "◈", label: "Hero Copy" },
  { icon: "✦", label: "About Story" },
  { icon: "◉", label: "Services" },
  { icon: "◇", label: "Testimonials" },
  { icon: "✧", label: "FAQ Section" },
  { icon: "◈", label: "SEO Metadata" },
  { icon: "✦", label: "Call to Action" },
];

const FEATURES = [
  { icon: "✦", text: "8 premium sections" },
  { icon: "◈", text: "SEO optimized" },
  { icon: "◉", text: "Brand-matched tone" },
  { icon: "◇", text: "Instant results" },
];

export function HomePageContent() {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleGenerate(input: SalonInput) {
    setPhase("generating");
    setError(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error((data as { error?: string }).error || `Server error (${res.status})`);
      }

      const result: GeneratedOutput = await res.json();

      sessionStorage.setItem("glowsite_output", JSON.stringify(result));
      sessionStorage.setItem("glowsite_input", JSON.stringify(input));

      router.push("/generate");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setPhase("idle");
    }
  }

  const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <>
      {/* ── Hero area ── */}
      <div className="relative z-10 w-full max-w-lg mx-auto space-y-9">

        {/* Badge */}
        <div className="flex justify-center animate-fade-up">
          <div className="badge-pill animate-float" style={{ animationDelay: "0.2s" }}>
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{
                background: "#4ADE80",
                boxShadow: "0 0 8px rgba(74,222,128,0.8)",
                animation: "glow-breathe 2s ease-in-out infinite",
              }}
            />
            Powered by Claude AI · Free to use
          </div>
        </div>

        {/* Headline */}
        <div className="text-center space-y-5 animate-fade-up delay-100">
          <h1
            className="font-display gradient-text leading-[1.05]"
            style={{ fontSize: "clamp(2.75rem, 7vw, 4.25rem)", fontWeight: 800 }}
          >
            Your Salon&apos;s Website Copy,{" "}
            <span style={{ fontStyle: "italic", fontWeight: 500 }}>Perfected.</span>
          </h1>
          <p
            className="font-body mx-auto"
            style={{
              fontSize: "1.0625rem",
              color: "var(--text-secondary)",
              lineHeight: 1.7,
              maxWidth: "370px",
            }}
          >
            Enter your salon details. Get premium copy for every page section — instantly.
          </p>
        </div>

        {/* Feature chips */}
        <div className="flex flex-wrap items-center justify-center gap-2 animate-fade-up delay-200">
          {FEATURES.map((f) => (
            <span
              key={f.text}
              className="inline-flex items-center gap-1.5 px-3 py-1"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "100px",
                fontFamily: "var(--font-body)",
                fontSize: "0.78rem",
                color: "var(--text-secondary)",
              }}
            >
              <span style={{ color: "var(--rose)", fontSize: "0.65rem" }}>{f.icon}</span>
              {f.text}
            </span>
          ))}
        </div>

        {/* Form card with 3D tilt */}
        <div className="animate-fade-up delay-300">
          <TiltCard intensity={5}>
            <div className="glass-panel p-7 relative overflow-hidden">
              <div
                className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-96 h-40"
                style={{
                  background: "radial-gradient(ellipse, rgba(244,63,94,0.12) 0%, transparent 70%)",
                }}
              />
              <SalonForm onGenerate={handleGenerate} generating={phase === "generating"} />
            </div>
          </TiltCard>
        </div>

        {/* Error state */}
        {error && (
          <div
            className="animate-fade-up px-5 py-4 rounded-xl"
            style={{
              background: "rgba(244,63,94,0.06)",
              border: "1px solid rgba(244,63,94,0.2)",
            }}
          >
            <p
              className="font-body text-sm text-center"
              style={{ color: "rgba(244,63,94,0.9)", lineHeight: 1.6 }}
            >
              {error}
            </p>
          </div>
        )}

        {/* Ticker */}
        <div className="animate-fade-up delay-400">
          <div className="ticker-wrap py-4">
            <div className="ticker-track">
              {doubled.map((item, i) => (
                <div
                  key={i}
                  className="inline-flex items-center gap-2 mr-10 shrink-0"
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.68rem",
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: "var(--text-muted)",
                  }}
                >
                  <span style={{ color: "var(--rose)" }}>{item.icon}</span>
                  {item.label}
                  <span style={{ color: "rgba(255,255,255,0.08)", margin: "0 0.5rem" }}>·</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer trust */}
        <div className="text-center animate-fade-up delay-500">
          <p
            className="font-mono"
            style={{ fontSize: "0.65rem", letterSpacing: "0.14em", color: "var(--text-muted)" }}
          >
            NO SIGNUP · NO STORAGE · NO ADS
          </p>
        </div>
      </div>

      {/* ── Generating overlay ── */}
      {phase === "generating" && (
        <div className="relative z-10 w-full max-w-2xl mx-auto mt-20 px-0 pb-20">
          <div className="flex items-center gap-4 mb-12">
            <div
              className="h-px flex-1"
              style={{ background: "linear-gradient(90deg, transparent, rgba(244,63,94,0.25), transparent)" }}
            />
            <span
              className="font-mono"
              style={{ fontSize: "0.6rem", letterSpacing: "0.2em", color: "var(--text-muted)" }}
            >
              GENERATING
            </span>
            <div
              className="h-px flex-1"
              style={{ background: "linear-gradient(90deg, transparent, rgba(139,92,246,0.25), transparent)" }}
            />
          </div>
          <GeneratingState />
        </div>
      )}
    </>
  );
}
