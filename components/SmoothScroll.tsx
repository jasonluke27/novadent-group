"use client";

import { motion, useScroll, useSpring } from "framer-motion";

// Gold scroll-progress hairline. Scrolling itself stays native: custom smooth-scroll layers feel laggy on many PCs.
export function SmoothScroll() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });

  return <motion.div aria-hidden="true" style={{ scaleX }} className="gold-metal fixed inset-x-0 top-0 z-[60] h-[2px] origin-left" />;
}
