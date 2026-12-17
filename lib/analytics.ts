// Google Tag Manager helpers. Events go to window.dataLayer; marketing builds tags in the GTM dashboard.
// Never pass personal data (names, emails, phone numbers) in params.

export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;
export const CONSENT_KEY = "novadent-cookie-consent";

type DataLayerEvent = { event: string; [key: string]: string | number | boolean | undefined };
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void; // defined by the inline consent script in app/layout.tsx
  }
}

export function trackEvent(event: string, params: Record<string, string | number | boolean> = {}) {
  if (!GTM_ID || typeof window === "undefined") return;
  (window.dataLayer ??= []).push({ event, ...params } satisfies DataLayerEvent);
}

export function setConsent(granted: boolean) {
  if (!GTM_ID || typeof window === "undefined") return;
  const state = granted ? "granted" : "denied";
  window.gtag?.("consent", "update", {
    ad_storage: state, analytics_storage: state, ad_user_data: state, ad_personalization: state,
  });
  // GTM sees the button click before React updates consent. Queue a separate
  // signal after the update so a first-time visitor needs no page reload.
  if (granted) trackEvent("nd_analytics_granted");
}
