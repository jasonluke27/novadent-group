import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { about, home, pillars } from "@/content/site";
import { seo } from "@/content/seo";

export const metadata: Metadata = { title: seo.about.title, description: seo.about.description, alternates: { canonical: "/about" } };

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About Novadent" title={about.headline} image={{ src: "/brand/about-hero.jpg", alt: "Novadent Group intraoral scanner beside a digital 3D scan of teeth" }} />

      <section className="container-x grid gap-14 py-28 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
        <div className="space-y-6 text-xl leading-relaxed text-ivory/85">
          {about.story.map((p) => <Reveal key={p}><p>{p}</p></Reveal>)}
        </div>
        <Reveal><Photo className="aspect-[4/5] w-full max-w-sm lg:ml-auto" /></Reveal>
      </section>

      <section className="stage-charcoal grain relative py-28">
        <div className="container-x grid gap-12 md:grid-cols-3">
          {[["Purpose", about.purpose], ["Vision", about.vision], ["Mission", about.mission]].map(([h, t], i) => (
            <Reveal key={h} delay={i * 0.08}>
              <p className="eyebrow text-gold">{h}</p>
              <div className="my-4 h-px w-12 bg-gold" />
              <p className="text-lg">{t}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="stage-dark py-28 text-ivory" aria-labelledby="pillars-h">
        <div className="container-x">
          <h2 id="pillars-h" className="text-3xl font-bold sm:text-4xl">Our brand pillars</h2>
          <ul className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-5">
            {pillars.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.06}>
                <Icon name={p.icon} className="h-10 w-10 text-gold" strokeWidth={1.1} draw />
                <h3 className="mt-5 text-lg font-semibold">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/80">{p.copy}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand {...home.cta} />
    </>
  );
}
