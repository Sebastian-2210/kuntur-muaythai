import Container from "@/components/Container";
import SectionTitle from "@/components/SectionTitle";
import ContactForm from "./ContactForm";
import { contactData } from "@/data/contact";

export default function Contact() {
  return (
    <section
      id="contacto"
      className="bg-black py-24"
    >
      <Container>

        <SectionTitle
          title={contactData.title}
          subtitle={contactData.subtitle}
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-2">

          {/* Información */}

          <div>

            <h3 className="text-2xl font-bold text-white">
              Información de contacto
            </h3>

            <div className="mt-8 space-y-6">

              <div>
                <p className="text-sm uppercase tracking-widest text-brand-yellow">
                  Correo
                </p>

                <p className="mt-2 text-gray-300">
                  {contactData.email}
                </p>
              </div>

              <div>
                <p className="text-sm uppercase tracking-widest text-brand-yellow">
                  Teléfono
                </p>

                <p className="mt-2 text-gray-300">
                  {contactData.phone}
                </p>
              </div>

              <div>
                <p className="text-sm uppercase tracking-widest text-brand-yellow">
                  Dirección
                </p>

                <p className="mt-2 text-gray-300">
                  {contactData.address}
                </p>
              </div>

              <div>
                <p className="text-sm uppercase tracking-widest text-brand-yellow">
                  Horario
                </p>

                <p className="mt-2 text-gray-300">
                  {contactData.schedule}
                </p>
              </div>

            </div>

          </div>

          <ContactForm />

        </div>

      </Container>
    </section>
  );
}