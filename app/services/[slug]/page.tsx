import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Button } from "@/components/Button";
import { Beam } from "@/components/Beam";
import { CtaBand } from "@/components/CtaBand";
import { EmergencyCallout } from "@/components/EmergencyCallout";
import { FAQ } from "@/components/FAQ";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { services } from "@/content/services";
import { home } from "@/content/site";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return {};
  return { title: `${s.title} | Novadent`, description: s.body.slice(0, 155).replace(/\s\S*$/, "…"), alternates: { canonical: `/services/${s.slug}` } };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();

  return (
    <>
      <PageHero eyebrow="Services" title={s.title}>{s.body}</PageHero>

      <div className="container-x grid gap-14 py-20 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
        <div className="space-y-14">
          {s.emergency && <EmergencyCallout />}

          <section aria-labelledby="inc-h">
            <h2 id="inc-h" className="text-2xl font-bold">What&rsquo;s included</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {s.includes.map((i) => (
                <li key={i}>
                  <Beam size="sm" className="h-full">
                    <div className="flex h-full items-start gap-3 rounded-2xl border border-gold/20 bg-white/[0.045] p-4">
                      <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-gold" strokeWidth={2} />{i}
                    </div>
                  </Beam>
                </li>
              ))}
            </ul>
          </section>

          {s.faq.length > 0 && (
            <section aria-labelledby="faq-h">
              <h2 id="faq-h" className="mb-6 text-2xl font-bold">Common question</h2>
              <FAQ items={s.faq} />
            </section>
          )}
        </div>

        <aside className="h-fit lg:sticky lg:top-28">
          <Beam>
            <div className="rounded-3xl gold-metal p-8 text-ink">
              <h2 className="text-xl font-semibold">Is it right for me?</h2>
              <p className="mt-4 text-ink/80">{s.fit}</p>
              <Button href="/contact" className="mt-8 w-full" arrow>Book an Appointment</Button>
            </div>
          </Beam>
        </aside>
      </div>

      <CtaBand {...home.cta} />
    </>
  );
}
