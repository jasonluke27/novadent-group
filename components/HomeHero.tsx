import LiquidMetalHero from "@/components/ui/liquid-metal-hero";
import { home } from "@/content/site";

// Home hero: copy and CTAs on the left, the gold tooth sculpture on the right.
export function HomeHero() {
  return (
    <LiquidMetalHero
      badge="Novadent Group – Excellence in Dental Care"
      title={home.hero.headline}
      subtitle={home.hero.copy}
      primary={{ label: home.hero.primary, href: "/contact" }}
      secondary={{ label: home.hero.secondary, href: "/services" }}
      features={[
        { label: "Family-focused care", icon: "family" },
        { label: "Advanced treatment options", icon: "tooth" },
        { label: "Medical-aid and private patients", icon: "shield" },
      ]}
    />
  );
}
