import { spacesText } from "@/lib/spaces";

/** How full the box is: taken against free, or how far over it has gone. Styled by .sp in home.css. */
export function SpaceBar({ used, capacity, name, className = "" }: { used: number; capacity: number; name: string; className?: string }) {
  const over = used - capacity, free = Math.max(0, -over);
  const state = over > 0 ? `${spacesText(over)} too many` : free ? `${spacesText(free)} free` : "Box is full";
  return (
    <div className={`sp ${over > 0 ? "is-over" : free ? "" : "is-full"} ${className}`}>
      <p className="sp-row"><span>{name} box · <b>{used} of {capacity}</b> spaces used</span><strong>{state}</strong></p>
      <div className="sp-bar" role="progressbar" aria-label="Space used in the box" aria-valuemin={0} aria-valuemax={capacity} aria-valuenow={Math.min(used, capacity)} aria-valuetext={`${used} of ${spacesText(capacity)} used. ${state}`}>
        <i style={{ width: `${Math.min(100, (used / capacity) * 100)}%` }} />
      </div>
      {over > 0 && <p className="sp-help">Take something out or choose a bigger box.</p>}
    </div>
  );
}
