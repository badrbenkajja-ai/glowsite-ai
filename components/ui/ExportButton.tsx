"use client";

import { useState } from "react";
import { GeneratedOutput } from "@/lib/types";

function buildExportText(output: GeneratedOutput): string {
  const L: string[] = [];
  const rule = "━".repeat(40);

  L.push(`${rule}\n  HERO\n${rule}`);
  L.push(`Headline:     ${output.hero.headline}`);
  L.push(`Subheadline:  ${output.hero.subheadline}`);
  L.push(`Tagline:      ${output.hero.tagline}\n`);

  L.push(`${rule}\n  ABOUT\n${rule}`);
  L.push(`${output.about}\n`);

  L.push(`${rule}\n  SERVICES\n${rule}`);
  output.services.forEach((s) => { L.push(`◈ ${s.name}`); L.push(`  ${s.description}\n`); });

  L.push(`${rule}\n  TESTIMONIALS\n${rule}`);
  output.testimonials.forEach((t) => { L.push(`"${t.quote}"`); L.push(`   — ${t.author}\n`); });

  L.push(`${rule}\n  FAQ\n${rule}`);
  output.faq.forEach((f) => { L.push(`Q  ${f.question}`); L.push(`A  ${f.answer}\n`); });

  L.push(`${rule}\n  CALL TO ACTION\n${rule}`);
  L.push(`Headline: ${output.cta.headline}`);
  L.push(`Button:   ${output.cta.buttonText}\n`);

  L.push(`${rule}\n  SEO\n${rule}`);
  L.push(`Title:        ${output.seo.title}`);
  L.push(`Description:  ${output.seo.description}`);

  return L.join("\n");
}

interface ExportButtonProps {
  output: GeneratedOutput;
  salonName: string;
}

export function ExportButton({ output, salonName }: ExportButtonProps) {
  const [copied, setCopied] = useState(false);
  const text = buildExportText(output);

  async function handleCopyAll() {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  }

  function handleDownload() {
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${salonName.toLowerCase().replace(/\s+/g, "-")}-copy.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={handleCopyAll}
        className="btn-ghost px-4 py-2 rounded-lg"
        style={
          copied
            ? {
                color: "rgba(134,239,172,0.9)",
                borderColor: "rgba(134,239,172,0.25)",
                background: "rgba(134,239,172,0.06)",
              }
            : undefined
        }
      >
        {copied ? "✓ All Copied" : "Copy All"}
      </button>
      <button
        type="button"
        onClick={handleDownload}
        className="btn-primary px-4 py-2 rounded-lg"
        style={{ fontSize: "0.7rem", letterSpacing: "0.16em" }}
      >
        ↓ Export
      </button>
    </div>
  );
}
