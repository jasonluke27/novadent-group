import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { EmergencyCallout } from "@/components/EmergencyCallout";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { services, specialistCare } from "@/content/services";
import { home } from "@/content/site";
import { seo } from "@/content/seo";

// Service photos live in public/services.
const serviceImages: Record<string, string> = {
  "general-preventative": "/services/general-preventative.jpg",
  "family-childrens": "/services/family-childrens.png",
  "cosmetic-aesthetic": "/services/cosmetic-aesthetic.png",
  restorative: "/services/restorative.png",
  "implants-oral-surgery": "/services/implants-oral-surgery.png",
  "clear-aligners": "/services/clear-aligners.png",
  emergency: "/services/emergency.png",
};

export const metadata: Metadata = { title: seo.services.title, description: seo.services.description, alternates: { canonical: "/services" } };

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Our services" title="Complete dental care, centred around you.">
        {home.intro.servicesCopy}
      </PageHero>

      <section className="container-x divide-y divide-gold/20 py-12">
        {services.map((s) => (
          <Reveal key={s.slug}>
            <article id={s.slug} className="grid scroll-mt-28 gap-6 py-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
              <div className="flex items-start gap-5">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-gold/50 text-gold"><Icon name={s.icon} className="h-7 w-7" /></span>
                <h2 className="text-2xl font-bold sm:text-3xl">{s.title}</h2>
              </div>
              <div className="grid items-start gap-8 md:grid-cols-[1fr_15rem]">
                <div>
                  <p className="text-lg text-ivory/85">{s.body}</p>
                  {s.emergency && <div className="mt-6"><EmergencyCallout /></div>}
                  <Link href={`/services/${s.slug}`} className="mt-6 inline-flex items-center gap-2 font-heading text-sm font-semibold text-gold-bright hover:underline">
                    Learn more <Icon name="arrow" className="h-4 w-4" strokeWidth={2} />
                  </Link>
                </div>
                {serviceImages[s.slug] && (
                  <div className="relative order-first aspect-[4/3] w-full max-w-xs overflow-hidden rounded-2xl border border-gold/20 md:order-none">
                    <Image src={serviceImages[s.slug]} alt={s.title} fill sizes="(min-width: 768px) 240px, 320px" className="object-cover" />
                  </div>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </section>

      <section className="stage-charcoal grain relative py-20" aria-labelledby="specialist-h">
        <div className="container-x grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <h2 id="specialist-h" className="text-2xl font-bold sm:text-3xl">{specialistCare.title}</h2>
          <p className="text-lg text-ivory/85">{specialistCare.copy}</p>
        </div>
      </section>

      <CtaBand {...home.cta} />
    </>
  );
}
