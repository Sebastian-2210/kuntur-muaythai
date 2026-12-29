import type { Config } from "tailwindcss";

/**
 * Tailwind config — Kuntur Muaythai
 *
 * Paleta institucional (ver documento de contenidos):
 *  - brand.blue   #00A3E0  Azul celeste de Cundinamarca → fondos institucionales, headers, filetes
 *  - brand.yellow #FFC72C  Amarillo de Cundinamarca      → CTAs principales, acentos, destacados
 *  - brand.red    #D32F2F  Rojo Cundinamarca/Muaythai     → botones de urgencia/energía, "EN VIVO"
 *  - brand.black  #0D0D0D  Negro                          → tipografía, fondos deportivos, headers
 *  - brand.white  #FFFFFF  Blanco                         → espacios, legibilidad en mobile
 *
 * Combinación sugerida por el documento institucional: header negro con filete
 * azul celeste, CTAs en amarillo con texto negro (alto contraste mobile) y
 * acentos rojos en elementos de impacto (ranking, torneos, contenido en vivo).
 *
 * No se declaran valores hex sueltos en componentes: todo color de marca se
 * consume a través de estos tokens (bg-brand-yellow, text-brand-black, etc.).
 */
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  // `hover:` solo aplica con mouse/trackpad: en táctil el tap no deja
  // estados hover "pegados".
  future: {
    hoverOnlyWhenSupported: true,
  },
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1.5rem",
        md: "2rem",
        lg: "2.5rem",
        xl: "3rem",
      },
    },
    // Breakpoints explícitos, mobile-first. `xs` cubre teléfonos pequeños,
    // donde el documento institucional pone especial énfasis (CTAs grandes,
    // menú hamburguesa, tarjetas apiladas en vez de tablas).
    screens: {
      xs: "375px",
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    extend: {
      colors: {
        // Bandera de Cundinamarca (celeste, amarillo, rojo) + paisaje andino
        // sobre neutros oscuros. Contrastes verificados contra brand.black:
        // yellow 12.6:1 · blue 6.9:1 · bone 16.8:1 (WCAG AA en texto normal).
        // El rojo carmesí es para acentos y fondos con texto blanco (5.9:1),
        // no para texto pequeño sobre fondo oscuro.
        brand: {
          blue: "#00A3E0", // azul celeste de la bandera
          navy: "#0A2540", // azul andino profundo (fondos de sección)
          yellow: "#FFC72C", // amarillo/oro de la bandera: CTAs y acentos
          ochre: "#B8862B", // oro muisca envejecido: detalles gráficos
          red: "#C8102E", // rojo carmesí: acentos de impacto
          black: "#0D0D0D", // carbón: fondo base
          graphite: "#14171C", // grafito: secciones alternas
          slate: "#1C2029", // tarjetas, campos de formulario
          bone: "#F4EFE6", // blanco hueso
          white: "#FFFFFF",
        },
      },
      // Las familias reales se inyectan como variables CSS desde
      // src/lib/fonts.ts (next/font) y se aplican en el <html> del layout raíz.
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        sm: "0.25rem",
        md: "0.5rem",
        lg: "0.75rem",
        xl: "1rem",
      },
      // Curva ease-out fuerte para UI (Emil Kowalski). Las ease-out nativas
      // de CSS son demasiado suaves para interacciones.
      transitionTimingFunction: {
        out: "cubic-bezier(0.23, 1, 0.32, 1)",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        "fade-in": "fadeIn 0.4s cubic-bezier(0.23, 1, 0.32, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
