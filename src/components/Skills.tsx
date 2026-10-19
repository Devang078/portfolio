"use client";

import { useState } from "react";
import { skillGroups, skillsSection } from "@/lib/data";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

const tabShort: Record<string, string> = {
  Languages: "Languages",
  "Backend Engineering": "Backend",
  "Frontend Development": "Frontend",
  "AI & Retrieval Systems": "AI & RAG",
  "Data & Infrastructure": "Data",
  "Security & Tools": "Security",
};

export function Skills() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section id="skills" className="section-pad section-y border-t border-line">
      <div className="container-narrow">
        <SectionHeader
          eyebrow={skillsSection.eyebrow}
          heading={skillsSection.heading}
          support={skillsSection.support}
        />

        <Reveal delay={0.06} className="mt-10">
          <div
            className="flex flex-wrap gap-2 border-b border-line pb-6"
            role="tablist"
            aria-label="Skill categories"
          >
            <button
              type="button"
              role="tab"
              aria-selected={active === null}
              onClick={() => setActive(null)}
              className={`border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
                active === null
                  ? "border-ink bg-ink text-paper-elevated"
                  : "border-line bg-transparent text-muted hover:border-ink/30 hover:text-ink"
              }`}
            >
              All
            </button>
            {skillGroups.map((group) => (
              <button
                key={group.label}
                type="button"
                role="tab"
                aria-selected={active === group.label}
                onClick={() =>
                  setActive((prev) => (prev === group.label ? null : group.label))
                }
                className={`border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
                  active === group.label
                    ? "border-accent bg-accent text-paper-elevated"
                    : "border-line bg-transparent text-muted hover:border-accent/40 hover:text-accent"
                }`}
              >
                <span className="sm:hidden">{tabShort[group.label] ?? group.label}</span>
                <span className="hidden sm:inline">{group.label}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => {
            const isDimmed = active !== null && active !== group.label;
            const isFocused = active === group.label;

            return (
              <Reveal key={group.label} delay={0.04 * i} className="h-full">
                <div
                  className={`group relative flex h-full flex-col overflow-hidden border p-5 transition-[opacity,border-color,box-shadow,transform] duration-300 sm:p-6 ${
                    isDimmed
                      ? "border-line bg-paper-elevated/60 opacity-35"
                      : isFocused
                        ? "border-accent/50 bg-paper-elevated shadow-[0_16px_40px_-28px_rgba(26,28,30,0.28)]"
                        : "border-line bg-paper-elevated hover:-translate-y-1 hover:border-accent/35 hover:shadow-[0_16px_40px_-28px_rgba(26,28,30,0.25)]"
                  }`}
                >
                  <span
                    aria-hidden
                    className={`absolute inset-x-0 top-0 h-[2px] origin-left bg-accent transition-transform duration-500 ${
                      isFocused ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />

                  <h3 className="font-display text-lg font-bold tracking-tight text-ink">
                    {group.label}
                  </h3>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li key={item}>
                        <span
                          tabIndex={0}
                          className="inline-flex cursor-default border border-line bg-paper px-2.5 py-1.5 text-[13px] leading-none text-ink-soft outline-none transition-all duration-200 hover:border-accent hover:bg-ink hover:text-paper-elevated focus-visible:border-accent focus-visible:bg-ink focus-visible:text-paper-elevated"
                        >
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
