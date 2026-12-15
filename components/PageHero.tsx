import Image from "next/image";
import { RibbonArt } from "./RibbonArt";
import { Reveal, SplitHeading } from "./Reveal";

export function PageHero({ eyebrow, title, children, image }: { eyebrow: string; title: string; children?: React.ReactNode; image?: { src: string; alt: string } }) {
  return (
    <section className="stage-dark grain relative isolate overflow-hidden">
      <RibbonArt />
      {!image && (
        <Image src="/brand/novadent-mark.png" alt="" width={525} height={525} aria-hidden="true"
          className="pointer-events-none absolute -right-16 top-1/2 -z-10 hidden w-[34rem] -translate-y-1/2 opacity-[0.12] lg:block" />
      )}
      <div className={`container-x relative pb-44 pt-28 sm:pb-56 sm:pt-36 ${image ? "grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]" : ""}`}>
        <div>
          <Reveal y={12}><p className="eyebrow">{eyebrow}</p></Reveal>
          <SplitHeading as="h1" text={title} immediate delay={0.1} className={`mt-6 text-[2.4rem] font-bold sm:text-6xl ${image ? "max-w-3xl" : "max-w-5xl"}`} />
          {children && <Reveal delay={0.5}><div className="mt-8 max-w-2xl text-xl text-ivory/85">{children}</div></Reveal>}
        </div>
        {image && (
          <Reveal delay={0.3}>
            <Image src={image.src} alt={image.alt} width={1024} height={1024} priority sizes="(min-width: 1024px) 40vw, 90vw"
              className="mx-auto w-full max-w-md rounded-2xl border border-gold/30 shadow-2xl shadow-black/40 lg:max-w-none" />
          </Reveal>
        )}
      </div>
      <div className="gold-line" />
    </section>
  );
}
