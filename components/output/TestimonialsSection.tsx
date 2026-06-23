"use client";

import { Testimonial } from "@/lib/types";
import { CopyButton } from "@/components/ui/CopyButton";
import { Star } from "lucide-react";

export function TestimonialsSection({ data }: { data: Testimonial[] }) {
  const text = data.map((t) => `"${t.quote}"\n— ${t.author}`).join("\n\n");

  return (
    <div className="glass-card p-6 space-y-5 animate-fade-up delay-300">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div
            className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0"
            style={{ background: "rgba(245,158,11,0.12)", border: "1px solid rgba(245,158,11,0.22)" }}
          >
            <Star size={12} style={{ color: "var(--amber)" }} />
          </div>
          <span className="section-badge">Testimonials</span>
        </div>
        <CopyButton text={text} />
      </div>

      <div
        className="h-px w-full"
        style={{ background: "linear-gradient(90deg, rgba(244,63,94,0.3), rgba(139,92,246,0.3), transparent)" }}
      />

      <div className="space-y-3">
        {data.map((t, i) => (
          <div
            key={i}
            className="relative px-5 py-4 rounded-xl overflow-hidden"
            style={{
              background: "rgba(255,255,255,0.025)",
              border: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            <div
              className="absolute left-0 top-3 bottom-3 w-0.5 rounded-full"
              style={{ background: "linear-gradient(180deg, var(--rose), var(--violet))", opacity: 0.6 }}
            />
            <p
              className="font-display mb-3"
              style={{
                fontSize: "1rem",
                color: "var(--text-secondary)",
                lineHeight: 1.8,
                fontStyle: "italic",
                fontWeight: 400,
              }}
            >
              &ldquo;{t.quote}&rdquo;
            </p>
            <p
              className="font-mono gradient-accent"
              style={{ fontSize: "0.65rem", letterSpacing: "0.14em" }}
            >
              — {t.author}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
