"use client";

import { motion, useReducedMotion } from "framer-motion";

// Flowing gold ribbons echoing the logo's curves; they draw themselves in, then drift.
export function RibbonArt({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  // The top ribbon was removed so no line crosses the hero copy. The remaining two
  // are confined to a band at the bottom of the hero, below the text, at every breakpoint.
  const paths = [
    "M-50 600 C 260 470, 460 700, 760 540 S 1200 330, 1500 450",
    "M-50 680 C 300 560, 520 760, 820 610 S 1220 420, 1500 520",
  ];
  return (
    <svg viewBox="0 320 1440 460" preserveAspectRatio="none" aria-hidden="true" focusable="false" className={`pointer-events-none absolute inset-x-0 bottom-0 h-36 w-full sm:h-48 ${className}`}>
      <defs>
        <linearGradient id="ribbon" x1="0" x2="1">
          <stop offset="0" stopColor="#d4af37" stopOpacity="0" />
          <stop offset="0.45" stopColor="#d9c9a8" stopOpacity="0.9" />
          <stop offset="1" stopColor="#d4af37" stopOpacity="0" />
        </linearGradient>
      </defs>
      {paths.map((d, i) => (
        <motion.path key={i} d={d} fill="none" stroke="url(#ribbon)" strokeWidth={i === 0 ? 2.2 : 1.2} vectorEffect="non-scaling-stroke"
          initial={reduce ? false : { pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 - (i + 1) * 0.2 }}
          transition={{ duration: 2.6, delay: 0.3 + (i + 1) * 0.25, ease: [0.22, 1, 0.36, 1] }} />
      ))}
    </svg>
  );
}
