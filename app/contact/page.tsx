import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { EmergencyCallout } from "@/components/EmergencyCallout";
import { Icon } from "@/components/Icon";
import { OpeningHours } from "@/components/OpeningHours";
import { PageHero } from "@/components/PageHero";
import { contactPage, practices, site } from "@/content/site";
import { seo } from "@/content/seo";
import { waHref } from "@/lib/contact";

export const metadata: Metadata = { title: seo.contact.title, description: seo.contact.description, alternates: { canonical: "/contact" } };

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ practice?: string | string[] }> }) {
  const { practice } = await searchParams;
  const defaultPractice = typeof practice === "string" ? practice : "";
  const c = site.contact;
  // Every slot renders a clearly marked placeholder until the client supplies confirmed details.
  const rows = [
    { icon: "whatsapp", label: "WhatsApp", value: c.whatsapp && "Message us on WhatsApp", href: waHref },
    { icon: "clock", label: "Opening hours", value: c.hours },
  ];
  return (
    <>
      <PageHero eyebrow="Contact" title={contactPage.headline}>{contactPage.copy}</PageHero>
      <div className="container-x grid gap-12 py-20 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
        <ContactForm defaultPractice={defaultPractice} />
        <div className="space-y-10">
          <ul className="space-y-6">
            <li className="flex gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold/50 text-gold"><Icon name="pin" className="h-5 w-5" /></span>
              <div className="space-y-4">
                <p className="font-heading text-sm font-semibold">Address</p>
                {practices.live.filter((p) => p.address).map((p) => (
                  <div key={p.slug}>
                    <p className="font-bold text-gold">{p.name}</p>
                    {p.locatedIn && <p className="text-sm text-ivory/68">{p.locatedIn}</p>}
                    <p className="text-ivory/85">{p.address}</p>
                    {p.phone && <a data-practice={p.slug} href={`tel:${p.phone.replace(/[^+\d]/g, "")}`} className="block text-ivory/85 hover:text-gold-bright">{p.phone}</a>}
                    {p.email && <a data-practice={p.slug} href={`mailto:${p.email}`} className="text-ivory/85 hover:text-gold-bright">{p.email}</a>}
                  </div>
                ))}
              </div>
            </li>
            {rows.map((r) => (
              <li key={r.label} className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold/50 text-gold"><Icon name={r.icon} className="h-5 w-5" /></span>
                <div>
                  <p className="font-heading text-sm font-semibold">{r.label}</p>
                  {r.value
                    ? r.label === "Opening hours" ? <p className="text-ivory/85"><OpeningHours hours={r.value} /></p>
                    : (r.href ? <a href={r.href} className="text-ivory/85 hover:text-gold-bright">{r.value}</a> : <p className="whitespace-pre-line text-ivory/85">{r.value}</p>)
                    : <p className="text-ivory/68">Details to be confirmed</p>}
                </div>
              </li>
            ))}
          </ul>
          <div>
            <h2 className="mb-3 text-lg font-semibold">Dental emergency?</h2>
            <p className="mb-4 text-ivory/85">Contact the practice for guidance and appointment availability.</p>
            <EmergencyCallout />
          </div>
        </div>
      </div>
    </>
  );
}
