"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import Container from "@/components/Container";
import SectionTitle from "@/components/SectionTitle";
import Reveal from "@/components/motion/Reveal";
import { galleryImages } from "@/data/gallery";

export default function Gallery() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const [current, setCurrent] = useState<number | null>(null);
  const total = galleryImages.length;

  const open = (i: number, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger;
    setCurrent(i);
    dialogRef.current?.showModal();
  };

  const close = () => dialogRef.current?.close();

  const step = useCallback(
    (dir: 1 | -1) =>
      setCurrent((i) => (i === null ? i : (i + dir + total) % total)),
    [total]
  );

  // Flechas del teclado mientras el visor está abierto. Escape lo maneja <dialog>.
  useEffect(() => {
    if (current === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [current, step]);

  const image = current === null ? null : galleryImages[current];

  return (
    <section id="galeria" className="bg-brand-graphite py-24 md:py-32">
      <Container>
        <Reveal>
          <SectionTitle
            title="Galería"
            subtitle="Podios, competencias y encuentros de nuestros deportistas. Toca una foto para verla completa."
          />
        </Reveal>

        {/* Masonry con columnas CSS: respeta la proporción de cada foto. */}
        <div className="mt-16 columns-2 gap-3 md:columns-3 md:gap-4 lg:columns-4">
          {galleryImages.map((img, i) => (
            <Reveal key={img.id} index={i % 4} className="mb-3 break-inside-avoid md:mb-4">
              <button
                type="button"
                onClick={(e) => open(i, e.currentTarget)}
                aria-label={`Ampliar foto: ${img.alt}`}
                className="group block w-full overflow-hidden rounded-2xl"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                  className="h-auto w-full transition-[transform,filter] duration-300 ease-out group-hover:brightness-110 motion-safe:group-hover:scale-[1.03]"
                />
              </button>
            </Reveal>
          ))}
        </div>
      </Container>

      <dialog
        ref={dialogRef}
        onClose={() => {
          setCurrent(null);
          triggerRef.current?.focus(); // volver a la foto que abrió el visor
        }}
        onClick={(e) => e.target === e.currentTarget && close()}
        aria-label="Visor de fotos"
        className="lightbox m-0 h-[100dvh] max-h-none w-screen max-w-none bg-transparent p-0 text-white"
      >
        {image && (
          <div
            className="flex h-full flex-col"
            onClick={(e) => e.target === e.currentTarget && close()}
          >
            <div className="flex items-center justify-between px-4 py-3 md:px-6">
              <p className="text-sm text-gray-300" aria-live="polite">
                {current! + 1} / {total}
              </p>
              <button
                type="button"
                onClick={close}
                aria-label="Cerrar visor"
                className="rounded-full p-2 text-white transition-colors duration-150 hover:bg-white/10"
              >
                <X size={28} />
              </button>
            </div>

            <figure
              className="relative mx-4 flex-1 md:mx-20"
              onClick={(e) => e.target === e.currentTarget && close()}
            >
              <Image
                key={image.src}
                src={image.src}
                alt={image.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </figure>

            <p className="px-4 py-4 text-center text-gray-200 md:px-6">
              {image.alt}
            </p>

            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Foto anterior"
              className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-brand-black/60 p-3 text-white transition-colors duration-150 hover:bg-brand-black md:left-4"
            >
              <ChevronLeft size={28} />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Foto siguiente"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-brand-black/60 p-3 text-white transition-colors duration-150 hover:bg-brand-black md:right-4"
            >
              <ChevronRight size={28} />
            </button>
          </div>
        )}
      </dialog>
    </section>
  );
}
