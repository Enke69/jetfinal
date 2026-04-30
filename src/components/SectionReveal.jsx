"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

/**
 * Scroll хийхэд section-ийг зөөлөн гаргаж ирэх wrapper.
 * Hero дээр хэрэглэхгүй.
 */
export default function SectionReveal({ children, delay = 0 }) {
  const [isSmallScreen, setIsSmallScreen] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const smallMq = window.matchMedia("(max-width: 767.98px)");
    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      setIsSmallScreen(smallMq.matches);
      setPrefersReducedMotion(reducedMq.matches);
    };

    update();
    smallMq.addEventListener("change", update);
    reducedMq.addEventListener("change", update);

    return () => {
      smallMq.removeEventListener("change", update);
      reducedMq.removeEventListener("change", update);
    };
  }, []);

  if (prefersReducedMotion) {
    return <div>{children}</div>;
  }

  const initialY = isSmallScreen ? 10 : 24;
  const duration = isSmallScreen ? 0.38 : 0.65;
  const viewportAmount = isSmallScreen ? 0.12 : 0.2;

  return (
    <motion.div
      initial={{ opacity: 0, y: initialY }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: viewportAmount }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
