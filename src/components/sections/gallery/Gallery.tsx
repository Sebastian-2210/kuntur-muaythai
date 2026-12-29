import Image from "next/image";

import Container from "@/components/Container";
import SectionTitle from "@/components/SectionTitle";
import CTAButton from "@/components/CTAButton";
import { galleryImages } from "@/data/gallery";

export default function Gallery() {
  return (
    <section id="galeria" className="bg-zinc-950 py-24">
      <Container>
        <SectionTitle
          title="Galería"
          subtitle="Revive algunos de los mejores momentos de nuestra Liga."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {galleryImages.map((image) => (
            <div
              key={image.id}
              className="relative h-72 overflow-hidden rounded-3xl"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <CTAButton href="#contacto">
            Ver galería completa
          </CTAButton>
        </div>
      </Container>
    </section>
  );
}