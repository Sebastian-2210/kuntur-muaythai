import clsx from "clsx";

/**
 * Elementos gráficos de identidad cundinamarquesa. Todos son decorativos
 * (aria-hidden) y se usan con moderación: no compiten con el contenido.
 */

/**
 * Franja muisca: greca escalonada en oro + rombo celeste con punto carmesí,
 * motivos recurrentes en la orfebrería y los textiles muiscas. El patrón vive
 * en globals.css (.muisca-band) como SVG repetido.
 */
export function MuiscaBand({ className }: { className?: string }) {
  return <div aria-hidden className={clsx("muisca-band", className)} />;
}

/**
 * Silueta de la cordillera andina en dos capas. Se apoya en el borde inferior
 * de su contenedor (que debe ser `relative`).
 */
export function AndesRidge({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 160"
      preserveAspectRatio="none"
      className={clsx("pointer-events-none absolute inset-x-0 bottom-0 w-full", className)}
    >
      <path
        className="fill-brand-navy"
        d="M0 160V96l80-38 70 30 96-62 88 54 64-30 110 66 92-58 74 34 104-80 96 70 70-28 100 58 88-46 86 40 92-52 76 36 54-20v130z"
      />
      <path
        className="fill-current"
        d="M0 160v-34l110-36 84 28 120-48 96 44 118-30 92 36 128-58 102 50 90-20 120 42 96-34 110 30 98-24 76 20v80z"
      />
    </svg>
  );
}

/** Acento tricolor (celeste, oro, carmesí) para encabezados. */
export function FlagMark({ className }: { className?: string }) {
  return (
    <span aria-hidden className={clsx("flex h-1.5 w-14 overflow-hidden rounded-full", className)}>
      <span className="flex-1 bg-brand-blue" />
      <span className="flex-1 bg-brand-yellow" />
      <span className="flex-1 bg-brand-red" />
    </span>
  );
}
