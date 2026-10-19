"use client";

import { motion } from "framer-motion";
import { site } from "@/lib/data";
import { HeroPortrait } from "@/components/HeroPortrait";

export function Hero() {
  return (
    <section
      id="top"
      className="atmosphere grain relative flex min-h-[100svh] flex-col overflow-x-clip pb-12 pt-24 md:pb-24 md:pt-28"
    >
      <div className="section-pad relative z-10 flex flex-1 flex-col">
        <div className="container-narrow w-full">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-mono text-sm uppercase tracking-[0.2em] text-accent md:text-base md:tracking-[0.22em]"
          >
            {site.role}
          </motion.p>
        </div>

        <div className="container-narrow mt-6 flex flex-1 items-start sm:mt-8 md:mt-0 md:items-center">
          <div className="grid w-full items-center gap-10 sm:gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(260px,0.9fr)] lg:gap-14 xl:gap-20">
            <div className="min-w-0 max-w-[34rem] lg:max-w-none">
              <motion.h1
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.7,
                  delay: 0.18,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="font-display text-[clamp(2.15rem,8.5vw,4.25rem)] font-bold leading-[1.08] tracking-[-0.02em] text-ink"
              >
                {site.name}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.65,
                  delay: 0.32,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-5 max-w-[32rem] text-[0.95rem] leading-[1.7] text-ink-soft md:mt-6 md:text-base md:leading-[1.75]"
              >
                {site.tagline}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-8 flex flex-wrap items-center gap-3 sm:mt-9 sm:gap-4"
              >
                <a
                  href="#work"
                  className="inline-flex items-center justify-center bg-ink px-6 py-3 text-sm font-semibold text-paper-elevated transition-colors hover:bg-accent"
                >
                  View work
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center border border-ink/20 px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  Get in touch
                </a>
              </motion.div>
            </div>

            <HeroPortrait />
          </div>
        </div>
      </div>
    </section>
  );
}
