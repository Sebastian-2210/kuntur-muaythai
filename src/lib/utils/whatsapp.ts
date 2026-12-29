import { contactData } from "@/data/contact";

/** Número oficial en formato internacional (Colombia +57), sin espacios. */
const phone = `57${contactData.whatsapp.replace(/\D/g, "")}`;

/** Enlace a WhatsApp de la Liga, opcionalmente con un mensaje ya escrito. */
export function whatsappLink(message?: string) {
  const base = `https://wa.me/${phone}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
