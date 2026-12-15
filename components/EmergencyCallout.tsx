import { Beam } from "./Beam";
import { Icon } from "./Icon";
import { emergencyWarning } from "@/content/services";

// Prominent urgent-care warning. Copy is pending clinical-lead confirmation.
export function EmergencyCallout() {
  return (
    <Beam>
    <div role="note" aria-label="Urgent medical care warning" className="flex gap-4 rounded-3xl border-2 border-[#e0574f] bg-[#2a1210] p-6 text-ivory sm:p-8">
      <span className="mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#e0574f] text-ink">
        <Icon name="alert" strokeWidth={2} />
      </span>
      <div>
        <p className="font-heading text-lg font-semibold text-[#ff9b94]">Seek urgent medical care</p>
        <p className="mt-1 text-ivory/90">{emergencyWarning}</p>
      </div>
    </div>
    </Beam>
  );
}
