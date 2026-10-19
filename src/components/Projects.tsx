"use client";

import { motion, useReducedMotion } from "framer-motion";
import { projects, workSection } from "@/lib/data";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

type Project = (typeof projects)[number];

function ProjectCard({
  project,
  delay = 0,
  tone = "light",
}: {
  project: Project;
  delay?: number;
  tone?: "light" | "ink";
}) {
  const reduce = useReducedMotion();
  const isInk = tone === "ink";

  return (
    <Reveal delay={delay} className="h-full">
      <motion.article
        whileHover={
          reduce
            ? undefined
            : { y: -6, transition: { type: "spring", stiffness: 380, damping: 28 } }
        }
        className={`group relative flex h-full flex-col overflow-hidden border transition-[border-color,box-shadow] duration-300 ${
          isInk
            ? "border-ink/15 bg-ink text-paper-elevated hover:border-accent-bright hover:shadow-[0_22px_50px_-24px_rgba(31,122,140,0.45)]"
            : "border-line bg-paper text-ink hover:border-accent/40 hover:shadow-[0_22px_50px_-28px_rgba(26,28,30,0.3)]"
        }`}
      >
        <span
          aria-hidden
          className={`pointer-events-none absolute -right-1 -top-2 font-display text-[6.5rem] font-extrabold leading-none tracking-tighter transition-all duration-500 ${
            isInk
              ? "text-paper-elevated/[0.06] group-hover:translate-x-[-4px] group-hover:text-accent-bright/20"
              : "text-ink/[0.04] group-hover:translate-x-[-4px] group-hover:text-accent/15"
          }`}
        >
          {project.index}
        </span>

        <span
          aria-hidden
          className={`absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100 ${
            isInk ? "bg-accent-bright" : "bg-accent"
          }`}
        />

        <div className="relative flex flex-1 flex-col p-6 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p
              className={`font-mono text-[10px] uppercase tracking-[0.16em] ${
                isInk ? "text-accent-bright" : "text-accent"
              }`}
            >
              {project.index} / {project.category}
            </p>
            <span
              className={`font-mono text-[10px] uppercase tracking-[0.14em] ${
                isInk ? "text-paper-elevated/45" : "text-muted"
              }`}
            >
              {project.tag}
            </span>
          </div>

          <h3
            className={`mt-5 font-display text-xl font-bold tracking-tight transition-colors duration-300 md:text-[1.35rem] ${
              isInk
                ? "text-paper-elevated group-hover:text-accent-bright"
                : "text-ink group-hover:text-accent"
            }`}
          >
            {project.title}
          </h3>
          <p
            className={`mt-2 font-mono text-[10px] uppercase tracking-[0.14em] ${
              isInk ? "text-paper-elevated/50" : "text-muted"
            }`}
          >
            {project.role}
          </p>

          <p
            className={`mt-4 text-sm leading-relaxed ${
              isInk ? "text-paper-elevated/75" : "text-ink-soft"
            }`}
          >
            {project.description}
          </p>

          <ul
            className={`mt-6 space-y-3 border-t pt-5 ${
              isInk ? "border-paper-elevated/15" : "border-line"
            }`}
          >
            {project.points.map((point) => (
              <li
                key={point.label}
                className="grid grid-cols-1 gap-1 text-sm sm:grid-cols-[5.5rem_minmax(0,1fr)] sm:gap-3"
              >
                <span
                  className={`font-mono text-[10px] uppercase tracking-[0.12em] ${
                    isInk ? "text-accent-bright" : "text-accent"
                  }`}
                >
                  {point.label}
                </span>
                <span
                  className={`min-w-0 leading-relaxed ${
                    isInk ? "text-paper-elevated/70" : "text-ink-soft"
                  }`}
                >
                  {point.text}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-6">
            <p
              className={`font-mono text-[10px] uppercase tracking-wider ${
                isInk ? "text-paper-elevated/45" : "text-muted"
              }`}
            >
              {project.stack.join("  ·  ")}
            </p>
          </div>
        </div>
      </motion.article>
    </Reveal>
  );
}

export function Projects() {
  return (
    <section
      id="work"
      className="section-pad section-y border-t border-line bg-paper-elevated"
    >
      <div className="container-narrow">
        <SectionHeader
          eyebrow={workSection.eyebrow}
          heading={workSection.heading}
          support={workSection.support}
        />

        <div className="mt-12 grid grid-cols-1 gap-5 md:mt-14 md:grid-cols-2 md:gap-6">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.title}
              project={project}
              delay={0.05 * i}
              tone={i % 2 === 1 ? "ink" : "light"}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
