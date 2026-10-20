import { logoMark } from "@/lib/logoMark";

type LogoMarkProps = {
  className?: string;
  /** Visual size in pixels (width and height). */
  size?: number;
  title?: string;
  /** When true, hide from assistive tech (parent provides the label). */
  decorative?: boolean;
};

/**
 * Serif DS monogram — navy letterforms on the page’s light field.
 */
export function LogoMark({
  className,
  size = 40,
  title = "Devang Sharma",
  decorative = false,
}: LogoMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox={logoMark.viewBox}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role={decorative ? "presentation" : "img"}
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : title}
    >
      {!decorative ? <title>{title}</title> : null}
      <path fill={logoMark.fill} fillRule="evenodd" d={logoMark.path} />
    </svg>
  );
}

export function LogoWordmark({
  className,
  size = 40,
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
