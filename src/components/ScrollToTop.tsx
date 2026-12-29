"use client";

import { useEffect, useState } from "react";
import { ChevronUp } from "lucide-react";
import clsx from "clsx";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggle = () => setVisible(window.scrollY > 400);
    toggle();
    window.addEventListener("scroll", toggle, { passive: true });
    return () => window.removeEventListener("scroll", toggle);
  }, []);

  function scrollTop() {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  }

  // Siempre montado: entra y sale con opacity + translate. Oculto = invisible,
  // así no se puede tabular ni hacer clic en él.
  return (
    <button
      type="button"
      onClick={scrollTop}
      aria-label="Volver arriba"
      tabIndex={visible ? 0 : -1}
      className={clsx(
        "fixed bottom-24 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-brand-yellow text-brand-black shadow-xl",
        "transition-[opacity,transform,visibility] duration-200 ease-out motion-safe:active:scale-[0.97]",
        visible ? "visible opacity-100" : "invisible opacity-0 motion-safe:translate-y-2"
      )}
    >
      <ChevronUp size={28} />
    </button>
  );
}
