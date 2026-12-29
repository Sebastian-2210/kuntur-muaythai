import { Mail, MapPin, Phone } from "lucide-react";

import Container from "@/components/Container";
import { AndesRidge, MuiscaBand } from "@/components/decor/Decor";
import { contactData } from "@/data/contact";
import { navigation } from "@/data/navigation";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-brand-graphite">
      <MuiscaBand />
      <AndesRidge className="h-28 text-brand-black opacity-60" />
      <Container className="relative py-16">
        <div className="grid gap-12 lg:grid-cols-3">
          <div>
            <p className="font-display text-3xl font-bold uppercase text-white">
              Kuntur <span className="text-brand-yellow">Muaythai</span>
            </p>

            <p className="mt-4 leading-7 text-gray-300">
              Liga Oficial de Muaythai de Cundinamarca dedicada al
              fortalecimiento del deporte, la formación de atletas y la
              promoción de competencias oficiales.
            </p>
          </div>

          <nav aria-label="Pie de página">
            <h2 className="mb-6 text-xl font-bold uppercase text-white">
              Navegación
            </h2>
            <ul className="grid grid-cols-2 gap-3">
              {navigation.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-gray-300 transition-colors duration-150 hover:text-brand-yellow"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="mb-6 text-xl font-bold uppercase text-white">
              Contacto
            </h2>

            <ul className="space-y-4 text-gray-300">
              <li className="flex items-center gap-3">
                <MapPin size={18} aria-hidden className="shrink-0" />
                {contactData.address}
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} aria-hidden className="shrink-0" />
                <a href={`mailto:${contactData.email}`} className="break-all hover:text-brand-yellow">
                  {contactData.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} aria-hidden className="shrink-0" />
                <a href={`tel:${contactData.phone.replace(/\s/g, "")}`} className="hover:text-brand-yellow">
                  {contactData.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-14 border-t border-white/10 pt-8 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} Liga de Muaythai de Cundinamarca. Todos los derechos reservados.
        </p>
      </Container>
    </footer>
  );
}
