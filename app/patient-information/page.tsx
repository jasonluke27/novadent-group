import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { FAQ } from "@/components/FAQ";
import { PageHero } from "@/components/PageHero";
import { faqs } from "@/content/faqs";
import { home, site } from "@/content/site";
import { seo } from "@/content/seo";

export const metadata: Metadata = { title: seo.patientInfo.title, description: seo.patientInfo.description, alternates: { canonical: "/patient-information" } };

export default function PatientInfoPage() {
  // FAQPage structured data stays off until the client approves the copy.
  const jsonLd = site.faqApproved && {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <PageHero eyebrow="Patient information" title="Answers to common questions.">
        Clear, plain-language answers about visits, payment and treatment.
      </PageHero>
      <section className="container-x max-w-4xl py-28">
        <FAQ items={faqs} />
      </section>
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
      <CtaBand {...home.cta} />
    </>
  );
}
