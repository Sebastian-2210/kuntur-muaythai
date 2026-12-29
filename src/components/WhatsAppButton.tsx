"use client";

import { MessageCircle } from "lucide-react";

import { whatsappLink } from "@/lib/utils/whatsapp";

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      className="
        fixed
        bottom-6
        right-6
        z-50
        flex
        h-16
        w-16
        items-center
        justify-center
        rounded-full
        bg-green-500
        text-white
        shadow-2xl
        transition-[transform,background-color]
        duration-150
        ease-out
        hover:bg-green-600
        motion-safe:active:scale-[0.97]
      "
    >
      <MessageCircle size={30} />
    </a>
  );
}