"use client";

import { useSyncExternalStore } from "react";

// The light rendering tier is switched off: every device gets the full animations and shader effects.
// Flip this to `true` (or restore the media-query / hardware checks) to bring the tier back.
export function useLowPower() {
  return false;
}

// True on phones and tablets (narrow screens or touch-first pointers). Used to skip effects that are
// costly on mobile GPUs, such as the animated border beams. The server renders the full version.
const COMPACT_QUERY = "(max-width: 1023px), (pointer: coarse)";

function subscribeCompact(cb: () => void) {
  const mq = window.matchMedia(COMPACT_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

export function useCompactDevice() {
  return useSyncExternalStore(
    subscribeCompact,
    () => window.matchMedia(COMPACT_QUERY).matches,
    () => false,
  );
}
