"use client";

import { LazyMotion } from "motion/react";

// Les fonctions d'animation sont chargées à part, après le contenu.
const loadFeatures = () => import("./features").then((module) => module.default);

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      {children}
    </LazyMotion>
  );
}
