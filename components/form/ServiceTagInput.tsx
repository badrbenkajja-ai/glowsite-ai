"use client";

import { useState, KeyboardEvent } from "react";

interface ServiceTagInputProps {
  services: string[];
  onChange: (services: string[]) => void;
  disabled?: boolean;
  placeholder?: string;
}

export function ServiceTagInput({ services, onChange, disabled, placeholder = "Balayage, Haircut, Color, Facial…" }: ServiceTagInputProps) {
  const [inputValue, setInputValue] = useState("");
  const [focused, setFocused] = useState(false);

  function addService(value: string) {
    const trimmed = value.trim();
    if (trimmed && !services.includes(trimmed)) {
      onChange([...services, trimmed]);
    }
    setInputValue("");
  }

  function removeService(service: string) {
    onChange(services.filter((s) => s !== service));
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addService(inputValue);
    } else if (e.key === "Backspace" && !inputValue && services.length > 0) {
      onChange(services.slice(0, -1));
    }
  }

  return (
    <div className="space-y-2">
      <label className="label-ui block">
        Services
        <span
          className="ml-2 normal-case"
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "0.7rem",
            letterSpacing: "0.01em",
            color: "var(--text-muted)",
            textTransform: "none",
          }}
        >
          — Enter or comma to add
        </span>
      </label>

      <div
        className="flex flex-wrap gap-2 p-3 min-h-12 rounded-md transition-all duration-200"
        style={{
          background: focused ? "rgba(212,175,55,0.04)" : "rgba(255,255,255,0.03)",
          border: `1px solid ${focused ? "rgba(212,175,55,0.35)" : "#262626"}`,
          boxShadow: focused
            ? "0 0 0 3px rgba(212,175,55,0.08), 0 0 20px rgba(212,175,55,0.05)"
            : "none",
        }}
      >
        {services.map((service) => (
          <span
            key={service}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 animate-scale-in"
            style={{
              background: "rgba(212,175,55,0.1)",
              border: "1px solid rgba(212,175,55,0.25)",
              borderRadius: "6px",
              fontFamily: "var(--font-body)",
              fontSize: "0.78rem",
              fontWeight: 500,
              color: "#D4AF37",
              transition: "all 0.15s ease",
            }}
          >
            {service}
            <button
              type="button"
              onClick={() => removeService(service)}
              className="opacity-50 hover:opacity-100 transition-opacity leading-none"
              aria-label={`Remove ${service}`}
              style={{ fontSize: "0.9rem" }}
            >
              ×
            </button>
          </span>
        ))}
        <input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => setFocused(true)}
          onBlur={() => { setFocused(false); addService(inputValue); }}
          placeholder={services.length === 0 ? placeholder : "Add more…"}
          className="flex-1 min-w-28 bg-transparent border-0 outline-none font-body"
          disabled={disabled}
          style={{
            color: "var(--text-primary)",
            fontSize: "0.9375rem",
            opacity: disabled ? 0.5 : 1,
          }}
        />
      </div>
      {services.length === 0 && (
        <p
          className="font-mono"
          style={{ fontSize: "0.6rem", letterSpacing: "0.12em", color: "rgba(161,161,170,0.6)" }}
        >
          Add at least one service to continue
        </p>
      )}
    </div>
  );
}
