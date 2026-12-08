import { site } from "./data";

export function waLink(text: string): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function generalWhatsAppLink(): string {
  return waLink(
    "Halo Seduh Senja! Saya mau tanya soal kopi, stok, dan jadwal pengiriman.",
  );
}

type OrderLine = {
  name: string;
  unit: string;
  price: number;
  qty: number;
};

type OrderMessageInput = {
  lines: OrderLine[];
  subtotal: number;
  shipping: number;
  method: "delivery" | "pickup";
  schedule: string;
  name: string;
  notes: string;
};

export function buildOrderMessage({
  lines,
  subtotal,
  shipping,
  method,
  schedule,
  name,
  notes,
}: OrderMessageInput): string {
  const itemLines = lines.map(
    (line, index) =>
      `${index + 1}. ${line.name}${line.unit ? ` (${line.unit})` : ""} × ${
        line.qty
      } — ${new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
      }).format(line.price * line.qty)}`,
  );

  const total = subtotal + shipping;
  const formatter = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  });

  const details = [
    `Subtotal: ${formatter.format(subtotal)}`,
    ...(method === "delivery"
      ? [`Ongkir: ${shipping === 0 ? "Gratis" : formatter.format(shipping)}`]
      : []),
    `Total: ${formatter.format(total)}`,
    "",
    `Metode: ${method === "delivery" ? "Antar" : "Pickup"}`,
    `Jadwal: ${schedule}`,
  ];

  if (name.trim()) details.push(`Nama: ${name.trim()}`);
  if (notes.trim()) details.push(`Catatan: ${notes.trim()}`);

  return [
    "Halo Seduh Senja! ☕",
    "Saya mau pesan:",
    "",
    ...itemLines,
    "",
    ...details,
    "",
    "Terima kasih!",
  ].join("\n");
}
