// Renders hours stored as "Days times" lines (e.g. "Mon–Fri 8am – 5pm"): days plain, times bold gold.
export function OpeningHours({ hours }: { hours: string }) {
  return (
    <>
      {hours.split("\n").map((line) => {
        const i = line.indexOf(" ");
        const days = i === -1 ? line : line.slice(0, i);
        const times = i === -1 ? "" : line.slice(i + 1);
        return (
          <span key={line} className="block">
            {days} {times && <strong className="font-bold text-gold">{times}</strong>}
          </span>
        );
      })}
    </>
  );
}
