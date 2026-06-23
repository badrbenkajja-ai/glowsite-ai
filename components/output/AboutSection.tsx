"use client";

import { CopyButton } from "@/components/ui/CopyButton";
import { Info } from "lucide-react";

export function AboutSection({ data }: { data: string }) {
  return (
    <div className="glass-card p-6 space-y-5 animate-fade-up delay-100">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div
            className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0"
            style={{ background: "rgba(139,92,246,0.12)", border: "1px solid rgba(139,92,246,0.22)" }}
          >
            <Info size={12} style={{ color: "var(--violet)" }} />
          </div>
          <span className="section-badge">About</span>
        </div>
        <CopyButton text={data} />
      </div>

      <div
        className="h-px w-full"
        style={{ background: "linear-gradient(90deg, rgba(244,63,94,0.3), rgba(139,92,246,0.3), transparent)" }}
      />

      <p
        className="font-display"
        style={{
          fontSize: "1.125rem",
          color: "var(--text-secondary)",
          lineHeight: 1.95,
          fontStyle: "italic",
          fontWeight: 400,
        }}
      >
        &ldquo;{data}&rdquo;
      </p>
    </div>
  );
}
