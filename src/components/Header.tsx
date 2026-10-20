"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useId, useRef, useState } from "react";
import { LogoWordmark } from "@/components/Logo";
import { site } from "@/lib/data";

const links = [
  { href: "#experience", label: "Experience", id: "experience" },
  { href: "#work", label: "Work", id: "work" },
  { href: "#skills", label: "Skills", id: "skills" },
  { href: "#services", label: "Services", id: "services" },
  { href: "#contact", label: "Contact", id: "contact" },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const reduce = useReducedMotion();
  const menuId = useId();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      // At the very top (hero), clear section highlight so the page feels settled
      if (y < 80) setActive("");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter(Boolean) as HTMLElement[];

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Don't fight the hero/top state
        if (window.scrollY < 80) {
          setActive("");
          return;
        }
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.1, 0.25, 0.5] },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;

    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);

    const t = window.setTimeout(() => firstLinkRef.current?.focus(), 50);

    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(t);
      menuButtonRef.current?.focus();
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <>
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-paper-elevated"
      >
        Skip to content
      </a>

      <motion.header
        initial={reduce ? false : { opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className={`section-pad fixed inset-x-0 top-0 z-50 transition-[background,box-shadow,backdrop-filter,border-color] duration-300 ${
          scrolled || open
            ? "border-b border-line bg-paper-elevated/90 shadow-[0_1px_0_rgba(26,28,30,0.05)] backdrop-blur-md"
            : "border-b border-transparent bg-paper/70 backdrop-blur-[2px]"
        }`}
      >
        <div className="container-narrow flex h-16 items-center justify-between gap-3 md:h-[4.25rem]">
          <div className="min-w-0 select-none">
            <LogoWordmark size={40} name={site.name} subtitle={site.role} />
          </div>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {links.map((link) => {
              const isActive = active === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative px-3.5 py-2 text-sm font-medium transition-colors outline-none focus-visible:text-ink ${
                    isActive ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                  aria-current={isActive ? "true" : undefined}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId={reduce ? undefined : "nav-underline"}
                      className="absolute inset-x-3.5 -bottom-0.5 h-px bg-accent"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <button
            ref={menuButtonRef}
            type="button"
            className="relative flex h-10 w-10 items-center justify-center border border-ink/15 text-ink transition-colors hover:border-ink/30 lg:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? "Close" : "Menu"}</span>
            <span
              aria-hidden
              className={`absolute h-px w-4 bg-current transition-transform duration-300 ${
                open ? "translate-y-0 rotate-45" : "-translate-y-1.5"
              }`}
            />
            <span
              aria-hidden
              className={`absolute h-px w-4 bg-current transition-opacity duration-200 ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              aria-hidden
              className={`absolute h-px w-4 bg-current transition-transform duration-300 ${
                open ? "translate-y-0 -rotate-45" : "translate-y-1.5"
              }`}
            />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id={menuId}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <button
              type="button"
              className="absolute inset-0 bg-ink/25 backdrop-blur-[2px]"
              aria-label="Close menu"
              onClick={closeMenu}
            />
            <motion.nav
              initial={reduce ? false : { y: -12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={reduce ? undefined : { y: -8, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-16 border-b border-line bg-paper-elevated px-5 pb-6 pt-4 shadow-sm md:top-[4.25rem]"
              aria-label="Mobile"
            >
              <ul className="flex flex-col">
                {links.map((link, i) => {
                  const isActive = active === link.id;
                  return (
                    <li key={link.href}>
                      <a
                        ref={i === 0 ? firstLinkRef : undefined}
                        href={link.href}
                        onClick={closeMenu}
                        className={`flex items-center justify-between border-b border-line py-4 text-lg font-semibold outline-none focus-visible:text-accent last:border-b-0 ${
                          isActive ? "text-accent" : "text-ink"
                        }`}
                        aria-current={isActive ? "true" : undefined}
                      >
                        {link.label}
                        <span
                          aria-hidden
                          className="font-mono text-xs font-normal text-muted"
                        >
                          0{i + 1}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
