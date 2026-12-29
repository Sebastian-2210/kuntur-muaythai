import Image from "next/image";
import type { CSSProperties } from "react";

import Container from "@/components/Container";
import CTAButton from "@/components/CTAButton";
import { AndesRidge, MuiscaBand } from "@/components/decor/Decor";
import { heroData } from "@/data/hero";

const step = (i: number) => ({ "--i": i }) as CSSProperties;

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex flex-col overflow-hidden bg-brand-black lg:min-h-[100svh] lg:flex-row lg:items-center"
    >
      {/* Foto vertical: arriba en móvil/tablet, panel derecho en escritorio
          (a tamaño casi natural, para que no se vea borrosa). */}
      <div className="relative h-[62svh] min-h-[420px] w-full lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[46%]">
        <Image
          src={heroData.image.src}
          alt={heroData.image.alt}
          fill
          priority
          sizes="(min-width: 1024px) 46vw, 100vw"
          className="object-cover object-[50%_18%] lg:object-[50%_22%]"
        />
        {/* Funde la foto con el fondo: hacia abajo en móvil, hacia la izquierda en escritorio. */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/10 to-transparent lg:bg-gradient-to-r lg:from-brand-black lg:via-brand-black/20 lg:to-transparent" />
      </div>

      {/* Cordillera andina al pie del hero, por detrás del texto. */}
      <AndesRidge className="h-24 text-brand-graphite opacity-70 md:h-32" />
      <MuiscaBand className="absolute inset-x-0 bottom-0 z-10" />

      <Container className="relative z-10 -mt-28 pb-24 lg:mt-0 lg:py-32">
        <div className="max-w-2xl lg:max-w-[46vw]">
          <h1
            className="hero-rise text-5xl xs:text-6xl font-bold uppercase leading-[0.95] tracking-tight text-white md:text-8xl"
            style={step(0)}
          >
            {heroData.title}
          </h1>

          <p
            className="hero-rise mt-4 text-xl font-semibold text-brand-yellow md:text-2xl"
            style={step(1)}
          >
            {heroData.subtitle}
          </p>

          <p
            className="hero-rise mt-6 max-w-xl text-lg leading-8 text-gray-200"
            style={step(2)}
          >
            {heroData.description}
          </p>

          <div
            className="hero-rise mt-10 flex flex-wrap items-center gap-x-8 gap-y-4"
            style={step(3)}
          >
            <CTAButton href={heroData.primaryButton.href}>
              {heroData.primaryButton.text}
            </CTAButton>

            <a
              href={heroData.secondaryButton.href}
              className="font-semibold text-white underline decoration-white/40 underline-offset-4 transition-[text-decoration-color] duration-150 hover:decoration-brand-yellow"
            >
              {heroData.secondaryButton.text}
            </a>
          </div>

          <p
            className="hero-rise mt-10 text-sm text-gray-300"
            style={step(4)}
          >
            {heroData.facts}
          </p>
        </div>
      </Container>
    </section>
  );
}
