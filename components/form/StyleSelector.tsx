"use client";

import { SalonStyle } from "@/lib/types";

interface StyleOption {
  value: SalonStyle;
  label: string;
  sub: string;
  glyph: string;
  color: string;
  glow: string;
}

const STYLES: StyleOption[] = [
  {
    value: "luxury",
    label: "Luxury",
    sub: "Elevated · Aspirational",
    glyph: "◈",
    color: "#F59E0B",
    glow: "rgba(245,158,11,0.18)",
  },
  {
    value: "modern",
    label: "Modern",
    sub: "Clean · Forward-thinking",
    glyph: "◉",
    color: "#6366F1",
    glow: "rgba(99,102,241,0.18)",
  },
  {
    value: "boho",
    label: "Boho",
    sub: "Warm · Free-spirited",
    glyph: "◇",
    color: "#F43F5E",
    glow: "rgba(244,63,94,0.18)",
  },
  {
    value: "classic",
    label: "Classic",
    sub: "Timeless · Trustworthy",
    glyph: "✦",
    color: "#8B5CF6",
    glow: "rgba(139,92,246,0.18)",
  },
];

interface StyleSelectorProps {
  value: SalonStyle;
  onChange: (style: SalonStyle) => void;
  disabled?: boolean;
}

export function StyleSelector({ value, onChange, disabled }: StyleSelectorProps) {
  return (
    <div className="space-y-2">
      <label className="label-ui block">Brand Style</label>
      <div className="grid grid-cols-2 gap-2.5">
        {STYLES.map((style) => {
          const selected = value === style.value;
          return (
            <button
              key={style.value}
              type="button"
              onClick={() => !disabled && onChange(style.value)}
              disabled={disabled}
              className="relative text-left p-4 rounded-xl transition-all duration-250"
              style={{
                background: selected
                  ? `linear-gradient(135deg, ${style.glow} 0%, rgba(0,0,0,0) 80%), rgba(255,255,255,0.04)`
                  : "rgba(255,255,255,0.03)",
                border: selected
                  ? `1px solid ${style.color}44`
                  : "1px solid rgba(255,255,255,0.07)",
                boxShadow: selected
                  ? `0 0 30px ${style.glow}, inset 0 0 20px ${style.glow}`
                  : "none",
                transform: selected ? "scale(1.01)" : "scale(1)",
              }}
            >
              {/* Glyph + label */}
              <div className="flex items-center gap-2 mb-1.5">
                <span
                  className="font-mono text-base transition-all duration-200"
                  style={{
                    color: selected ? style.color : "rgba(255,255,255,0.2)",
                    filter: selected ? `drop-shadow(0 0 6px ${style.color})` : "none",
                  }}
                >
                  {style.glyph}
                </span>
                <span
                  className="font-body font-semibold text-sm"
                  style={{
                    color: selected ? "var(--text-primary)" : "rgba(255,255,255,0.45)",
                    letterSpacing: "0.01em",
                  }}
                >
                  {style.label}
                </span>
              </div>

              {/* Descriptor */}
              <p
                className="font-mono"
                style={{
                  fontSize: "0.58rem",
                  letterSpacing: "0.1em",
                  color: selected ? `${style.color}BB` : "rgba(255,255,255,0.18)",
                }}
              >
                {style.sub}
              </p>

              {/* Active dot */}
              {selected && (
                <span
                  className="absolute top-3 right-3 w-1.5 h-1.5 rounded-full"
                  style={{
                    background: style.color,
                    boxShadow: `0 0 8px ${style.color}`,
                  }}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
