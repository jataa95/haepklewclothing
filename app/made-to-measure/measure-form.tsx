"use client";

import { useSearchParams } from "next/navigation";
import { getProduct } from "@/lib/catalog";
import { WhatsAppForm } from "@/components/whatsapp-form";

export function MeasureFormFromUrl() {
  const ref = useSearchParams().get("ref");
  return <MeasureForm style={ref ? getProduct(ref)?.name : undefined} />;
}

export function MeasureForm({ style }: { style?: string }) {
  return (
    <WhatsAppForm
      key={style ?? "none"}
      intro="Hi HAEPKLEW, I'd like a made-to-measure piece."
      submitLabel="SEND REQUEST"
      fields={[
        { name: "name", label: "Name", required: true, span: 1 },
        { name: "deadline", label: "Needed by", type: "date", span: 1 },
        { name: "style", label: "Style", placeholder: "e.g. Eyelet Lace Senator Set, or describe it", required: true, defaultValue: style },
        { name: "colour", label: "Colour / fabric", placeholder: "e.g. wine lace", span: 1 },
        { name: "height", label: "Height", placeholder: "e.g. 5'10\"", span: 1 },
        { name: "chest", label: "Chest", type: "number", span: 1 },
        { name: "waist", label: "Waist", type: "number", span: 1 },
        { name: "shoulder", label: "Shoulder", type: "number", span: 1 },
        { name: "sleeve", label: "Sleeve", type: "number", span: 1 },
        { name: "topLength", label: "Top length", type: "number", span: 1 },
        { name: "trouserLength", label: "Trouser length", type: "number", span: 1 },
        { name: "notes", label: "Notes", type: "textarea", placeholder: "Fit preferences, occasion, reference links…" },
      ]}
    />
  );
}
