import { site } from "./site";
import { formatNaira } from "./format";

export function whatsappLink(message: string) {
  return `https://wa.me/${site.phoneIntl}?text=${encodeURIComponent(message)}`;
}

export type OrderLine = {
  name: string;
  colour: string;
  size: string;
  quantity: number;
  unitPrice: number;
  url?: string;
};

export function orderMessage(lines: OrderLine[]) {
  const total = lines.reduce((sum, l) => sum + l.unitPrice * l.quantity, 0);
  const body = lines
    .map(
      (l, i) =>
        `${i + 1}. ${l.name} — ${l.colour}, size ${l.size} × ${l.quantity} (${formatNaira(l.unitPrice * l.quantity)})${l.url ? `\n   ${l.url}` : ""}`,
    )
    .join("\n");
  return `Hi HAEPKLEW, I'd like to order:\n\n${body}\n\nTotal: ${formatNaira(total)}`;
}
