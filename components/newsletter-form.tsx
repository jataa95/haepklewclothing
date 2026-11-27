"use client";

import { whatsappLink } from "@/lib/whatsapp";

/**
 * Sign-up for new drops. Until a mailing-list provider is connected (phase 4),
 * this opens a WhatsApp chat asking HAEPKLEW to add the visitor to their list.
 */
export function NewsletterForm({ tone = "light", cta = "Join" }: { tone?: "light" | "dark"; cta?: string }) {
  const dark = tone === "dark";
  return (
    <form
      className="flex items-end gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        const contact = new FormData(e.currentTarget).get("contact")?.toString().trim();
        if (!contact) return;
        window.open(whatsappLink(`Hi HAEPKLEW, please add me to your list for new drops: ${contact}`), "_blank", "noopener");
        e.currentTarget.reset();
      }}
    >
      <label className="flex-1">
        <span className="sr-only">Email or WhatsApp number</span>
        <input
          name="contact"
          required
          placeholder="Email or WhatsApp number"
          className={`field text-[13px] ${dark ? "border-white/30 text-white placeholder:text-white/60 focus:border-white" : ""}`}
        />
      </label>
      <button type="submit" className={`btn h-10 px-6 text-[12px] ${dark ? "bg-ink-2 text-white hover:bg-[#2a2a2a]" : "btn-ink"}`}>
        {cta.toUpperCase()}
      </button>
    </form>
  );
}
