import Image from "next/image";
import Link from "next/link";
import { nav, practices, site } from "@/content/site";
import { services } from "@/content/services";
import { OpeningHours } from "./OpeningHours";
import { waHref } from "@/lib/contact";

export function Footer() {
  const c = site.contact;
  const link = "transition-colors duration-300 hover:text-gold-bright";
  return (
    <footer className="grain relative overflow-hidden bg-ground-footer pb-12 pt-24">
      <div className="container-x relative grid gap-14 lg:grid-cols-[1.2fr_1fr_1fr_1.2fr]">
        <div>
          <Image src="/brand/novadent-logo.png" alt="Novadent Group" width={220} height={156} className="h-auto w-52" />        </div>
        <div>
          <h2 className="eyebrow">Explore</h2>
          <ul className="mt-6 space-y-3 text-ivory/80">
            {[...nav, { href: "/contact", label: "Contact" }].map((n) => <li key={n.href}><Link href={n.href} className={link}>{n.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <h2 className="eyebrow">Services</h2>
          <ul className="mt-6 space-y-3 text-ivory/80">
            {services.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`} className={link}>{s.title.replace(" & Invisalign", "")}</Link></li>)}
          </ul>
        </div>
        <div>
          <h2 className="eyebrow">Contact</h2>
          <ul className="mt-6 space-y-3 text-ivory/80">
            {practices.live.map((p) => (
              <li key={p.slug}>
                <p className="font-bold text-gold">{p.name}</p>
                {p.phone && <a data-practice={p.slug} href={`tel:${p.phone.replace(/[^+\d]/g, "")}`} className={`block ${link}`}>{p.phone}</a>}
                {p.email && <a data-practice={p.slug} href={`mailto:${p.email}`} className={`block ${link}`}>{p.email}</a>}
              </li>
            ))}
            {waHref && <li><a href={waHref} className={link}>WhatsApp</a></li>}
            {c.hours && <li><OpeningHours hours={c.hours} /></li>}
          </ul>
        </div>
      </div>

      {/* The name returns at full width */}
      {/* SVG viewBox scales the word to exactly the container width at every breakpoint, so it never clips. */}
      <div aria-hidden="true" className="container-x mt-20 select-none">
        <svg viewBox="0 0 1000 150" className="block h-auto w-full overflow-visible font-heading font-bold" focusable="false">
          <text x="500" y="128" textAnchor="middle" textLength="990" lengthAdjust="spacingAndGlyphs" fontSize="168"
            fill="none" stroke="rgb(201 183 157 / 0.5)" strokeWidth="1" vectorEffect="non-scaling-stroke">NOVADENT</text>
        </svg>
      </div>

      <div className="container-x relative mt-10">
        <div className="gold-line" />
        <div className="mt-6 flex flex-col justify-between gap-3 text-sm text-ivory/72 sm:flex-row">
          <p>© {new Date().getFullYear()} Novadent Group. All rights reserved.</p>
          <p>Treatment suitability depends on individual clinical assessment. Outcomes cannot be guaranteed.</p>
        </div>
      </div>
    </footer>
  );
}
