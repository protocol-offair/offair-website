"use client";

import React from "react";
import { LazyMotion, domAnimation, m, useScroll, useSpring } from "framer-motion";

export function ProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 150, damping: 24, mass: 0.2 });

  return (
    <LazyMotion features={domAnimation}>
      <m.div className="fixed left-0 top-0 z-[60] h-1 origin-left bg-[var(--lime)]" style={{ scaleX, width: "100%" }} />
    </LazyMotion>
  );
}
