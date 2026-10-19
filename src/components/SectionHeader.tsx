import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function SectionHeader({
  eyebrow,
  heading,
  support,
  align = "left",
}: {
  eyebrow: string;
  heading: string;
  support?: ReactNode;
  align?: "left" | "center";
}) {
  return (
    <Reveal
      className={align === "center" ? "mx-auto max-w-3xl text-center" : undefined}
    >
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
        {eyebrow}
      </p>
      <h2 className="mt-3 max-w-3xl font-display text-[clamp(1.75rem,5vw,2.25rem)] font-bold tracking-tight text-ink md:text-4xl">
        {heading}
      </h2>
      {support ? (
        <p className="mt-4 max-w-2xl text-[0.95rem] leading-relaxed text-ink-soft md:text-base">
          {support}
        </p>
      ) : null}
    </Reveal>
  );
}
