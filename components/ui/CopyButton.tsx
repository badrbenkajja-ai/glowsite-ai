"use client";

import { useState } from "react";

interface CopyButtonProps {
  text: string;
  label?: string;
}

export function CopyButton({ text, label }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="btn-ghost inline-flex items-center gap-1.5 px-3 py-1.5 transition-all duration-200"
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
      <span style={{ fontSize: "0.65rem" }}>{copied ? "✓" : "⌘"}</span>
      {copied ? "Copied" : (label ?? "Copy")}
    </button>
  );
}
