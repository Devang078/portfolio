"use client";

import { useId } from "react";

type LogoMarkProps = {
  className?: string;
  /** Visual size in pixels (width & height). */
  size?: number;
  title?: string;
  /** When true, hide from assistive tech (parent provides the label). */
  decorative?: boolean;
};

/**
 * DS ligature — Ocean Graphite palette.
 * Graphite plate, ivory strokes, ocean accent.
 */
export function LogoMark({
  className,
  size = 36,
  title = "Devang Sharma",
  decorative = false,
}: LogoMarkProps) {
  const uid = useId().replace(/:/g, "");
  const plateId = `ds-plate-${uid}`;
  const strokeId = `ds-stroke-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role={decorative ? "presentation" : "img"}
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : title}
    >
      {!decorative ? <title>{title}</title> : null}

      <defs>
        <linearGradient
          id={plateId}
          x1="8"
          y1="4"
          x2="34"
          y2="38"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#22262a" />
          <stop offset="0.55" stopColor="#1a1c1e" />
          <stop offset="1" stopColor="#15171a" />
        </linearGradient>
        <linearGradient
          id={strokeId}
          x1="12"
          y1="10"
          x2="30"
          y2="30"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#f4f5f7" />
          <stop offset="1" stopColor="#d9e4ea" />
        </linearGradient>
      </defs>

      {/* Graphite plate */}
      <rect x="2.5" y="2.5" width="35" height="35" rx="5.5" fill={`url(#${plateId})`} />

      {/* Ocean rim */}
      <rect
        x="2.5"
        y="2.5"
        width="35"
        height="35"
        rx="5.5"
        stroke="#1f7a8c"
        strokeOpacity="0.55"
        strokeWidth="1.35"
      />

      {/* Inner hairline */}
      <rect
        x="5"
        y="5"
        width="30"
        height="30"
        rx="3.5"
        stroke="#d9e4ea"
        strokeOpacity="0.16"
        strokeWidth="1"
      />

      {/* Shared stem */}
      <path
        d="M13.25 11.25v17.5"
        stroke={`url(#${strokeId})`}
        strokeWidth="1.9"
        strokeLinecap="round"
      />

      {/* D bowl */}
      <path
        d="M13.25 11.25h5.1c4.85 0 8.15 3.35 8.15 8.75s-3.3 8.75-8.15 8.75h-5.1"
        stroke={`url(#${strokeId})`}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* S ligature */}
      <path
        d="M27.4 14.1c-.2-1.85-1.7-3.05-3.95-3.05-2.45 0-3.95 1.2-3.95 3.05 0 1.75 1.2 2.6 3.55 3.2l2.05.55c2.85.75 4.45 2.05 4.45 4.55 0 2.95-2.5 4.85-5.95 4.85-3.15 0-5.35-1.55-5.85-4.05"
        stroke={`url(#${strokeId})`}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Ocean period */}
      <circle cx="29.35" cy="28.15" r="1.7" fill="#2b9aad" />
      <circle cx="29.35" cy="28.15" r="0.65" fill="#1a1c1e" opacity="0.35" />
    </svg>
  );
}

export function LogoWordmark({
  className,
  size = 36,
  name = "Devang Sharma",
  subtitle,
  decorative = true,
}: LogoMarkProps & { name?: string; subtitle?: string }) {
  return (
    <span className={`inline-flex min-w-0 items-center gap-2.5 sm:gap-3 ${className ?? ""}`}>
      <LogoMark size={size} title={name} decorative={decorative} />
      <span
        className="flex min-w-0 flex-col leading-none"
        aria-hidden={decorative || undefined}
      >
        <span className="truncate font-display text-[15px] font-bold tracking-tight text-ink md:text-base">
          {name}
        </span>
        {subtitle ? (
          <span className="mt-1 hidden font-mono text-[10px] uppercase tracking-[0.14em] text-muted sm:block">
            {subtitle}
          </span>
        ) : null}
      </span>
    </span>
  );
}
