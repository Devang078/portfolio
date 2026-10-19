"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { experience, experienceSection } from "@/lib/data";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

const PREVIEW_COUNT = 4;

export function Experience() {
  const [expanded, setExpanded] = useState(false);
  const reduce = useReducedMotion();
  const visible = expanded
    ? experience.highlights
    : experience.highlights.slice(0, PREVIEW_COUNT);
  const hasMore = experience.highlights.length > PREVIEW_COUNT;

  return (
    <section id="experience" className="section-pad section-y border-t border-line">
      <div className="container-narrow">
        <SectionHeader
          eyebrow={experienceSection.eyebrow}
          heading={experienceSection.heading}
        />

        <Reveal delay={0.08} className="mt-12 md:mt-14">
          <motion.article
            whileHover={
              reduce
                ? undefined
                : {
                    y: -4,
                    transition: { type: "spring", stiffness: 380, damping: 28 },
                  }
            }
            className="group relative overflow-hidden border border-line bg-paper-elevated transition-[border-color,box-shadow] duration-300 hover:border-accent/40 hover:shadow-[0_18px_40px_-28px_rgba(26,28,30,0.25)]"
          >
            <span
              aria-hidden
              className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100"
            />

            <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10">
              <div className="lg:col-span-4">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                  {experience.period}
                </p>
                <h3 className="mt-3 font-display text-[clamp(1.35rem,4vw,1.5rem)] font-bold tracking-tight text-ink md:text-2xl">
                  {experience.title}
                </h3>
                <p className="mt-2 text-base leading-snug text-ink-soft">
                  {experience.company}
                </p>
                <p className="mt-1 text-sm text-muted">{experience.location}</p>
              </div>

              <div className="lg:col-span-8">
                <ul className="space-y-4">
                  {visible.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-sm leading-relaxed text-ink-soft md:text-[15px]"
                    >
                      <span
                        aria-hidden
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      {item}
                    </li>
                  ))}
                </ul>

                {hasMore ? (
                  <button
                    type="button"
                    onClick={() => setExpanded((v) => !v)}
                    aria-expanded={expanded}
                    className="mt-7 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-accent transition-opacity hover:opacity-80"
                  >
                    <span aria-hidden className="h-px w-5 bg-current" />
                    {expanded ? "Show less" : "Explore experience"}
                  </button>
                ) : null}
              </div>
            </div>
          </motion.article>
        </Reveal>
      </div>
    </section>
  );
}
