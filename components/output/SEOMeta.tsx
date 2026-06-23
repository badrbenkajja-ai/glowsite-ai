"use client";

import { SEOOutput } from "@/lib/types";
import { CopyButton } from "@/components/ui/CopyButton";
import { Search } from "lucide-react";

export function SEOMeta({ data }: { data: SEOOutput }) {
  const text = `Title: ${data.title}\n\nDescription: ${data.description}`;
  const titleOk = data.title.length <= 60;
  const descOk  = data.description.length <= 155;

  return (
    <div className="glass-card p-6 space-y-5 animate-fade-up delay-500">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div
            className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0"
            style={{ background: "rgba(139,92,246,0.12)", border: "1px solid rgba(139,92,246,0.22)" }}
          >
            <Search size={12} style={{ color: "var(--violet)" }} />
          </div>
          <span className="section-badge">SEO Metadata</span>
        </div>
        <CopyButton text={text} />
      </div>

      <div
        className="h-px w-full"
        style={{ background: "linear-gradient(90deg, rgba(244,63,94,0.3), rgba(139,92,246,0.3), transparent)" }}
      />

      <div className="space-y-4">
        {/* Title */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="label-ui">Meta Title</span>
            <span
              className="font-mono text-xs"
              style={{ letterSpacing: "0.1em", color: titleOk ? "var(--text-muted)" : "rgba(251,191,36,0.8)" }}
            >
              {data.title.length} / 60
            </span>
          </div>
          <div
            className="px-4 py-3 rounded-xl font-body"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: `1px solid ${titleOk ? "rgba(255,255,255,0.07)" : "rgba(251,191,36,0.2)"}`,
              fontSize: "0.9375rem",
              color: "var(--text-primary)",
              lineHeight: 1.5,
            }}
          >
            {data.title}
          </div>
          {!titleOk && (
            <p className="font-mono text-xs" style={{ color: "rgba(251,191,36,0.7)", letterSpacing: "0.08em" }}>
              ⚠ Exceeds 60 chars — consider shortening
            </p>
          )}
        </div>

        {/* Description */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="label-ui">Meta Description</span>
            <span
              className="font-mono text-xs"
              style={{ letterSpacing: "0.1em", color: descOk ? "var(--text-muted)" : "rgba(251,191,36,0.8)" }}
            >
              {data.description.length} / 155
            </span>
          </div>
          <div
            className="px-4 py-3 rounded-xl font-body"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: `1px solid ${descOk ? "rgba(255,255,255,0.07)" : "rgba(251,191,36,0.2)"}`,
              fontSize: "0.875rem",
              color: "var(--text-secondary)",
              lineHeight: 1.65,
            }}
          >
            {data.description}
          </div>
          {!descOk && (
            <p className="font-mono text-xs" style={{ color: "rgba(251,191,36,0.7)", letterSpacing: "0.08em" }}>
              ⚠ Exceeds 155 chars — consider shortening
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
