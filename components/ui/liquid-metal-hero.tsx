"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Starlight } from "@/components/ui/starlight";
import { Icon } from "@/components/Icon";
import { Button } from "@/components/Button";

interface HeroProps {
  badge?: string;
  title: string;
  subtitle: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  features?: { label: string; icon: string }[];
}

const GOLD_TEXT = "bg-[linear-gradient(180deg,#F5D58A_0%,#D6A64B_55%,#A97C2B_100%)] bg-clip-text text-transparent";

const rise = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

const stagger = (delayChildren = 0, staggerChildren = 0.12) => ({
  hidden: {},
  visible: { transition: { delayChildren, staggerChildren } },
});

function Arrow({ className = "" }: { className?: string }) {
  return <Icon name="arrow" className={`h-[1.05rem] w-[1.05rem] transition-transform duration-300 group-hover:translate-x-1 ${className}`} strokeWidth={2} />;
}

// Home hero: copy and CTAs on the left, the gold tooth sculpture on its marble plinth on the right.
export default function LiquidMetalHero({ badge, title, subtitle, primary, secondary, features = [] }: HeroProps) {
  const reduce = useReducedMotion();
  // "Your Smile, Our Priority." -> two lines, the second in gold
  const cut = title.indexOf(", ");
  const line1 = cut > -1 ? title.slice(0, cut + 1) : title;
  const line2 = cut > -1 ? title.slice(cut + 2) : "";

  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[#111111] pb-16 pt-28 lg:pb-12 lg:pt-24 [@media(min-width:1024px)_and_(max-height:820px)]:pb-8 [@media(min-width:1024px)_and_(max-height:820px)]:pt-[5.5rem]">
      {/* Very faint white network, tucked at the back */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-30 ">
        <Starlight className="absolute inset-0 h-full w-full" />
      </div>
      {/* Warm light behind the sculpture and a soft floor glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[radial-gradient(45%_60%_at_76%_46%,rgba(214,166,75,0.16),transparent_70%),radial-gradient(60%_25%_at_70%_100%,rgba(214,166,75,0.12),transparent_70%)]"
      />

      <div className="mx-auto grid w-[min(100%-2.5rem,90rem)] items-center gap-10 lg:grid-cols-[48fr_52fr] lg:gap-6">
        {/* LEFT: copy */}
        <motion.div variants={stagger(0.15)} initial="hidden" animate="visible" className="text-center lg:text-left">
          {badge && (
            <motion.div variants={rise} className="flex justify-center lg:justify-start">
              <span className="inline-block rounded-full border border-[#D6A64B]/50 px-5 py-2 font-heading text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#F5F5F5] sm:text-xs">
                {badge}
              </span>
            </motion.div>
          )}

          <motion.h1
            variants={rise}
            className="mt-6 font-heading text-5xl font-bold leading-[1.05] tracking-[-0.02em] text-[#F5F5F5] sm:text-6xl xl:text-7xl [@media(min-width:1024px)_and_(max-height:820px)]:mt-4 [@media(min-width:1024px)_and_(max-height:820px)]:text-[3.5rem]"
          >
            <span className="block">{line1}</span>
            {line2 && (
              <span className={`block w-fit pb-[0.18em] -mb-[0.18em] max-lg:mx-auto ${GOLD_TEXT}`}>
                <span className="relative inline-block">
                  {line2.split(" ")[0]}
                  {/* light shining up through a glass table, centred under "Our" */}
                  <span aria-hidden="true" className="pointer-events-none absolute -bottom-2.5 left-1/2 h-4 w-[140%] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(245,213,138,0.95),rgba(214,166,75,0.45)_45%,transparent)] blur-[5px]" />
                  <span aria-hidden="true" className="pointer-events-none absolute -bottom-[7px] left-1/2 h-px w-[90%] -translate-x-1/2 bg-[linear-gradient(90deg,transparent,#FFF1C9_50%,transparent)]" />
                </span>
                {line2.includes(" ") ? " " + line2.slice(line2.indexOf(" ") + 1) : ""}
              </span>
            )}
          </motion.h1>

          <motion.p variants={rise} className="mx-auto mt-8 max-w-[37.5rem] text-[1.0625rem] leading-[1.7] text-[#C6C6C6] sm:text-lg lg:mx-0 [@media(min-width:1024px)_and_(max-height:820px)]:mt-5 [@media(min-width:1024px)_and_(max-height:820px)]:text-base [@media(min-width:1024px)_and_(max-height:820px)]:leading-[1.6]">
            {subtitle}
          </motion.p>

          <motion.div variants={rise} className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start [@media(min-width:1024px)_and_(max-height:820px)]:mt-6">
            <Button href={primary.href} arrow>{primary.label}</Button>
            {secondary && <Button href={secondary.href} arrow>{secondary.label}</Button>}
          </motion.div>

          {features.length > 0 && (
            <motion.ul variants={stagger(0, 0.1)} className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3 [@media(min-width:1024px)_and_(max-height:820px)]:mt-5">
              {features.map((f) => (
                <motion.li
                  key={f.label}
                  variants={rise}
                  className="group flex items-center gap-4 rounded-2xl border border-[#D6A64B]/35 bg-[#1C1C1C]/60 px-5 py-4 text-left transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-[#F5D58A]/80 hover:shadow-[0_0_26px_rgba(214,166,75,0.22)] sm:flex-col sm:justify-center sm:gap-3 sm:px-4 sm:py-6 sm:text-center [@media(min-width:1024px)_and_(max-height:820px)]:gap-2 [@media(min-width:1024px)_and_(max-height:820px)]:py-4"
                >
                  <Icon name={f.icon} className="h-8 w-8 shrink-0 text-[#D6A64B]" strokeWidth={1.4} />
                  <span className="font-heading text-[0.9rem] font-medium leading-snug text-[#F5F5F5]">{f.label}</span>
                </motion.li>
              ))}
            </motion.ul>
          )}
        </motion.div>

        {/* RIGHT: sculpture */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative hidden items-center lg:flex lg:translate-x-[34%]"
        >
          <motion.div
            className="relative aspect-[2054/1745] w-[135%] -ml-[17.5%] -my-[19%] lg:-my-[29%] lg:-ml-[50%] lg:w-[200%]"
            animate={reduce ? undefined : { y: [0, -10, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          >
            <Image
              src="/brand/hero-tooth-v9.webp"
              alt="Golden tooth emblem on a black marble pedestal"
              fill
              sizes="(min-width: 1024px) 92vw, 100vw"
              className="object-contain object-center"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
