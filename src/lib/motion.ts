import type { Variants } from "motion/react";

export const easeOutExpo = [0.16, 1, 0.3, 1] as const;

// Starts visible (no opacity 0) so the server-rendered page is readable before JS loads.
export const fadeUp: Variants = {
  hidden: { y: 18, filter: "blur(4px)" },
  visible: {
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: easeOutExpo },
  },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};
