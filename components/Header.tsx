"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useEffect, useState } from "react";
import { nav } from "@/content/site";
import { Button } from "./Button";
import { Icon } from "./Icon";

export function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const pathname = usePathname();
  const { scrollY } = useScroll();

  // Hide on the way down, return on the way up; turn solid once off the top.
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 24);
    setHidden(y > prev && y > 220 && !open);
  });

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <motion.header animate={{ y: hidden ? "-100%" : 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 ${solid || open ? "border-b border-gold/20 bg-ground/95" : "border-b border-transparent"}`}>
      <div className="mx-auto flex h-20 w-[min(100%-2.5rem,90rem)] items-center justify-between gap-6 lg:pr-[7.5rem]">
        <Link href="/" aria-label="Novadent Group home" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <Image src="/brand/novadent-mark.png" alt="" width={48} height={48} className="h-12 w-12 object-contain transition-transform duration-500 ease-out-soft group-hover:scale-110 group-hover:-rotate-3" priority />
          <Image src="/brand/novadent-wordmark.png" alt="" width={1071} height={222} className="h-9 w-auto object-contain" priority />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
          {nav.map((n) => {
            const active = pathname === n.href || pathname.startsWith(n.href + "/");
            return (
              <Link key={n.href} href={n.href} aria-current={active ? "page" : undefined}
                className="group relative py-2 font-heading text-[0.82rem] font-medium tracking-wide text-ivory/85 transition-colors hover:text-gold-bright">
                {n.label}
                <span className={`gold-metal absolute inset-x-0 -bottom-0.5 h-px origin-left transition-transform duration-500 ease-out-soft ${active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
              </Link>
            );
          })}
        </nav>

        <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid h-11 w-11 place-items-center rounded-full border border-gold/40 text-gold transition-colors hover:bg-gold/10 lg:hidden">
          <Icon name={open ? "close" : "menu"} />
        </button>
      </div>

      <div id="mobile-menu" hidden={!open} className="stage-dark fixed inset-x-0 bottom-0 top-20 overflow-y-auto lg:hidden">
        <nav aria-label="Mobile" className="container-x flex flex-col py-6">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="border-b border-gold/15 py-5 font-heading text-3xl font-semibold tracking-tight">
              {n.label}
            </Link>
          ))}
          <Button href="/contact" className="mt-10" onClick={() => setOpen(false)}>Book an Appointment</Button>
        </nav>
      </div>
    </motion.header>
  );
}
