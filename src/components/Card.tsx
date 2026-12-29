import { ReactNode } from "react";
import clsx from "clsx";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export default function Card({ children, className }: CardProps) {
  return (
    <div
      className={clsx(
        "group rounded-2xl border border-white/10 bg-brand-slate/70 p-6 backdrop-blur-sm transition-[transform,border-color] duration-200 ease-out",
        "hover:border-brand-yellow/40 motion-safe:hover:-translate-y-0.5",
        className
      )}
    >
      {children}
    </div>
  );
}