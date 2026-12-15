import Link from "next/link";
import { Icon } from "./Icon";
import { Beam } from "./Beam";
import { Spot } from "./Spot";
import type { Service } from "@/content/services";

export function ServiceCard({ s, large = false }: { s: Service; large?: boolean }) {
  return (
    <Beam className="h-full transition-transform duration-500 ease-out-soft hover:-translate-y-1.5">
    <Spot className="h-full rounded-[1.75rem] bg-white/[0.045]">
      <Link href={`/services/${s.slug}`} className="group flex h-full flex-col rounded-[1.75rem] p-8 sm:p-9">
        <span className="gold-metal grid h-14 w-14 place-items-center rounded-2xl text-ink">
          <Icon name={s.icon} className="h-7 w-7" strokeWidth={1.6} />
        </span>
        <h3 className={`mt-8 font-semibold ${large ? "text-3xl sm:text-4xl" : "text-2xl"}`}>{s.title}</h3>
        <p className="mt-4 flex-1 text-ivory/85">{s.card}</p>
        <span className="mt-8 inline-flex items-center gap-2 font-heading text-sm font-semibold text-gold-bright">
          Learn more <Icon name="arrow" className="h-4 w-4 transition-transform duration-300 ease-out-soft group-hover:translate-x-1.5" strokeWidth={2} />
        </span>
      </Link>
    </Spot>
    </Beam>
  );
}
