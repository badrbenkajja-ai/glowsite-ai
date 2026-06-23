"use client";

import { useEffect, useState } from "react";

const STEPS = [
  { icon: "◈", text: "Analyzing your business profile…" },
  { icon: "✦", text: "Crafting your headline & story…" },
  { icon: "◉", text: "Writing services & testimonials…" },
  { icon: "◇", text: "Polishing SEO & final copy…" },
];

export function GeneratingState() {
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const stepInterval = setInterval(() => {
      setStep((s) => Math.min(s + 1, STEPS.length - 1));
    }, 420);

    const progressInterval = setInterval(() => {
      setProgress((p) => {
        if (p >= 95) return p;
        const increment = p < 60 ? 3 : p < 80 ? 1.5 : 0.5;
        return Math.min(p + increment, 95);
      });
    }, 40);

    return () => {
      clearInterval(stepInterval);
      clearInterval(progressInterval);
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center py-16 space-y-8 animate-fade-in">

      {/* Animated ring */}
      <div className="relative w-20 h-20 flex items-center justify-center">
        {/* Outer glow */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(212,175,55,0.12) 0%, transparent 70%)",
            animation: "glow-breathe 2s ease-in-out infinite",
          }}
        />
        {/* Spinning ring */}
        <svg
          className="absolute inset-0 w-full h-full"
          style={{ animation: "spin-slow 1.4s linear infinite" }}
          viewBox="0 0 80 80"
        >
          <circle
            cx="40" cy="40" r="34"
            fill="none"
            strokeWidth="2"
            stroke="url(#ringGrad)"
            strokeLinecap="round"
            strokeDasharray="70 145"
          />
          <defs>
            <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#B8941F" />
              <stop offset="100%" stopColor="#F5E7A1" />
            </linearGradient>
          </defs>
        </svg>
        {/* Center icon */}
        <span
          className="font-mono relative"
          style={{ color: "#D4AF37", fontSize: "1.25rem", zIndex: 1 }}
        >
          {STEPS[step]?.icon}
        </span>
      </div>

      {/* Step text */}
      <div className="text-center space-y-2">
        <p
          key={step}
          className="font-body animate-fade-in"
          style={{ fontSize: "0.9375rem", color: "var(--text-secondary)", fontWeight: 500 }}
        >
          {STEPS[step]?.text}
        </p>
        <p
          className="font-mono"
          style={{ fontSize: "0.6rem", letterSpacing: "0.18em", color: "var(--text-muted)" }}
        >
          GENERATING YOUR COPY
        </p>
      </div>

      {/* Progress bar */}
      <div className="w-full max-w-xs space-y-2">
        <div
          className="w-full h-0.5 rounded-full overflow-hidden"
          style={{ background: "rgba(255,255,255,0.06)" }}
        >
          <div
            className="h-full rounded-full transition-all duration-200"
            style={{
              width: `${progress}%`,
              background: "linear-gradient(90deg, #B8941F, #D4AF37, #F5E7A1)",
              boxShadow: "0 0 10px rgba(212,175,55,0.4)",
            }}
          />
        </div>
        <div className="flex justify-between">
          {STEPS.map((s, i) => (
            <div
              key={i}
              className="w-1.5 h-1.5 rounded-full transition-all duration-300"
              style={{
                background: i <= step ? "#D4AF37" : "rgba(255,255,255,0.08)",
                boxShadow: i === step ? "0 0 8px rgba(212,175,55,0.6)" : "none",
              }}
            />
          ))}
        </div>
      </div>

    </div>
  );
}
