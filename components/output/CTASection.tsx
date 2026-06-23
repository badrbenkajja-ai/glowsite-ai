"use client";

import { CTAOutput } from "@/lib/types";
import { CopyButton } from "@/components/ui/CopyButton";
import { Zap } from "lucide-react";

export function CTASection({ data }: { data: CTAOutput }) {
  const text = `${data.headline}\n\n${data.buttonText}`;

  return (
    <div className="glass-card p-6 space-y-5 animate-fade-up delay-400">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div
            className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0"
            style={{ background: "rgba(212,175,55,0.1)", border: "1px solid rgba(212,175,55,0.18)" }}
          >
            <Zap size={12} style={{ color: "#D4AF37" }} />
          </div>
          <span className="section-badge">Call to Action</span>
        </div>
        <CopyButton text={text} />
      </div>

      <div
        className="h-px w-full"
        style={{ background: "linear-gradient(90deg, rgba(212,175,55,0.22), rgba(184,148,31,0.1), transparent)" }}
      />

      {/* Preview */}
      <div
        className="relative flex flex-col items-center justify-center text-center py-12 px-6 rounded-xl overflow-hidden"
        style={{
          background: "linear-gradient(135deg, rgba(212,175,55,0.06) 0%, rgba(184,148,31,0.04) 60%, rgba(20,20,20,0) 100%)",
          border: "1px solid rgba(212,175,55,0.12)",
        }}
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(ellipse 60% 50% at 50% 100%, rgba(212,175,55,0.07) 0%, transparent 70%)" }}
        />
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full"
          style={{ border: "1px solid rgba(212,175,55,0.07)", animation: "glow-breathe 6s ease-in-out infinite" }}
        />

        <h3
          className="font-display relative mb-6"
          style={{
            fontSize: "clamp(1.2rem, 3vw, 1.75rem)",
            color: "var(--text-primary)",
            fontWeight: 600,
            fontStyle: "italic",
            lineHeight: 1.35,
            maxWidth: "340px",
          }}
        >
          {data.headline}
        </h3>

        <div className="btn-primary relative px-8 py-3 rounded-xl" style={{ fontSize: "0.875rem" }}>
          {data.buttonText}
        </div>
      </div>
    </div>
  );
}
