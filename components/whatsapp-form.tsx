"use client";

import { whatsappLink } from "@/lib/whatsapp";

export type Field = {
  name: string;
  label: string;
  placeholder?: string;
  type?: "text" | "textarea" | "date" | "number";
  required?: boolean;
  span?: 1 | 2;
  defaultValue?: string;
};

/**
 * A form that composes its answers into a WhatsApp message.
 * Phase 3 replaces this with a server action that stores the request in Supabase.
 */
export function WhatsAppForm({ intro, fields, submitLabel }: { intro: string; fields: Field[]; submitLabel: string }) {
  return (
    <form
      className="grid grid-cols-2 gap-x-4 gap-y-6"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const lines = fields
          .map((f) => [f.label, data.get(f.name)?.toString().trim()] as const)
          .filter(([, v]) => v)
          .map(([k, v]) => `${k}: ${v}`);
        window.open(whatsappLink(`${intro}\n\n${lines.join("\n")}`), "_blank", "noopener");
      }}
    >
      {fields.map((f) => (
        <label key={f.name} className={f.span === 1 ? "col-span-1" : "col-span-2"}>
          <span className="label">
            {f.label}
            {f.required && <span aria-hidden> *</span>}
          </span>
          {f.type === "textarea" ? (
            <textarea name={f.name} required={f.required} placeholder={f.placeholder} defaultValue={f.defaultValue} rows={3} className="field resize-y" />
          ) : (
            <input
              name={f.name}
              type={f.type ?? "text"}
              inputMode={f.type === "number" ? "decimal" : undefined}
              required={f.required}
              placeholder={f.placeholder}
              defaultValue={f.defaultValue}
              className="field"
            />
          )}
        </label>
      ))}
      <div className="col-span-2">
        <button type="submit" className="btn btn-ink">
          {submitLabel}
        </button>
        <p className="mt-3 text-[12px] text-muted">This opens WhatsApp with your details filled in — just press send.</p>
      </div>
    </form>
  );
}
