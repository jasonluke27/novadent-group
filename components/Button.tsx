"use client";

import { LiquidMetalButton } from "./ui/liquid-metal-button";

type Props = {
  href: string;
  variant?: "gold" | "ghost" | "dark"; // kept for call sites; every variant renders the silver liquid-metal button
  children: string; // label text; also used as the accessible name
  arrow?: boolean;
  onClick?: () => void;
  className?: string;
  wrapperClassName?: string;
};

// Every button on the site is the silver liquid-metal button.
export function Button({ href, children, arrow, onClick, className = "", wrapperClassName = "" }: Props) {
  const full = className.includes("w-full"); // passed through to the shader button as "100%"

  return (
    <span className={`inline-flex ${className} ${wrapperClassName}`}>
      <LiquidMetalButton label={children} href={href} onClick={onClick} arrow={arrow} width={full ? "100%" : undefined} />
    </span>
  );
}
