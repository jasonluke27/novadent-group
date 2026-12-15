"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "./Reveal";

// Reasons list with a gold line that fills as the reader scrolls through it.
export function WhyList({ items }: { items: readonly { lead: string; rest: string; link?: { text: string; href: string } }[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.7"] });
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 22 });
  return (
    <div className="relative pl-8 sm:pl-12">
      <div className="absolute bottom-0 left-0 top-0 w-px bg-gold/20" aria-hidden="true" />
      <motion.div className="gold-metal absolute left-0 top-0 w-px origin-top" style={{ scaleY: fill, height: "100%" }} aria-hidden="true" />
      <ol ref={ref} className="space-y-12">
        {items.map((t, i) => (
          <Reveal as="li" key={i} y={24} className="relative">
            <span className="gold-metal absolute -left-[2.45rem] top-3 h-3 w-3 rotate-45 sm:-left-[3.45rem]" aria-hidden="true" />
            <p className="font-heading text-2xl font-normal leading-snug tracking-tight text-ivory/80 sm:text-3xl"><strong className="font-bold text-ivory">{t.lead}</strong>{t.link && t.rest.includes(t.link.text) ? (
              <>
                {t.rest.slice(0, t.rest.indexOf(t.link.text))}
                <a href={t.link.href} target="_blank" rel="noopener noreferrer" className="text-gold underline decoration-gold/40 underline-offset-4 transition-colors duration-300 hover:text-gold-bright hover:decoration-gold-bright">{t.link.text}</a>
                {t.rest.slice(t.rest.indexOf(t.link.text) + t.link.text.length)}
              </>
            ) : t.rest}</p>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}
