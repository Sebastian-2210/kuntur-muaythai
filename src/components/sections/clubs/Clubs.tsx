import Image from "next/image";
import { BadgeCheck, MapPin, MessageCircle } from "lucide-react";

import Container from "@/components/Container";
import SectionTitle from "@/components/SectionTitle";
import Reveal from "@/components/motion/Reveal";
import { clubs, type Club } from "@/data/clubs";
import { whatsappLink } from "@/lib/utils/whatsapp";

/** Contacto propio del club si existe; si no, WhatsApp de la Liga con el club ya mencionado. */
function clubContact(club: Club) {
  return club.whatsapp || whatsappLink(`Hola, quiero información sobre el club ${club.name}.`);
}

export default function Clubs() {
  return (
    <section id="clubes" className="bg-brand-black py-24 md:py-32">
      <Container>
        <Reveal>
          <SectionTitle
            title="Clubes afiliados"
            subtitle="Tres clubes con reconocimiento deportivo en Soacha y Zipaquirá. Escríbenos y te ponemos en contacto con el que te quede más cerca."
          />
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {clubs.map((club, i) => (
            <Reveal key={club.id} index={i} className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-brand-slate transition-[transform,border-color] duration-200 ease-out hover:border-brand-yellow/50 motion-safe:hover:-translate-y-1">
                {club.image ? (
                  <div className="relative aspect-[16/10]">
                    <Image
                      src={club.image}
                      alt={`Deportistas del club ${club.name}`}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="h-1.5 bg-brand-yellow" aria-hidden />
                )}

                <div className="flex flex-1 flex-col p-7">
                  <p className="inline-flex items-center gap-2 text-sm font-semibold text-brand-yellow">
                    <MapPin size={16} aria-hidden />
                    {club.city}
                  </p>

                  <h3 className="mt-3 text-3xl font-bold uppercase leading-none text-white">
                    {club.name}
                  </h3>
                  <p className="mt-2 text-sm text-gray-400">{club.officialName}</p>

                  <p className="mt-5 leading-7 text-gray-300">{club.description}</p>

                  <dl className="mb-8 mt-6 space-y-4 border-t border-white/10 pt-6 text-sm">
                    <div>
                      <dt className="font-semibold text-gray-200">Sede</dt>
                      <dd className="mt-1 text-gray-400">{club.venue}</dd>
                    </div>
                    <div>
                      <dt className="flex items-center gap-1.5 font-semibold text-gray-200">
                        <BadgeCheck size={16} aria-hidden className="text-brand-blue" />
                        Reconocimiento deportivo
                      </dt>
                      <dd className="mt-1 text-gray-400">
                        {club.recognition.resolution} · {club.recognition.date} · {club.recognition.entity}
                      </dd>
                    </div>
                  </dl>

                  <a
                    href={clubContact(club)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-yellow px-6 py-3 font-semibold text-brand-black transition-[transform,filter] duration-150 ease-out hover:brightness-110 motion-safe:active:scale-[0.97]"
                  >
                    <MessageCircle size={20} aria-hidden />
                    Contactar club
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
