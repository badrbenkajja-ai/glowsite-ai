"use client";

import { FAQItem } from "@/lib/types";
import { CopyButton } from "@/components/ui/CopyButton";
import { MessageCircle } from "lucide-react";
import { useState } from "react";

export function FAQSection({ data }: { data: FAQItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const text = data.map((f) => `Q: ${f.question}\nA: ${f.answer}`).join("\n\n");

  return (
    <div className="glass-card p-6 space-y-5 animate-fade-up delay-300">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div
            className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0"
            style={{ background: "rgba(99,102,241,0.12)", border: "1px solid rgba(99,102,241,0.22)" }}
          >
            <MessageCircle size={12} style={{ color: "var(--indigo)" }} />
          </div>
          <span className="section-badge">FAQ</span>
        </div>
        <CopyButton text={text} />
      </div>

      <div
        className="h-px w-full"
        style={{ background: "linear-gradient(90deg, rgba(244,63,94,0.3), rgba(139,92,246,0.3), transparent)" }}
      />

      <div className="space-y-2">
        {data.map((item, i) => {
          const isOpen = openIndex === i;
          return (
            <div
              key={i}
              className="rounded-xl overflow-hidden transition-all duration-250"
              style={{
                border: isOpen ? "1px solid rgba(244,63,94,0.25)" : "1px solid rgba(255,255,255,0.06)",
                background: isOpen ? "rgba(244,63,94,0.04)" : "rgba(255,255,255,0.025)",
              }}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : i)}
                className="w-full flex items-center justify-between p-4 text-left"
              >
                <span
                  className="font-body font-medium pr-4 text-sm"
                  style={{ color: isOpen ? "var(--text-primary)" : "var(--text-secondary)", lineHeight: 1.5 }}
                >
                  {item.question}
                </span>
                <span
                  className="font-mono shrink-0 text-lg leading-none transition-transform duration-250"
                  style={{ color: isOpen ? "var(--rose)" : "var(--text-muted)", transform: isOpen ? "rotate(45deg)" : "none" }}
                >
                  +
                </span>
              </button>

              {isOpen && (
                <div className="px-4 pb-4" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                  <p
                    className="font-body text-sm pt-3"
                    style={{ color: "var(--text-muted)", lineHeight: 1.75 }}
                  >
                    {item.answer}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
