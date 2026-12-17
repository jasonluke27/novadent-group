"use client";

import { useState } from "react";
import { contactPage, practices } from "@/content/site";
import { Beam } from "./Beam";
import { trackEvent } from "@/lib/analytics";
import { LiquidMetalButton } from "@/components/ui/liquid-metal-button";

type Status = "idle" | "sending" | "sent" | "error";
const field = "mt-2 w-full rounded-2xl border border-gold/25 bg-white/[0.06] px-4 py-3.5 text-base text-ivory outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-ivory/40 focus:border-gold focus:ring-2 focus:ring-gold/30";
const label = "block font-heading text-sm font-semibold";

export function ContactForm({ defaultPractice = "" }: { defaultPractice?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const errs: Record<string, string> = {};
    if (!data.name?.trim()) errs.name = "Please enter your full name.";
    if (!/^[+\d][\d\s()-]{6,}$/.test(data.phone ?? "")) errs.phone = "Please enter a valid phone number.";
    if (data.email && !/^\S+@\S+\.\S+$/.test(data.email)) errs.email = "Please enter a valid email address.";
    if (!data.practice) errs.practice = "Please choose the practice you would like to contact.";
    if (!data.consent) errs.consent = "Please confirm consent so we can contact you.";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (res.ok && !data.website) {
        trackEvent("form_submit", { form_name: "contact_enquiry", practice: data.practice });
      }
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <Beam><div role="status" className="rounded-3xl border border-gold/50 bg-white/[0.045] p-8">
        <h2 className="text-2xl font-semibold">Thank you. Your enquiry has been received.</h2>
        <p className="mt-3 text-ivory/85">Our team will contact you using your preferred method.</p>
      </div></Beam>
    );
  }

  const err = (k: string) => errors[k] && <p id={`${k}-err`} className="mt-1 text-sm text-[#ff9b94]">{errors[k]}</p>;
  const aria = (k: string) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${k}-err` : undefined });

  return (
    <Beam>
    <form onSubmit={onSubmit} noValidate className="grid gap-5 rounded-3xl border border-gold/20 bg-white/[0.045] p-6 sm:p-10">
      {/* Honeypot: hidden from people, filled by bots */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>Leave blank<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>Full name <span className="text-gold">*</span></label>
          <input id="name" name="name" autoComplete="name" required className={field} {...aria("name")} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="phone" className={label}>Phone number <span className="text-gold">*</span></label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" required className={field} {...aria("phone")} />
          {err("phone")}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className={label}>Email address <span className="font-normal text-ivory/85">(optional)</span></label>
          <input id="email" name="email" type="email" autoComplete="email" className={field} {...aria("email")} />
          {err("email")}
        </div>
        <div>
          <label htmlFor="practice" className={label}>Preferred practice <span className="text-gold">*</span></label>
          <select id="practice" name="practice" required className={field} defaultValue={practices.live.some((p) => p.slug === defaultPractice) ? defaultPractice : ""} {...aria("practice")}>
            <option value="" className="bg-ground">Select a practice</option>
            {practices.live.map((p) => <option key={p.slug} value={p.slug} className="bg-ground">{p.name}</option>)}
          </select>
          {err("practice")}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="reason" className={label}>Reason for enquiry</label>
          <select id="reason" name="reason" className={field} defaultValue="">
            <option value="" className="bg-ground">Select a reason</option>
            {contactPage.reasons.map((r) => <option key={r} className="bg-ground">{r}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="method" className={label}>Preferred contact method</label>
          <select id="method" name="method" className={field} defaultValue="Phone">
            <option className="bg-ground">Phone</option><option className="bg-ground">WhatsApp</option><option className="bg-ground">Email</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className={label}>Message</label>
        <textarea id="message" name="message" rows={5} className={field} />
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm text-ivory/85">
          <input type="checkbox" name="consent" value="yes" className="mt-1 h-5 w-5 shrink-0 accent-[#d4af37]" {...aria("consent")} />
          <span>
            {contactPage.consent}
            {/* [CONFIRM] replace with approved POPIA wording and link the privacy policy once available */}
          </span>
        </label>
        {err("consent")}
      </div>

      <p className="text-sm text-ivory/85">Please do not include sensitive medical details in this form.</p>

      <div className="sm:justify-self-start">
        <LiquidMetalButton type="submit" label={status === "sending" ? "Sending…" : "Send enquiry"} disabled={status === "sending"} />
      </div>
      {status === "error" && <p role="alert" className="text-[#ff9b94]">Something went wrong. Please try again, or contact the practice directly.</p>}
    </form>
    </Beam>
  );
}
