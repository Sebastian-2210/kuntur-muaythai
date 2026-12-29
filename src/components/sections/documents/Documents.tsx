import Image from "next/image";
import { ExternalLink, FileText } from "lucide-react";

import Container from "@/components/Container";
import SectionTitle from "@/components/SectionTitle";
import Reveal from "@/components/motion/Reveal";
import { documents } from "@/data/documents";

export default function Documents() {
  return (
    <section id="documentacion" className="bg-brand-graphite py-24 md:py-32">
      <Container>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[2fr_3fr] lg:gap-20">
          <Reveal>
            <SectionTitle
              title="Documentación oficial"
              subtitle="Consulta los documentos institucionales y tributarios de la Liga. Se abren en Google Drive."
            />
            <figure className="relative mt-10 hidden aspect-[4/3] overflow-hidden rounded-3xl lg:block">
              <Image
                src="/images/sections/bandera-liga.jpg"
                alt="Bandera de la Liga de Muaythai de Cundinamarca con su escudo"
                fill
                sizes="35vw"
                className="object-cover object-[50%_70%]"
              />
            </figure>
          </Reveal>

          <Reveal index={1}>
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {documents.map((doc) => (
              <li key={doc.id}>
                <a
                  href={doc.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-5 py-7 transition-colors duration-150"
                >
                  <FileText
                    size={28}
                    aria-hidden
                    className="mt-1 shrink-0 text-brand-yellow"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-2xl font-bold uppercase text-white transition-colors duration-150 group-hover:text-brand-yellow">
                      {doc.title}
                    </span>
                    <span className="mt-1 block text-gray-400">
                      {doc.description}
                    </span>
                  </span>
                  <ExternalLink
                    size={20}
                    aria-label="Abre en una pestaña nueva"
                    className="mt-2 shrink-0 text-gray-400 transition-colors duration-150 group-hover:text-brand-yellow"
                  />
                </a>
              </li>
            ))}
          </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
