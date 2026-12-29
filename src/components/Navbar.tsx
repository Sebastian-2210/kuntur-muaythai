"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import clsx from "clsx";

import Container from "./Container";
import { navigation } from "@/data/navigation";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b-2 border-brand-blue bg-brand-black/85 backdrop-blur-md">
      <Container>
        <div className="flex h-20 items-center justify-between">
          <Link
            href="/"
            className="font-display text-xl font-bold uppercase tracking-wide text-white xs:text-2xl"
          >
            Kuntur
            <span className="ml-2 text-brand-yellow">Muaythai</span>
          </Link>

          <nav aria-label="Principal" className="hidden gap-7 lg:flex">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-base font-medium text-gray-300 transition-colors duration-150 hover:text-brand-yellow"
              >
                {item.name}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            className="-mr-2 p-2 text-white lg:hidden"
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </Container>

      {/* Menú móvil: panel bajo el header, siempre montado para animar
          entrada y salida. Cerrado = invisible (fuera del orden de tabulación). */}
      <nav
        id="mobile-menu"
        aria-label="Principal"
        className={clsx(
          "absolute inset-x-0 top-full border-b border-white/10 bg-brand-black/95 backdrop-blur-md lg:hidden",
          "transition-[opacity,transform,visibility] duration-200 ease-out",
          open
            ? "visible opacity-100"
            : "invisible opacity-0 motion-safe:-translate-y-2"
        )}
      >
        <Container className="flex flex-col gap-5 py-6">
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setOpen(false)}
              className="text-lg text-gray-200 hover:text-brand-yellow"
            >
              {item.name}
            </a>
          ))}
        </Container>
      </nav>
    </header>
  );
}
