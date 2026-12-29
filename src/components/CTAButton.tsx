import Link from "next/link";
import clsx from "clsx";

interface CTAButtonProps {
  children: React.ReactNode;
  href: string;
  variant?: "primary" | "secondary" | "outline";
  className?: string;
}

const variants = {
  primary: "bg-brand-yellow text-brand-black hover:brightness-110",
  secondary: "bg-brand-red text-white hover:brightness-110",
  outline: "border border-white text-white hover:bg-white hover:text-brand-black",
};

// Feedback al presionar (scale 0.97), no al pasar el mouse: un botón debe
// sentirse "oído" cuando se pulsa, no inflarse al pasar el cursor.
const base =
  "inline-flex items-center justify-center rounded-xl px-6 py-3 font-semibold " +
  "transition-[transform,filter,background-color,color] duration-150 ease-out " +
  "motion-safe:active:scale-[0.97]";

export default function CTAButton({
  children,
  href,
  variant = "primary",
  className,
}: CTAButtonProps) {
  const classes = clsx(base, variants[variant], className);

  if (href.startsWith("http")) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
