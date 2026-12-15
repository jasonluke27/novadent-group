// Slow drifting band of service names. Decorative: hidden from assistive tech.
export function Marquee({ items }: { items: string[] }) {
  const row = (key: string) => (
    <ul key={key} className="flex shrink-0 items-center" aria-hidden="true">
      {items.map((t) => (
        <li key={t} className="flex items-center">
          <span className="outline-text px-8 font-heading text-5xl font-bold tracking-tight sm:text-7xl">{t}</span>
          <span className="gold-metal h-2.5 w-2.5 rotate-45" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee overflow-hidden border-y border-gold/15 py-8" role="presentation">
      <div className="marquee-track">{row("a")}{row("b")}</div>
    </div>
  );
}
