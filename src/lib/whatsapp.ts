import { siteConfig } from "@/config/site";

/** Monta o link wa.me com a mensagem já preenchida. */
export function whatsappLink(message: string, phone: string = siteConfig.contact.whatsapp) {
  const digits = phone.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export type BookingData = {
  treatment: string;
  date: string; // AAAA-MM-DD
  period: string;
  name: string;
  phone: string;
  notes?: string;
};

export function formatDateBR(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  return new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "2-digit", month: "long" }).format(date);
}

export function bookingMessage(data: BookingData) {
  const lines = [
    `Olá, ${siteConfig.shortName}! Gostaria de agendar uma avaliação.`,
    "",
    `• Nome: ${data.name}`,
    `• Interesse: ${data.treatment}`,
    `• Data preferida: ${formatDateBR(data.date)}`,
    `• Período: ${data.period}`,
    `• WhatsApp: ${data.phone}`,
  ];
  if (data.notes?.trim()) lines.push(`• Observações: ${data.notes.trim()}`);
  return lines.join("\n");
}
