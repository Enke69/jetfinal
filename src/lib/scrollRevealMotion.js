/** Scroll-into-view reveal — smooth ease, нэг удаа ажиллана. */
export const scrollEase = [0.22, 1, 0.36, 1];

/** Хэсгийн ихийг харагдуулахад л илэрнэ (хэт эрт ажиллахаас сэргийлнэ) */
export const scrollViewport = {
  once: true,
  amount: 0.32,
  margin: "0px",
};

/** Accepted Worldwide — negative margin: root багасаж, илүү гүн орж ирэхэд л илэрнэ */
export const scrollViewportTight = {
  once: true,
  amount: 0.42,
  margin: "-12% 0px -14% 0px",
};

export const blockReveal = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.88, ease: scrollEase },
  },
};

export const staggerWrap = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.16,
    },
  },
};

export const itemReveal = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.74, ease: scrollEase },
  },
};

export const rowReveal = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: scrollEase },
  },
};

/** @param {boolean | null} reducedMotion @param {object} [viewport] */
export function scrollMotionProps(reducedMotion, viewport) {
  const off = Boolean(reducedMotion);
  const vp = viewport ?? scrollViewport;
  return {
    initial: off ? false : "hidden",
    whileInView: off ? undefined : "show",
    viewport: off ? undefined : vp,
  };
}
