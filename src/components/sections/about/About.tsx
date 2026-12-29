import Image from "next/image";
import { Check } from "lucide-react";

import Container from "@/components/Container";
import Reveal from "@/components/motion/Reveal";
import { FlagMark } from "@/components/decor/Decor";
import { aboutData } from "@/data/about";

export default function About() {
  return (
    <section id="nosotros" className="bg-brand-graphite py-24 md:py-32">
      <Container>
        <Reveal className="grid items-center gap-12 lg:grid-cols-[5fr_6fr] lg:gap-20">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
            <Image
              src="/images/about.jpg"
              alt="Deportista de la Liga ejecutando una patada en competencia"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>

          <div>
            <FlagMark className="mb-5" />
            <h2 className="text-balance text-3xl font-bold uppercase leading-none tracking-tight text-white xs:text-4xl md:text-6xl lg:text-5xl xl:text-6xl">
              Construyendo el futuro del Muaythai
            </h2>

            <p className="mt-8 text-lg leading-8 text-gray-300">
              {aboutData.description}
            </p>

            <ul className="mt-10 space-y-4">
              {aboutData.achievements.map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-100">
                  <Check
                    size={22}
                    strokeWidth={2.5}
                    className="mt-0.5 shrink-0 text-brand-yellow"
                    aria-hidden
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal className="mt-24 grid gap-12 border-t border-white/10 pt-12 md:grid-cols-2 md:gap-16">
          <div>
            <h3 className="text-2xl font-bold uppercase text-brand-yellow">
              Misión
            </h3>
            <p className="mt-4 text-lg leading-8 text-gray-300">
              {aboutData.mission}
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold uppercase text-brand-yellow">
              Visión
            </h3>
            <p className="mt-4 text-lg leading-8 text-gray-300">
              {aboutData.vision}
            </p>
          </div>
        </Reveal>
      </Container>

      {/* Valores: banda tipográfica a todo el ancho, cambio de escala a mitad de página. */}
      <div className="mt-24 bg-brand-yellow py-14 text-brand-black md:py-20">
        <Container>
          <h3 className="text-sm font-semibold">Valores institucionales</h3>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1 font-display text-3xl font-bold uppercase leading-tight xs:text-4xl md:text-7xl">
            {aboutData.values.map((value, i) => (
              <li key={value} className="flex items-center gap-6">
                {value}
                {i < aboutData.values.length - 1 && (
                  <span aria-hidden className="text-brand-black/30">
                    /
                  </span>
                )}
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  );
}
