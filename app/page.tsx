import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";
import { HomeHero } from "@/components/HomeHero";
import { Icon } from "@/components/Icon";
import { Marquee } from "@/components/Marquee";
import { Reveal, ScrollWords, SplitHeading } from "@/components/Reveal";
import { ServiceCard } from "@/components/ServiceCard";
import { WhyList } from "@/components/WhyList";
import { home, pillars } from "@/content/site";
import { services } from "@/content/services";
import { seo } from "@/content/seo";

export const metadata: Metadata = { title: seo.home.title, description: seo.home.description, alternates: { canonical: "/" } };

export default function HomePage() {
  // Bento rhythm: wide cards at the start and end of the grid
  const wide = (i: number) => i === 0 || i === services.length - 1;

  return (
    <>
      <HomeHero />

      <Marquee items={services.map((s) => s.title.replace(" & Invisalign", ""))} />

      {/* Intro */}
      <section className="container-x py-28 sm:py-40">
        <Reveal><h2 className="eyebrow">{home.intro.heading}</h2></Reveal>
        <ScrollWords text={home.intro.copy} className="mt-10 max-w-6xl font-heading text-2xl font-semibold leading-[1.3] tracking-tight sm:text-3xl lg:text-4xl" />
      </section>

      {/* Services */}
      <section className="stage-charcoal grain relative py-28 sm:py-36" aria-labelledby="services-h">
        <div className="container-x relative">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <Reveal y={12}><p className="eyebrow">Our services</p></Reveal>
              <SplitHeading id="services-h" text="Care for every stage of life." className="mt-5 text-4xl font-bold sm:text-6xl" />
            </div>
            <Reveal><Button href="/services" variant="ghost" arrow>All services</Button></Reveal>
          </div>
          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 0.08} className={wide(i) ? "lg:col-span-2" : ""}>
                <ServiceCard s={s} large={wide(i)} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="stage-dark relative overflow-hidden py-28 sm:py-40" aria-labelledby="pillars-h">
        <div className="container-x relative">
          <Reveal y={12}><p className="eyebrow">Brand pillars</p></Reveal>
          <SplitHeading id="pillars-h" text="What we stand for." className="mt-5 max-w-3xl text-4xl font-bold sm:text-6xl" />
          <ul className="mt-20 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-5">
            {pillars.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.08} className="border-t border-gold/30 pt-8">
                <Icon name={p.icon} className="h-12 w-12 text-gold" strokeWidth={1.1} draw />
                <h3 className="mt-6 text-xl font-semibold">{p.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-ivory/80">{p.copy}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Why Novadent */}
      <section className="stage-charcoal grain relative py-28 sm:py-40" aria-labelledby="why-h">
        <div className="container-x relative grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Reveal y={12}><p className="eyebrow">The Novadent difference</p></Reveal>
            <SplitHeading id="why-h" text={home.why.heading} className="mt-5 text-4xl font-bold sm:text-6xl" />
          </div>
          <WhyList items={home.why.items} />
        </div>
      </section>

      <CtaBand {...home.cta} />
    </>
  );
}
