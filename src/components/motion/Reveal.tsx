"use client";

import * as m from "motion/react-m";

type Props = { children: React.ReactNode; className?: string };

// Seule la position est animée : le texte reste visible même sans JavaScript.
export function Reveal({ children, className = "" }: Props) {
  return (
    <m.div
      className={`motion-reduce:transform-none! ${className}`}
      initial={{ y: 28 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      {children}
    </m.div>
  );
}
