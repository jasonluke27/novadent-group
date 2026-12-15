import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { TeamLanyardRail, type LanyardMember } from "@/components/ui/team-lanyard-rail";
import { home, team } from "@/content/site";
import { seo } from "@/content/seo";

export const metadata: Metadata = { title: seo.team.title, description: seo.team.description, alternates: { canonical: "/team" } };

// Badge content comes from content/site.ts. No portrait is set until an approved headshot and
// publishing consent are received, so each badge shows a neutral silhouette.
const visibleMembers = team.members.filter((m) => !("hidden" in m && m.hidden));

const badges: LanyardMember[] = visibleMembers.map((m, i) => ({
  id: m.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
  name: m.name,
  role: m.role,
  team: "Novadent Group",
  tone: ((i % 5) + 1) as LanyardMember["tone"],
  drop: -30, // shorter strap so a lone badge hangs higher on the page
  bio: "Approximately 19 years of dental experience, focused on advanced dentistry and surgery.",
  tags: ["Advanced dentistry", "Surgery", "Invisalign"],
  links: [{ label: "Contact us", href: "/contact" }],
}));

export default function TeamPage() {
  return (
    <>
      <PageHero eyebrow="Our team" title={team.heading} />
      <section className="pb-16 pt-4 sm:pb-24">
        {badges.length > 0 ? (
          <TeamLanyardRail
            items={badges}
            maxWidth={170}
            compactMaxWidth={150}
            caption="Hover or tap the badge to meet our team, pull it down, and click to flip it."
          />
        ) : (
          <p className="container-x max-w-3xl text-lg text-ivory/85">Meet the Novadent clinical team, coming soon.</p>
        )}
        <div className="container-x mt-12 max-w-3xl">
          {visibleMembers.map((m) => (
            <Reveal key={m.name}>
              <h2 className="text-3xl font-bold sm:text-4xl">{m.name}</h2>
              <p className="eyebrow mt-3 text-gold">{m.role}</p>
              <p className="mt-6 text-lg text-ivory/85">{m.bio}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand {...home.cta} />
    </>
  );
}
