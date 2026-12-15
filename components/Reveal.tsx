"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { useLowPower } from "@/lib/use-low-power";

const ease = [0.22, 1, 0.36, 1] as const;

// Fade-and-rise as a block enters the viewport.
export function Reveal({ children, delay = 0, className = "", as = "div", y = 28 }: { children: React.ReactNode; delay?: number; className?: string; as?: "div" | "li"; y?: number }) {
  const reduce = useReducedMotion();
  const M = as === "li" ? motion.li : motion.div;
  return (
    <M className={className} initial={reduce ? false : { opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.8, delay, ease }}>
      {children}
    </M>
  );
}

// Headline revealed word by word from behind a mask. Plain text is kept for screen readers.
export function SplitHeading({ text, as: Tag = "h2", className = "", delay = 0, immediate = false, id }: { text: string; as?: "h1" | "h2" | "h3"; className?: string; delay?: number; immediate?: boolean; id?: string }) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const M = motion[Tag];
  return (
    <M id={id} className={className} aria-label={text}
      initial="hidden" {...(immediate ? { animate: "show" } : { whileInView: "show", viewport: { once: true, margin: "-80px" } })}
      transition={{ staggerChildren: 0.07, delayChildren: delay }}>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span className="inline-block"
            variants={{ hidden: reduce ? {} : { y: "110%", rotate: 4 }, show: { y: 0, rotate: 0 } }}
            transition={{ duration: 0.9, ease }}>
            {w}{i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </M>
  );
}

function Word({ w, progress, range }: { w: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return <motion.span style={{ opacity }} className="inline-block">{w}&nbsp;</motion.span>;
}

// Statement whose words light up as it scrolls through the viewport.
function ScrollWordsAnimated({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => (
        <Word key={i} w={w} progress={scrollYProgress} range={[i / words.length, Math.min(1, (i + 1.5) / words.length)]} />
      ))}
    </p>
  );
}

// Per-word scroll animation is skipped on phones: ~60 scroll-linked transforms is too much for a mobile main thread.
export function ScrollWords({ text, className = "" }: { text: string; className?: string }) {
  const lowPower = useLowPower();
  if (lowPower) return <p className={className}>{text}</p>;
  return <ScrollWordsAnimated text={text} className={className} />;
}
