import { MessageCircle } from "lucide-react";

import Container from "@/components/Container";
import SectionTitle from "@/components/SectionTitle";
import Reveal from "@/components/motion/Reveal";
import { contactData } from "@/data/contact";
import { whatsappLink } from "@/lib/utils/whatsapp";

import ContactForm from "./ContactForm";

const details = [
  { label: "Correo", value: contactData.email, href: `mailto:${contactData.email}` },
  { label: "Teléfono", value: contactData.phone, href: `tel:${contactData.phone.replace(/\s/g, "")}` },
  { label: "Dirección", value: contactData.address },
  { label: "Horario", value: contactData.schedule },
];

export default function Contact() {
  return (
    <section id="contacto" className="bg-brand-black py-24 md:py-32">
      <Container>
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <SectionTitle
              title={contactData.title}
              subtitle={contactData.subtitle}
            />

            <a
              href={whatsappLink("Hola, quiero información sobre la Liga de Muaythai de Cundinamarca.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center gap-2 rounded-xl bg-brand-yellow px-6 py-3 font-semibold text-brand-black transition-[transform,filter] duration-150 ease-out hover:brightness-110 motion-safe:active:scale-[0.97]"
            >
              <MessageCircle size={20} aria-hidden />
              Escríbenos por WhatsApp
            </a>

            <dl className="mt-12 grid gap-8 sm:grid-cols-2">
              {details.map((item) => (
                <div key={item.label}>
                  <dt className="text-sm font-semibold text-brand-yellow">
                    {item.label}
                  </dt>
                  <dd className="mt-1 break-words text-gray-200">
                    {item.href ? (
                      <a
                        href={item.href}
                        className="underline decoration-white/30 underline-offset-4 transition-[text-decoration-color] duration-150 hover:decoration-brand-yellow"
                      >
                        {item.value}
                      </a>
                    ) : (
                      item.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal index={1}>
            <ContactForm />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
