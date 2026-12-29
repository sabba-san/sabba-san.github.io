"use client";

import { motion, useReducedMotion } from "motion/react";
import { staggerContainer, fadeUp } from "@/lib/motion";

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="px-6 pt-40 pb-24 md:pt-52 md:pb-32">
      <motion.div
        variants={reduce ? undefined : staggerContainer}
        initial={reduce ? false : "hidden"}
        animate="visible"
        className="max-w-6xl mx-auto"
      >
        <motion.h1
          variants={reduce ? undefined : fadeUp}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold tracking-[-0.04em] leading-[0.95] text-balance"
        >
          Ahmad Abbas
          <span className="block mt-4 text-3xl sm:text-4xl md:text-5xl text-muted font-light tracking-[-0.03em]">
            Full-stack apps with AI inside.
          </span>
        </motion.h1>

        <motion.p
          variants={reduce ? undefined : fadeUp}
          className="mt-10 max-w-[38rem] text-lg sm:text-xl text-muted leading-relaxed text-pretty"
        >
          Final-year IT student at UUM. I build web apps that put LLMs to work:
          legal guidance for property defect claims, cited answers from
          university circulars, and course platforms.{" "}
          <span className="text-foreground">
            Open to junior AI, automation and full-stack roles from March 2027.
          </span>
        </motion.p>

        <motion.div
          variants={reduce ? undefined : fadeUp}
          className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4"
        >
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-foreground text-background text-sm font-medium transition-[opacity,transform] duration-300 hover:opacity-85 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            View projects
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 5v14" />
              <path d="m19 12-7 7-7-7" />
            </svg>
          </a>
          <a
            href="mailto:abbasabudzarr@gmail.com"
            className="text-sm font-medium underline decoration-border decoration-1 underline-offset-[6px] transition-colors duration-300 hover:decoration-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded"
          >
            abbasabudzarr@gmail.com
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
