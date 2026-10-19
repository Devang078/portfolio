"use client";

import { motion, useReducedMotion } from "framer-motion";
import { services, servicesSection } from "@/lib/data";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function Services() {
  const reduce = useReducedMotion();

  return (
    <section
      id="services"
      className="section-pad section-y border-t border-line bg-paper-elevated"
    >
      <div className="container-narrow">
        <SectionHeader
          eyebrow={servicesSection.eyebrow}
          heading={servicesSection.heading}
          support={servicesSection.support}
        />

        <div className="mt-12 grid grid-cols-1 gap-5 md:mt-14 md:grid-cols-2 md:gap-6">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={0.05 * i} className="h-full">
              <motion.article
                whileHover={
                  reduce
                    ? undefined
                    : {
                        y: -6,
                        transition: { type: "spring", stiffness: 380, damping: 28 },
                      }
                }
                className="group relative flex h-full flex-col overflow-hidden border border-line bg-paper p-6 transition-[border-color,box-shadow] duration-300 hover:border-accent/40 hover:shadow-[0_18px_40px_-28px_rgba(26,28,30,0.28)] sm:p-7"
              >
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100"
                />

                <span className="font-mono text-xs text-accent">{service.index}</span>

                <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-ink transition-colors duration-300 group-hover:text-accent">
                  {service.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft md:text-[15px]">
                  {service.description}
                </p>
                <p className="mt-6 font-mono text-[10px] uppercase tracking-wider text-muted transition-colors duration-300 group-hover:text-ink-soft">
                  {service.stack.join("  ·  ")}
                </p>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
