"use client";

import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { useRef, type PointerEvent } from "react";
import { site } from "@/lib/data";

const ease = [0.22, 1, 0.36, 1] as const;

export function HeroPortrait() {
  const reducedMotion = useReducedMotion();
  const frameRef = useRef<HTMLDivElement>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 120, damping: 18, mass: 0.4 });
  const springY = useSpring(my, { stiffness: 120, damping: 18, mass: 0.4 });

  const rotateX = useTransform(springY, [-0.5, 0.5], [3.5, -3.5]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-4.5, 4.5]);
  const imgX = useTransform(springX, [-0.5, 0.5], [5, -5]);
  const imgY = useTransform(springY, [-0.5, 0.5], [3, -3]);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.figure
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.28, ease }}
      className="hero-portrait group relative mx-auto w-full max-w-[320px] sm:max-w-[360px] lg:mx-0 lg:max-w-none"
      aria-label={`${site.name}, ${site.role}`}
      style={{ perspective: 1000 }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-[12%] -z-10 rounded-[40%] bg-[radial-gradient(ellipse_at_center,var(--accent-glow)_0%,transparent_68%)] opacity-80"
      />

      <motion.div
        aria-hidden
        initial={{ opacity: 0, x: -10, y: -10 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.7, delay: 0.45, ease }}
        className="absolute inset-[7%] translate-x-3 translate-y-3 bg-accent/12 sm:translate-x-4 sm:translate-y-4"
      />

      <motion.div
        ref={frameRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={
          reducedMotion
            ? undefined
            : { rotateX, rotateY, transformStyle: "preserve-3d" }
        }
        className="hero-portrait__frame relative aspect-[798/1024] overflow-hidden bg-ink/5 will-change-transform"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-20 ring-1 ring-ink/10 ring-inset"
        />

        <span aria-hidden className="hero-portrait__tick hero-portrait__tick--tl" />
        <span aria-hidden className="hero-portrait__tick hero-portrait__tick--tr" />
        <span aria-hidden className="hero-portrait__tick hero-portrait__tick--bl" />
        <span aria-hidden className="hero-portrait__tick hero-portrait__tick--br" />

        <div className="absolute inset-0 overflow-hidden">
          {/* Slow entrance zoom-out — keeps parallax / hover on the inner layer */}
          <motion.div
            className="absolute inset-0 origin-center will-change-transform"
            initial={reducedMotion ? false : { scale: 1.22 }}
            animate={{ scale: 1 }}
            transition={{
              duration: 3.2,
              delay: 0.2,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <motion.div
              className="absolute inset-0"
              style={reducedMotion ? undefined : { x: imgX, y: imgY }}
              animate={reducedMotion ? undefined : { y: [0, -4, 0] }}
              transition={
                reducedMotion
                  ? undefined
                  : {
                      duration: 8,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }
              }
            >
              <Image
                src="/portrait-full.jpg"
                alt={`${site.name} — full-stack developer`}
                fill
                priority
                sizes="(max-width: 1024px) 360px, 400px"
                className="object-contain object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
              />
            </motion.div>
          </motion.div>
        </div>

        {!reducedMotion && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 z-10 translate-x-[-120%] bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 transition-[transform,opacity] duration-700 ease-out group-hover:translate-x-[120%] group-hover:opacity-100"
          />
        )}
      </motion.div>

      <div
        aria-hidden
        className="mx-auto mt-1 h-3 w-[68%] rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgba(26,28,30,0.16)_0%,transparent_72%)] blur-[2px] transition-transform duration-500 group-hover:scale-x-110"
      />
    </motion.figure>
  );
}
