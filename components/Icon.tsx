"use client";

import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  ArrowRightIcon, CalendarCheckIcon, CheckIcon, ChartLineUpIcon, ClockIcon, CrownIcon, EnvelopeSimpleIcon,
  HeartIcon, LightbulbIcon, ListIcon, MapPinIcon, PhoneIcon, PlusIcon, ShieldCheckIcon, SirenIcon,
  SparkleIcon, ToothIcon, UsersThreeIcon, WhatsappLogoIcon, XIcon, type Icon as PhosphorIcon,
} from "@phosphor-icons/react";

// Phosphor "light" weight: thin line icons matching the brand kit. Implant and aligner have no
// good match in the set, so those two stay as custom line drawings below.
const phosphor: Record<string, PhosphorIcon> = {
  tooth: ToothIcon, family: UsersThreeIcon, heart: HeartIcon, bulb: LightbulbIcon, growth: ChartLineUpIcon,
  sparkle: SparkleIcon, crown: CrownIcon, alert: SirenIcon, phone: PhoneIcon, whatsapp: WhatsappLogoIcon,
  mail: EnvelopeSimpleIcon, pin: MapPinIcon, clock: ClockIcon, calendar: CalendarCheckIcon, shield: ShieldCheckIcon,
  arrow: ArrowRightIcon, check: CheckIcon, plus: PlusIcon, menu: ListIcon, close: XIcon,
};

const custom: Record<string, React.ReactNode> = {
  implant: <path d="M8 3h8v4H8V3ZM9 7h6l-.7 3H9.7L9 7ZM10 10h4M10 13h4M10 16h4M11 19l1 2 1-2" />,
  aligner: <path d="M3.5 12c0-3.6 3.6-6 8.5-6s8.5 2.4 8.5 6c0 1.2-.8 2-2 2-1 0-1.6-.8-2.6-.8-1 0-1.400.8-2.600.8s-1.600-.8-2.600-.8-1.400.8-2.600.8-1.600-.8-2.600-.8c-1 0-2.600.8-2.600-1.200Z" />,
};

// Single icon entry point. `draw` fades and scales the icon in when it scrolls into view.
export function Icon({ name, className = "h-6 w-6", strokeWidth = 1.5, draw = false }: { name: string; className?: string; strokeWidth?: number; draw?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: "-60px" });
  const P = phosphor[name];
  const cls = `${className} ${draw ? "draw-icon" : ""} ${draw && seen ? "is-drawn" : ""}`;
  return (
    <span ref={ref} className="inline-flex shrink-0" aria-hidden="true">
      {P ? (
        <P weight="light" className={cls} />
      ) : (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={cls} focusable="false">
          {custom[name] ?? custom.implant}
        </svg>
      )}
    </span>
  );
}
