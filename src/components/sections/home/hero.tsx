import Image from "next/image";
import type { CSSProperties } from "react";

import Container from "@/components/Container";
import CTAButton from "@/components/CTAButton";
import { heroData } from "@/data/hero";

const step = (i: number) => ({ "--i": i }) as CSSProperties;

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[100svh] items-end overflow-hidden md:items-center"
    >
      <Image
        src={heroData.image.src}
        alt={heroData.image.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-[70%_30%]"
      />

      {/* Legibilidad: oscurece desde la izquierda (desktop) y desde abajo (móvil). */}
      <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/80 to-brand-black/45 md:bg-gradient-to-r md:from-brand-black md:via-brand-black/85 md:to-brand-black/30 lg:to-transparent" />

      <Container className="relative z-10 pb-20 pt-32 md:py-32">
        <div className="max-w-2xl">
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
