import { HomePageContent } from "@/components/HomePageContent";

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden flex flex-col items-center px-5 py-16">

      {/* ── Backgrounds ── */}
      <div className="aurora-bg fixed inset-0 z-0" />
      <div className="grid-bg fixed inset-0 z-0 opacity-60" />

      {/* ── Animated orbs ── */}
      <div
        className="pointer-events-none fixed z-0"
        style={{
          width: 640, height: 640,
          background: "rgba(139,92,246,0.13)",
          top: "-15%", left: "-12%",
          borderRadius: "50%",
          filter: "blur(100px)",
          animation: "glow-breathe 9s ease-in-out infinite",
        }}
      />
      <div
        className="pointer-events-none fixed z-0"
        style={{
          width: 520, height: 520,
          background: "rgba(244,63,94,0.1)",
          top: "5%", right: "-14%",
          borderRadius: "50%",
          filter: "blur(100px)",
          animation: "glow-breathe 12s ease-in-out infinite 2s",
        }}
      />
      <div
        className="pointer-events-none fixed z-0"
        style={{
          width: 380, height: 380,
          background: "rgba(236,72,153,0.08)",
          bottom: "-8%", left: "35%",
          borderRadius: "50%",
          filter: "blur(80px)",
          animation: "glow-breathe 15s ease-in-out infinite 5s",
        }}
      />

      <HomePageContent />

    </main>
  );
}
