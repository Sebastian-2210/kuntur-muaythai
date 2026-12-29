/**
 * Clubes afiliados — fuente: resoluciones de reconocimiento deportivo
 * (escaneos en public/images/clubs/info clubes/, fuera de git por contener
 * datos personales). Solo se publica información institucional: nombre,
 * municipio, sede y reconocimiento. No se publican cédulas ni directivos.
 *
 * `whatsapp` e `image` son opcionales: cuando un club tenga contacto o foto
 * propios, basta con agregarlos aquí y la tarjeta los usa automáticamente.
 */
export interface Club {
  id: number;
  name: string;
  officialName: string;
  city: string;
  venue: string;
  description: string;
  recognition: {
    resolution: string;
    date: string;
    entity: string;
  };
  whatsapp?: string;
  image?: string;
}

export const clubs: Club[] = [
  {
    id: 1,
    name: "Kuntur Wasi Muaythai",
    officialName: "Club Deportivo Kuntur Wasi Muaythai Cundinamarca",
    city: "Soacha",
    venue: "Salón deportivo, Calle 15 # 3-23, barrio San Humberto",
    description:
      "Club de Soacha dedicado a fomentar y atender la práctica del muaythai y sus modalidades, en sus distintas ramas y categorías.",
    recognition: {
      resolution: "Resolución 073",
      date: "21 de abril de 2022",
      entity: "IMRDS Soacha",
    },
  },
  {
    id: 2,
    name: "Güecha Ryu",
    officialName: "Club Deportivo de Muaythai Güecha Ryu",
    city: "Soacha",
    venue: "Salón auditorio del Jardín Infantil El Pradito, Calle 15 # 7A-07, Soacha Centro",
    description:
      "Club de muaythai de Soacha que promueve la práctica del deporte y sus modalidades, la recreación y el aprovechamiento del tiempo libre.",
    recognition: {
      resolution: "Resolución 072 (renovación)",
      date: "8 de abril de 2022",
      entity: "IMRDS Soacha",
    },
  },
  {
    id: 3,
    name: "Kratos MMA Fight Club",
    officialName: "Club Deportivo Kratos MMA Fight Club",
    city: "Zipaquirá",
    venue: "Sede administrativa y deportiva en Zipaquirá",
    description:
      "Club deportivo con sede en Zipaquirá, reconocido por el Instituto Municipal de Cultura, Recreación y Deporte del municipio.",
    recognition: {
      resolution: "Resolución Deportiva 020",
      date: "16 de septiembre de 2021",
      entity: "IMCRD Zipaquirá",
    },
  },
];
