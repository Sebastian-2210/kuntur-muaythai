import Image from "next/image";
import { ArrowUpRight, Clock3, MapPin } from "lucide-react";

import Container from "@/components/Container";
import SectionTitle from "@/components/SectionTitle";
import Reveal from "@/components/motion/Reveal";
import { events } from "@/data/events";
import { whatsappLink } from "@/lib/utils/whatsapp";

/** "15 Agosto 2026" → { day: "15", month: "Agosto", year: "2026" } */
function splitDate(date: string) {
  const [day = date, month = "", year = ""] = date.split(" ");
  return { day, month, year };
}

function eventLink(event: (typeof events)[number]) {
  return event.link && event.link !== "#"
    ? event.link
    : whatsappLink(`Hola, quiero información sobre el evento "${event.title}" (${event.date}).`);
}

export default function Events() {
  return (
    <section id="eventos" className="bg-brand-navy py-24 md:py-32">
      <Container className="grid gap-16 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16 xl:grid-cols-[minmax(0,1fr)_24rem]">
        <div>
        <Reveal>
          <SectionTitle
            title="Próximos eventos"
            subtitle="Competencias, seminarios y actividades oficiales de la Liga."
          />
        </Reveal>

        {/* Agenda: la fecha manda, como en un cartel de eventos. */}
        <ol className="mt-16 border-t border-white/10">
          {events.map((event, i) => {
            const { day, month, year } = splitDate(event.date);

            return (
              <li key={event.id} className="border-b border-white/10">
              <Reveal
                index={i}
                className="grid gap-6 py-10 md:grid-cols-[9rem_1fr_auto] md:items-center md:gap-8"
              >
                <time className="flex items-baseline gap-3 font-display uppercase md:flex-col md:gap-0">
                  <span className="text-6xl font-bold leading-none text-brand-yellow md:text-7xl">
                    {day}
                  </span>
                  <span className="text-xl font-semibold text-white">
                    {month} <span className="text-gray-400">{year}</span>
                  </span>
                </time>

                <div>
                  <h3 className="text-3xl font-bold uppercase text-white">
                    {event.title}
                  </h3>
                  <p className="mt-2 text-gray-300">{event.description}</p>
                  <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-gray-400">
                    <span className="flex items-center gap-2">
                      <MapPin size={18} aria-hidden />
                      {event.city}
                    </span>
                    <span className="flex items-center gap-2">
                      <Clock3 size={18} aria-hidden />
                      {event.time}
                    </span>
                  </p>
                </div>

                <a
                  href={eventLink(event)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 self-start font-semibold text-brand-yellow underline decoration-brand-yellow/40 underline-offset-4 transition-[text-decoration-color] duration-150 hover:decoration-brand-yellow md:self-center"
                >
                  Más información
                  <ArrowUpRight size={18} aria-hidden />
                </a>
              </Reveal>
              </li>
            );
          })}
        </ol>
        </div>

        <Reveal index={1} className="hidden lg:block">
          <figure className="sticky top-28 overflow-hidden rounded-3xl">
            <Image
              src="/images/gallery/nacional-2025-podio-a.jpg"
              alt="Podio del Campeonato Nacional de Muay Thai 2025 con deportista de la Liga"
              width={960}
              height={1280}
              sizes="24rem"
              className="h-auto w-full"
            />
          </figure>
        </Reveal>
      </Container>
    </section>
  );
}
