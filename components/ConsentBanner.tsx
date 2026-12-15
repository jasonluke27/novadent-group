"use client";

import { useSyncExternalStore } from "react";
import { CONSENT_KEY, GTM_ID, setConsent } from "@/lib/analytics";

const listeners = new Set<() => void>();
const subscribe = (cb: () => void) => { listeners.add(cb); return () => { listeners.delete(cb); }; };
const hasChoice = () => { try { return !!localStorage.getItem(CONSENT_KEY); } catch { return false; } };

export function ConsentBanner() {
  // Server snapshot is "decided" so nothing renders during SSR/hydration; the banner appears on the client only.
  const decided = useSyncExternalStore(subscribe, hasChoice, () => true);
  const open = !!GTM_ID && !decided;

  if (!open) return null;

  function choose(granted: boolean) {
    try { localStorage.setItem(CONSENT_KEY, granted ? "granted" : "denied"); } catch {}
    setConsent(granted);
    listeners.forEach((cb) => cb());
  }

  const btn = "rounded-full px-5 py-2.5 font-heading text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";

  return (
    <div role="region" aria-label="Cookie consent" className="fixed inset-x-3 bottom-3 z-[90] mx-auto max-w-3xl rounded-2xl border border-gold/40 bg-ground-deep p-5 shadow-2xl sm:inset-x-6 sm:bottom-6">
      <p className="text-sm leading-relaxed text-ivory/90">
        We use cookies to understand how our website is used and to measure our advertising. You can accept or decline; we only collect this information if you accept, in line with POPIA.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" onClick={() => choose(true)} className={`${btn} bg-gold text-ink hover:bg-gold-bright`}>Accept</button>
        <button type="button" onClick={() => choose(false)} className={`${btn} border border-gold/50 text-ivory hover:border-gold hover:text-gold-bright`}>Decline</button>
      </div>
    </div>
  );
}
