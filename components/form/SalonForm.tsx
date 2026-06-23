"use client";

import { useState } from "react";
import { ServiceTagInput } from "./ServiceTagInput";
import { StyleSelector } from "./StyleSelector";
import { BusinessTypeSelector } from "./BusinessTypeSelector";
import { SalonInput, SalonStyle, BusinessType } from "@/lib/types";

interface SalonFormProps {
  onGenerate: (input: SalonInput) => void;
  generating: boolean;
}

const NAME_LABEL: Record<BusinessType, string> = {
  "salon":         "Salon Name",
  "spa":           "Spa Name",
  "barbershop":    "Barbershop Name",
  "beauty-clinic": "Clinic Name",
  "nail-studio":   "Studio Name",
};

const SERVICE_PLACEHOLDER: Record<BusinessType, string> = {
  "salon":         "Balayage, Haircut, Color, Keratin…",
  "spa":           "Massage, Facial, Body Wrap, Sauna…",
  "barbershop":    "Fade, Beard Trim, Hot Shave, Lineup…",
  "beauty-clinic": "HydraFacial, Chemical Peel, Microneedling…",
  "nail-studio":   "Gel Manicure, Nail Art, Pedicure, Acrylic…",
};

export function SalonForm({ onGenerate, generating }: SalonFormProps) {
  const [form, setForm] = useState<SalonInput>({
    name: "",
    city: "",
    services: [],
    style: "luxury",
    businessType: "salon",
  });

  function setField<K extends keyof SalonInput>(key: K, value: SalonInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function isValid() {
    return form.name.trim() && form.city.trim() && form.services.length > 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValid() || generating) return;
    onGenerate(form);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">

      <BusinessTypeSelector
        value={form.businessType}
        onChange={(businessType) => setField("businessType", businessType)}
        disabled={generating}
      />

      {/* Name + City */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="label-ui block">{NAME_LABEL[form.businessType]}</label>
          <input
            value={form.name}
            onChange={(e) => setField("name", e.target.value)}
            placeholder="Velvet & Gold Studio"
            className="premium-input"
            disabled={generating}
            required
          />
        </div>
        <div className="space-y-2">
          <label className="label-ui block">City</label>
          <input
            value={form.city}
            onChange={(e) => setField("city", e.target.value)}
            placeholder="Miami, FL"
            className="premium-input"
            disabled={generating}
            required
          />
        </div>
      </div>

      <ServiceTagInput
        services={form.services}
        onChange={(services) => setField("services", services)}
        disabled={generating}
        placeholder={SERVICE_PLACEHOLDER[form.businessType]}
      />

      <StyleSelector
        value={form.style as SalonStyle}
        onChange={(style) => setField("style", style)}
        disabled={generating}
      />

      <button
        type="submit"
        disabled={generating || !isValid()}
        className="btn-primary w-full py-4 flex items-center justify-center gap-2.5"
      >
        {generating ? (
          <>
            <span
              className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white"
              style={{ animation: "spin-slow 0.8s linear infinite" }}
            />
            Crafting your copy…
          </>
        ) : (
          <>
            <span style={{ fontSize: "0.85rem" }}>✦</span>
            Generate Premium Copy
          </>
        )}
      </button>

    </form>
  );
}
