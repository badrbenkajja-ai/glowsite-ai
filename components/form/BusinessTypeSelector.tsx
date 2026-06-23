"use client";

import { BusinessType } from "@/lib/types";

interface BizOption {
  value: BusinessType;
  label: string;
  sub: string;
  glyph: string;
  color: string;
  glow: string;
}

const TYPES: BizOption[] = [
  { value: "salon",         label: "Salon",         sub: "Hair · Beauty",     glyph: "✦", color: "#D4AF37", glow: "rgba(212,175,55,0.16)"  },
  { value: "spa",           label: "Spa",            sub: "Wellness · Relax",  glyph: "◈", color: "#10B981", glow: "rgba(16,185,129,0.16)"  },
  { value: "barbershop",    label: "Barbershop",     sub: "Cuts · Grooming",   glyph: "◉", color: "#3B82F6", glow: "rgba(59,130,246,0.16)"  },
  { value: "beauty-clinic", label: "Beauty Clinic",  sub: "Skin · Treatments", glyph: "◇", color: "#94A3B8", glow: "rgba(148,163,184,0.16)" },
  { value: "nail-studio",   label: "Nail Studio",    sub: "Nails · Art",       glyph: "✧", color: "#C9A96E", glow: "rgba(201,169,110,0.16)" },
];

interface Props {
  value: BusinessType;
  onChange: (type: BusinessType) => void;
  disabled?: boolean;
}

export function BusinessTypeSelector({ value, onChange, disabled }: Props) {
  return (
    <div className="space-y-2">
      <label className="label-ui block">Business Type</label>
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {TYPES.map((type, idx) => {
          const selected = value === type.value;
          const isLast = idx === TYPES.length - 1;
          return (
            <button
              key={type.value}
              type="button"
              onClick={() => !disabled && onChange(type.value)}
              disabled={disabled}
              className={`relative text-left p-3.5 rounded-xl transition-all duration-250${isLast ? " col-span-2 sm:col-span-1" : ""}`}
              style={{
                background: selected
                  ? `linear-gradient(135deg, ${type.glow} 0%, rgba(0,0,0,0) 80%), rgba(255,255,255,0.04)`
                  : "rgba(255,255,255,0.03)",
                border: selected
                  ? `1px solid ${type.color}44`
                  : "1px solid rgba(255,255,255,0.07)",
                boxShadow: selected
                  ? `0 0 24px ${type.glow}, inset 0 0 16px ${type.glow}`
                  : "none",
                transform: selected ? "scale(1.01)" : "scale(1)",
              }}
            >
              <div className="flex items-center gap-2 mb-1">
                <span
                  className="font-mono text-sm transition-all duration-200"
                  style={{
                    color: selected ? type.color : "rgba(255,255,255,0.2)",
                    filter: selected ? `drop-shadow(0 0 5px ${type.color})` : "none",
                  }}
                >
                  {type.glyph}
                </span>
                <span
                  className="font-body font-semibold"
                  style={{
                    fontSize: "0.78rem",
                    color: selected ? "var(--text-primary)" : "rgba(255,255,255,0.45)",
                    letterSpacing: "0.01em",
                  }}
                >
                  {type.label}
                </span>
              </div>
              <p
                className="font-mono"
                style={{
                  fontSize: "0.55rem",
                  letterSpacing: "0.1em",
                  color: selected ? `${type.color}BB` : "rgba(255,255,255,0.18)",
                }}
              >
                {type.sub}
              </p>
              {selected && (
                <span
                  className="absolute top-2.5 right-2.5 w-1.5 h-1.5 rounded-full"
                  style={{ background: type.color, boxShadow: `0 0 6px ${type.color}` }}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
