"use client";

import { HeroOutput } from "@/lib/types";
import { CopyButton } from "@/components/ui/CopyButton";
import { Sparkles } from "lucide-react";

export function HeroSection({ data }: { data: HeroOutput }) {
  const text = `Headline: ${data.headline}\nSubheadline: ${data.subheadline}\nTagline: ${data.tagline}`;

  return (
    <div className="glass-card p-6 space-y-5 animate-fade-up">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div
            className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0"
            style={{ background: "rgba(244,63,94,0.12)", border: "1px solid rgba(244,63,94,0.2)" }}
          >
            <Sparkles size={12} style={{ color: "var(--rose)" }} />
          </div>
          <span className="section-badge">Hero Section</span>
        </div>
        <CopyButton text={text} />
      </div>

      <div
        className="h-px w-full"
        style={{ background: "linear-gradient(90deg, rgba(244,63,94,0.3), rgba(139,92,246,0.3), transparent)" }}
      />

      <div className="space-y-4 py-2">
        <h2
          className="font-display gradient-text leading-tight"
          style={{ fontSize: "clamp(1.6rem, 4vw, 2.25rem)", fontWeight: 700 }}
        >
          {data.headline}
        </h2>
        <p
          className="font-body"
          style={{ fontSize: "1rem", color: "var(--text-secondary)", lineHeight: 1.8 }}
        >
          {data.subheadline}
        </p>
        <div className="inline-flex items-center gap-2">
          <span style={{ color: "var(--rose)", fontSize: "0.5rem" }}>◈</span>
          <p
            className="font-body font-medium"
            style={{ fontSize: "0.875rem", color: "var(--rose)", letterSpacing: "0.04em" }}
          >
            {data.tagline}
          </p>
        </div>
      </div>

      <div
        className="grid grid-cols-3 gap-4 pt-3"
        style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
      >
        {[
          { k: "Headline", v: data.headline },
          { k: "Subheadline", v: data.subheadline },
          { k: "Tagline", v: data.tagline },
        ].map(({ k, v }) => (
          <div key={k}>
            <p className="label-ui mb-1.5">{k}</p>
            <p className="font-body text-xs" style={{ color: "var(--text-muted)", lineHeight: 1.55 }}>{v}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
