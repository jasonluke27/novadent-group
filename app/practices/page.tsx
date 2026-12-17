import type { Metadata } from "next";
import Link from "next/link";
import { Beam } from "@/components/Beam";
import { Button } from "@/components/Button";
import { PageHero } from "@/components/PageHero";
import { practices, site } from "@/content/site";
import { seo } from "@/content/seo";

export const metadata: Metadata = { title: seo.practices.title, description: seo.practices.description, alternates: { canonical: "/practices" } };

export default function PracticesPage() {
  const live = practices.live;
  const organisation = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${site.url}/#organisation`,
    name: site.name,
    url: site.url,
    department: live.map((practice) => ({
      "@type": "Dentist",
      "@id": `${site.url}/practices#${practice.slug}`,
      name: practice.name,
      address: practice.address,
      telephone: practice.phone,
      email: practice.email,
      hasMap: practice.googleBusinessProfile,
    })),
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organisation).replace(/</g, "\\u003c") }}
      />
      <PageHero eyebrow="Locations" title={practices.heading}>{practices.copy}</PageHero>
      <section className="container-x py-28">
        {live.length === 0 ? (
          // Coming-soon state: no suburb is presented as a live location until confirmed.
          <div className="max-w-2xl">
            <Beam>
              <div className="rounded-3xl border border-gold/40 bg-white/[0.045] p-8 sm:p-10">
                <h2 className="text-2xl font-bold">Practice locations coming soon</h2>
                <p className="mt-4 text-ivory/85">Contact our team and we will help you find the right Novadent practice for you as locations are confirmed.</p>
                <Button href="/contact" variant="gold" className="mt-8" arrow>Contact Our Team</Button>
              </div>
            </Beam>
          </div>
        ) : (
          <ul className="grid gap-6 md:grid-cols-2">
            {live.map((p) => (
              <li key={p.slug} id={p.slug} data-practice={p.slug}>
                <Beam className="h-full">
                  <div className="h-full rounded-3xl border border-gold/20 bg-white/[0.045] p-8">
                    <h2 className="text-2xl font-bold">{p.name}</h2>
                    {p.locatedIn && <p className="mt-3 font-heading text-sm font-semibold text-gold-bright">{p.locatedIn}</p>}
                    <p className="mt-3 text-ivory/85">{p.address ?? "Full address and contact details coming soon."}</p>
                    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
                      <Link href={`/contact?practice=${p.slug}`} className="inline-block font-heading text-sm font-semibold text-gold-bright hover:underline">Enquire at this practice</Link>
                      {p.googleBusinessProfile && (
                        <a href={p.googleBusinessProfile} target="_blank" rel="noopener noreferrer" className="inline-block font-heading text-sm font-semibold text-gold-bright hover:underline">View on Google</a>
                      )}
                    </div>
                  </div>
                </Beam>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
