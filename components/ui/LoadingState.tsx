"use client";

import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";

const STAGES = [
  "Analyzing your salon's identity...",
  "Crafting hero copy...",
  "Writing about section...",
  "Building service listings...",
  "Generating testimonials...",
  "Creating FAQ answers...",
  "Optimizing for SEO...",
];

const SKELETON_SECTIONS = [
  { label: "Hero Section",   h: "h-28" },
  { label: "About",          h: "h-14" },
  { label: "Services",       h: "h-40" },
  { label: "Testimonials",   h: "h-32" },
  { label: "FAQ",            h: "h-44" },
  { label: "Call to Action", h: "h-20" },
  { label: "SEO Metadata",   h: "h-24" },
];

export function LoadingState() {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setStage((s) => (s + 1) % STAGES.length), 1500);
    return () => clearInterval(id);
  }, []);

  const progress = ((stage + 1) / STAGES.length) * 100;

  return (
    <div className="space-y-4">

      {/* Generating indicator card */}
      <div
        className="glass-card p-5 animate-fade-in"
        style={{ borderColor: "rgba(244,63,94,0.18)" }}
      >
        <div className="flex items-center gap-4">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{
              background: "linear-gradient(135deg, rgba(244,63,94,0.18), rgba(139,92,246,0.18))",
              border: "1px solid rgba(244,63,94,0.25)",
            }}
          >
            <Sparkles
              size={17}
              style={{ color: "var(--rose)", animation: "spin-slow 3s linear infinite" }}
            />
          </div>

          <div className="flex-1 min-w-0">
            <p
              className="font-mono truncate"
              style={{
                fontSize: "0.7rem",
                letterSpacing: "0.06em",
                color: "var(--text-secondary)",
                transition: "all 0.6s ease",
              }}
            >
              {STAGES[stage]}
            </p>
            <div
              className="mt-2.5 h-0.5 w-full rounded-full overflow-hidden"
              style={{ background: "rgba(255,255,255,0.06)" }}
            >
              <div
                className="h-full rounded-full"
                style={{
                  width: `${progress}%`,
                  background: "linear-gradient(90deg, var(--rose), var(--violet))",
                  transition: "width 1.3s cubic-bezier(0.23,1,0.32,1)",
                }}
              />
            </div>
          </div>

          <span
            className="font-mono flex-shrink-0"
            style={{ fontSize: "0.6rem", letterSpacing: "0.1em", color: "var(--text-muted)" }}
          >
            {stage + 1}/{STAGES.length}
          </span>
        </div>

        {/* Ambient glow */}
        <div
          className="pointer-events-none absolute inset-0 rounded-[14px]"
          style={{
            background: "radial-gradient(ellipse 60% 80% at 0% 50%, rgba(244,63,94,0.04) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Section skeletons */}
      {SKELETON_SECTIONS.map((s, i) => (
        <div
          key={i}
          className="glass-card p-5 space-y-4 relative"
          style={{
            opacity: 0,
            animation: `fade-up 0.5s cubic-bezier(0.23,1,0.32,1) ${i * 70}ms both`,
          }}
        >
          <div className="flex items-center gap-2.5">
            <div className="skeleton w-6 h-6 rounded-lg" />
            <div
              className="skeleton h-2 rounded-full"
              style={{ width: `${60 + (i % 3) * 20}px` }}
            />
            <div className="ml-auto skeleton h-7 w-14 rounded-lg" />
          </div>
          <div className="skeleton h-px w-full rounded-full" />
          <div className={`skeleton ${s.h} w-full rounded-xl`} />
        </div>
      ))}
    </div>
  );
}
