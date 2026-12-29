"use client";

import * as m from "motion/react-m";

export function AnimatedCard({ children }: { children: React.ReactNode }) {
  return (
    <m.div
      className="h-full motion-reduce:transform-none!"
      initial={{ y: 20 }}
      whileInView={{ y: 0 }}
      whileHover={{ y: -5 }}
      viewport={{ once: true }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      {children}
    </m.div>
  );
}
