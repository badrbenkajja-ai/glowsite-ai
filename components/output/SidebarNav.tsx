"use client";

import { useEffect, useState } from "react";
import {
  Sparkles,
  Info,
  Scissors,
  Star,
  MessageCircle,
  Zap,
  Search,
  CheckCircle2,
} from "lucide-react";

const SECTIONS = [
  { id: "hero",         label: "Hero",         icon: Sparkles },
  { id: "about",        label: "About",        icon: Info },
  { id: "services",     label: "Services",     icon: Scissors },
  { id: "testimonials", label: "Reviews",      icon: Star },
  { id: "faq",          label: "FAQ",          icon: MessageCircle },
  { id: "cta",          label: "Call to Action", icon: Zap },
  { id: "seo",          label: "SEO Meta",     icon: Search },
];

export function SidebarNav() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          const topmost = visible.reduce((a, b) =>
            a.boundingClientRect.top < b.boundingClientRect.top ? a : b
          );
          setActive(topmost.target.id);
        }
      },
      { rootMargin: "-10% 0px -78% 0px", threshold: 0 }
    );

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const activeIndex = SECTIONS.findIndex((s) => s.id === active);
  const progress = activeIndex >= 0 ? ((activeIndex + 1) / SECTIONS.length) * 100 : 0;

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav className="hidden lg:flex flex-col gap-0.5 w-44 flex-shrink-0 sticky top-8 self-start">

      {/* Progress header */}
      <div className="mb-4 px-1">
        <div className="flex items-center justify-between mb-2.5">
          <span
            className="font-mono"
            style={{ fontSize: "0.55rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--text-muted)" }}
          >
            Sections
          </span>
          <span
            className="font-mono"
            style={{ fontSize: "0.55rem", letterSpacing: "0.12em", color: "var(--rose)" }}
          >
            {activeIndex + 1} / {SECTIONS.length}
          </span>
        </div>
        <div className="h-0.5 w-full rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
          <div
            className="h-full rounded-full"
            style={{
              width: `${progress}%`,
              background: "linear-gradient(90deg, var(--rose), var(--violet))",
              transition: "width 0.6s cubic-bezier(0.23,1,0.32,1)",
            }}
          />
        </div>
      </div>

      {/* Nav items */}
      {SECTIONS.map(({ id, label, icon: Icon }, i) => {
        const isActive = active === id;
        const isPast = i < activeIndex;

        return (
          <button
            key={id}
            onClick={() => scrollTo(id)}
            className="flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-left transition-all duration-200"
            style={{
              background: isActive ? "rgba(244,63,94,0.08)" : "transparent",
              border: isActive ? "1px solid rgba(244,63,94,0.18)" : "1px solid transparent",
            }}
          >
            <div
              className="w-5 h-5 flex items-center justify-center rounded-md flex-shrink-0 transition-all duration-200"
              style={{
                background: isActive
                  ? "rgba(244,63,94,0.18)"
                  : isPast
                    ? "rgba(139,92,246,0.1)"
                    : "rgba(255,255,255,0.04)",
                border: isActive
                  ? "1px solid rgba(244,63,94,0.3)"
                  : isPast
                    ? "1px solid rgba(139,92,246,0.2)"
                    : "1px solid rgba(255,255,255,0.06)",
              }}
            >
              {isPast ? (
                <CheckCircle2 size={10} style={{ color: "var(--violet)" }} />
              ) : (
                <Icon size={10} style={{ color: isActive ? "var(--rose)" : "var(--text-muted)" }} />
              )}
            </div>

            <span
              className="font-mono truncate transition-colors duration-200"
              style={{
                fontSize: "0.58rem",
                letterSpacing: "0.06em",
                color: isActive ? "var(--text-primary)" : "var(--text-muted)",
              }}
            >
              {label}
            </span>

            {isActive && (
              <div
                className="ml-auto w-1 h-1 rounded-full flex-shrink-0"
                style={{ background: "var(--rose)" }}
              />
            )}
          </button>
        );
      })}

      {/* Footer decoration */}
      <div className="mt-5 px-1 space-y-2.5">
        <div
          className="h-px w-full"
          style={{ background: "linear-gradient(90deg, rgba(244,63,94,0.2), rgba(139,92,246,0.2), transparent)" }}
        />
        <p
          className="font-mono"
          style={{ fontSize: "0.5rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--text-muted)", opacity: 0.4 }}
        >
          GlowSite AI
        </p>
      </div>

    </nav>
  );
}
