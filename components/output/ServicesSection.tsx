"use client";

import { ServiceItem } from "@/lib/types";
import { CopyButton } from "@/components/ui/CopyButton";
import { Scissors } from "lucide-react";

export function ServicesSection({ data }: { data: ServiceItem[] }) {
  const text = data.map((s) => `${s.name}\n${s.description}`).join("\n\n");

  return (
    <div className="glass-card p-6 space-y-5 animate-fade-up delay-200">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div
            className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0"
            style={{ background: "rgba(244,63,94,0.12)", border: "1px solid rgba(244,63,94,0.2)" }}
          >
            <Scissors size={12} style={{ color: "var(--rose)" }} />
          </div>
          <span className="section-badge">Services</span>
        </div>
        <CopyButton text={text} />
      </div>

      <div
        className="h-px w-full"
        style={{ background: "linear-gradient(90deg, rgba(244,63,94,0.3), rgba(139,92,246,0.3), transparent)" }}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {data.map((service, i) => (
          <div
            key={i}
            className="p-4 rounded-xl space-y-2 transition-all duration-250"
            style={{
              background: "rgba(255,255,255,0.025)",
              border: "1px solid rgba(255,255,255,0.06)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(244,63,94,0.22)";
              (e.currentTarget as HTMLDivElement).style.background = "rgba(244,63,94,0.04)";
              (e.currentTarget as HTMLDivElement).style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.06)";
              (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.025)";
              (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
            }}
          >
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs" style={{ color: "var(--rose)", opacity: 0.7 }}>◈</span>
              <h3
                className="font-body font-semibold text-sm"
                style={{ color: "var(--text-primary)", letterSpacing: "0.01em" }}
              >
                {service.name}
              </h3>
            </div>
            <p
              className="font-body text-sm"
              style={{ color: "var(--text-muted)", lineHeight: 1.65 }}
            >
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
