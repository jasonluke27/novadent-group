import Image from "next/image";

type Props = {
  src?: string; // swap in an approved photo; without it a gilded frame renders
  alt?: string;
  className?: string;
  shape?: "arch" | "soft";
  priority?: boolean;
};

// Photo slot. Until real imagery is approved it shows a gilded frame around the brand mark.
export function Photo({ src, alt = "", className = "", shape = "soft", priority }: Props) {
  const radius = shape === "arch" ? "rounded-t-[999px] rounded-b-[2rem]" : "rounded-[2rem]";
  if (src) {
    return (
      <div className={`gold-metal p-px ${radius} ${className}`}>
        <div className={`relative h-full w-full overflow-hidden ${radius}`}>
          <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" priority={priority} />
        </div>
      </div>
    );
  }
  return (
    <div aria-hidden="true" className={`gold-metal p-px ${radius} ${className}`}>
      <div className={`grain relative flex h-full w-full items-center justify-center overflow-hidden ${radius} bg-[radial-gradient(70%_60%_at_50%_35%,#3b3a35,#212222_75%)]`}>
        <div className="absolute h-3/4 w-3/4 rounded-full border border-gold/20 [animation:spin-slow_60s_linear_infinite]" />
        <div className="absolute h-1/2 w-1/2 rounded-full border border-gold/30 [animation:spin-slow_40s_linear_infinite_reverse]" />
        <Image src="/brand/novadent-mark.png" alt="" width={525} height={525} className="relative w-3/5 [animation:float-y_7s_ease-in-out_infinite] drop-shadow-[0_0_40px_rgb(201_183_157/0.3)]" />
      </div>
    </div>
  );
}
