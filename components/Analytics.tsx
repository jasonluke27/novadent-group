"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

/** Pushes phone_click / whatsapp_click to dataLayer for any tel: or WhatsApp link, sitewide. */
export function Analytics() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const a = (e.target as Element | null)?.closest?.("a[href]");
      const href = a?.getAttribute("href")?.toLowerCase();
      if (!href) return;
      if (href.startsWith("tel:")) trackEvent("phone_click");
      else if (/^https?:\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com|chat\.whatsapp\.com)\b/.test(href)) trackEvent("whatsapp_click");
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
