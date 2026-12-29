export interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  width: number;
  height: number;
}

/**
 * Orden pensado para el mosaico: se alternan horizontales y verticales.
 * combate-ring.jpg (hero) y nacional-2025-podio-a.jpg (Eventos) no se repiten aquí.
 */
export const galleryImages: GalleryImage[] = [
  { id: 1, src: "/images/gallery/deportista-guantes.jpg", alt: "Deportista con guantes rojos y uniforme de competencia en el coliseo", width: 720, height: 1280 },
  { id: 2, src: "/images/gallery/gallery-1.jpg", alt: "Delegación de la Liga posando con el estandarte de Cundinamarca", width: 1280, height: 960 },
  { id: 3, src: "/images/gallery/gallery-2.jpg", alt: "Deportistas de la Liga celebrando juntos en el coliseo de competencia", width: 1280, height: 960 },
  { id: 4, src: "/images/gallery/ibague-podio-1.jpg", alt: "Premiación en Ibagué frente al mural del coliseo", width: 720, height: 1280 },
  { id: 5, src: "/images/gallery/equipo-ring.jpg", alt: "Equipo de la Liga reunido junto al ring de competencia", width: 1280, height: 720 },
  { id: 6, src: "/images/gallery/gallery-5.jpg", alt: "Deportista ejecutando una patada alta en el tatami", width: 960, height: 1280 },
  { id: 7, src: "/images/gallery/nacional-2025-podio-b.jpg", alt: "Medallistas en el podio del Campeonato Nacional 2025", width: 960, height: 1280 },
  { id: 8, src: "/images/gallery/gallery-3.jpg", alt: "Delegación de la Liga con la bandera de Cundinamarca en Manizales", width: 1280, height: 960 },
  { id: 9, src: "/images/gallery/ibague-podio-infantil.jpg", alt: "Premiación de la categoría infantil en Ibagué", width: 720, height: 1280 },
  { id: 10, src: "/images/gallery/ibague-podio-2.jpg", alt: "Medallistas en el podio de la competencia en Ibagué", width: 720, height: 1280 },
  { id: 11, src: "/images/gallery/gallery-4.jpg", alt: "Deportistas formados con las banderas en la ceremonia de apertura", width: 960, height: 1280 },
  { id: 12, src: "/images/gallery/ibague-podio-3.jpg", alt: "Deportista de la Liga recibiendo su medalla en Ibagué", width: 720, height: 1280 },
  { id: 13, src: "/images/gallery/gallery-6.jpg", alt: "Deportistas en el podio de Manizales con las banderas de Cundinamarca y Caldas", width: 1280, height: 960 },
  { id: 14, src: "/images/gallery/ibague-podio-4.jpg", alt: "Podio de premiación en el coliseo de Ibagué", width: 720, height: 1280 },
];
