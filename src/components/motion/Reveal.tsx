"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import clsx from "clsx";

interface RevealProps {
  children: ReactNode;
  /** Posición en un grupo: retrasa la entrada 60 ms por paso (escalonado). */
  index?: number;
  className?: string;
}

/**
 * Aparece una vez al entrar en pantalla (opacity + translateY, en CSS).
 * Sin JavaScript el contenido se ve normal: el estado oculto solo aplica
 * cuando <html> tiene la clase `js` (ver layout.tsx y globals.css).
 */
export default function Reveal({ children, index = 0, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          el.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-reveal
      className={clsx(className)}
      style={{ "--i": Math.min(index, 6) } as CSSProperties}
    >
      {children}
    </div>
  );
}
