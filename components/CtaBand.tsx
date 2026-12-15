import { Button } from "./Button";
import { Reveal, SplitHeading } from "./Reveal";

// Solid field of brand Warm Taupe: the page's one light moment, set against the dark sections.
export function CtaBand({ heading, copy, button, href = "/contact" }: { heading: string; copy: string; button: string; href?: string }) {
  return (
    <section className="grain relative overflow-hidden bg-taupe text-ink">
      <div className="container-x grid items-end gap-10 py-24 sm:py-32 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <SplitHeading text={heading} className="max-w-4xl text-4xl font-bold sm:text-6xl" />
          <Reveal delay={0.3}><p className="mt-7 max-w-2xl text-xl text-ink/80">{copy}</p></Reveal>
        </div>
        <Reveal delay={0.4} className="lg:justify-self-end"><Button href={href} variant="dark" arrow>{button}</Button></Reveal>
      </div>
    </section>
  );
}
