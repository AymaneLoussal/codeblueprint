"use client";

import { LazyMotion, MotionConfig } from "motion/react";

// Les fonctions d'animation sont chargées à part, après le contenu.
const loadFeatures = () =>
  import("./features").then((module) => module.default);

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      {/* "user" suit la préférence système « réduire les animations » */}
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
