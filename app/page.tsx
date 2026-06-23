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
          width: 700, height: 700,
          background: "rgba(212,175,55,0.05)",
          top: "-18%", left: "-15%",
          borderRadius: "50%",
          filter: "blur(120px)",
          animation: "glow-breathe 11s ease-in-out infinite",
        }}
      />
      <div
        className="pointer-events-none fixed z-0"
        style={{
          width: 560, height: 560,
          background: "rgba(212,175,55,0.04)",
          top: "5%", right: "-16%",
          borderRadius: "50%",
          filter: "blur(110px)",
          animation: "glow-breathe 14s ease-in-out infinite 3s",
        }}
      />
      <div
        className="pointer-events-none fixed z-0"
        style={{
          width: 400, height: 400,
          background: "rgba(245,231,161,0.025)",
          bottom: "-10%", left: "38%",
          borderRadius: "50%",
          filter: "blur(90px)",
          animation: "glow-breathe 17s ease-in-out infinite 6s",
        }}
      />

      <HomePageContent />

    </main>
  );
}
