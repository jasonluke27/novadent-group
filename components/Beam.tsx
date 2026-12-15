"use client";

import { BorderBeam, type BorderBeamSize } from "@/components/ui/border-beam";
import { useCompactDevice, useLowPower } from "@/lib/use-low-power";

// The library's dark-theme presets are very faint (stroke opacity 0.26 at "md"). These multipliers lift the
// stroke, inner glow and bloom so the silver beam reads clearly against the charcoal ground.
const visibility = {
  "--beam-stroke-opacity": 3.6,
  "--beam-inner-opacity": 2,
  "--beam-bloom-opacity": 4,
} as React.CSSProperties;

// Every box on the site gets the same slow silver beam, so cards, panels and forms read as one family.
// On phones and touch devices the animated, blurred glow is skipped: the box keeps its own static border.
export function Beam({ children, className = "", size = "md" }: { children: React.ReactNode; className?: string; size?: BorderBeamSize }) {
  const lowPower = useLowPower();
  const compact = useCompactDevice();
  if (lowPower || compact) return <div className={className}>{children}</div>;
  return (
    <BorderBeam size={size} colorVariant="mono" theme="dark" duration={4} strength={1} brightness={2} glowSize={1.1} className={className} style={visibility}>
      {children}
    </BorderBeam>
  );
}
