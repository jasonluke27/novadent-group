"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

/** Only pass the public practice identifier, never a contact address or form field. */
export function Analytics() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const a = (e.target as Element | null)?.closest?.("a[href]");
      const href = a?.getAttribute("href")?.toLowerCase();
      if (!href) return;
      const practice = a?.closest<HTMLElement>("[data-practice]")?.dataset.practice;
      const details: Record<string, string> = practice ? { practice } : {};
      if (href.startsWith("tel:")) trackEvent("phone_click", details);
      else if (href.startsWith("mailto:")) trackEvent("email_click", details);
      else if (href.startsWith("https://share.google/") && practice) trackEvent("directions_click", details);
      else if (href.startsWith("/contact?practice=") && practice) trackEvent("practice_select", details);
      else if (href === "/contact" && (a?.getAttribute("aria-label") === "Book an Appointment" || a?.textContent?.includes("Book an Appointment"))) {
        trackEvent("book_appointment_click");
      }
      else if (/^https?:\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com|chat\.whatsapp\.com)\b/.test(href)) trackEvent("whatsapp_click", details);
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
