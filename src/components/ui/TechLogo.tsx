import type { TechId } from "@/content/profile";
import { TECH } from "@/content/profile";
import { cn } from "@/lib/cn";

/** Authentic technology logo served from /public/tech (Devicon, MIT). */
export function TechLogo({ id, size = 22, className }: { id: TechId; size?: number; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- tiny local SVGs, no optimisation needed
    <img
      src={`/tech/${id}.svg`}
      alt={`${TECH[id].name} logo`}
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      className={cn("shrink-0 object-contain", className)}
    />
  );
}
