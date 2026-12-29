import clsx from "clsx";

import { FlagMark } from "@/components/decor/Decor";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionTitle({
  title,
  subtitle,
  align = "left",
  className,
}: SectionTitleProps) {
  return (
    <div
      className={clsx(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <FlagMark className={clsx("mb-5", align === "center" && "mx-auto")} />
      <h2 className="break-words hyphens-auto text-3xl font-bold uppercase leading-none tracking-tight text-white xs:text-4xl md:text-6xl">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-5 text-lg leading-8 text-gray-300">{subtitle}</p>
      )}
    </div>
  );
}
