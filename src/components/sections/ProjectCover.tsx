import Image from "next/image";
import type { Project } from "@/content/profile";
import { cn } from "@/lib/cn";

/**
 * Designed abstract cover used when no real screenshot exists.
 * Deliberately schematic — it never pretends to be a product screenshot.
 */
export function ProjectCover({ project, className }: { project: Project; className?: string }) {
  if (project.image) {
    return (
      <div className={cn("relative overflow-hidden", className)}>
        <Image src={project.image} alt={`${project.title} screenshot`} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      </div>
    );
  }

  const hue = { web: "from-deep/30 via-signal/10", mobile: "from-ion/30 via-deep/10", system: "from-signal/25 via-ion/10" }[project.kind];

  return (
    <div className={cn("relative overflow-hidden bg-base", className)} aria-hidden>
      <div className={cn("absolute inset-0 bg-gradient-to-br to-transparent", hue)} />
      <div className="absolute inset-0 grid-dots opacity-60" />
      <span className="absolute -bottom-6 -right-2 font-display text-[9rem] font-semibold leading-none tracking-[-0.06em] text-white/[0.04] md:text-[12rem]">
        {project.index}
      </span>

      <div className="absolute inset-0 flex items-center justify-center p-8 transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.04]">
        {project.kind === "web" && (
          <svg viewBox="0 0 320 200" className="w-[78%] max-w-[26rem]" fill="none">
            <rect x="1" y="1" width="318" height="198" rx="12" stroke="rgb(255 255 255 / .16)" fill="rgb(16 19 27 / .7)" />
            <path d="M1 26h318" stroke="rgb(255 255 255 / .1)" />
            {[16, 28, 40].map((x) => <circle key={x} cx={x} cy="13.5" r="3.5" fill="rgb(255 255 255 / .18)" />)}
            <rect x="20" y="44" width="90" height="140" rx="6" fill="rgb(59 225 255 / .08)" stroke="rgb(59 225 255 / .25)" />
            {[0, 1, 2, 3, 4].map((i) => <rect key={i} x="30" y={58 + i * 22} width={60 - (i % 2) * 18} height="7" rx="3.5" fill="rgb(255 255 255 / .12)" />)}
            <rect x="124" y="44" width="176" height="34" rx="6" fill="rgb(255 255 255 / .05)" />
            <rect x="136" y="56" width="92" height="9" rx="4.5" fill="rgb(59 225 255 / .55)" />
            {[0, 1, 2].map((r) => (
              <g key={r}>
                <rect x="124" y={90 + r * 32} width="176" height="24" rx="6" fill="rgb(255 255 255 / .035)" stroke="rgb(255 255 255 / .06)" />
                <rect x="134" y={98 + r * 32} width={70 + r * 14} height="7" rx="3.5" fill="rgb(255 255 255 / .14)" />
                <rect x="262" y={96 + r * 32} width="28" height="11" rx="5.5" fill={r === 0 ? "rgb(124 92 255 / .6)" : "rgb(255 255 255 / .1)"} />
              </g>
            ))}
          </svg>
        )}

        {project.kind === "mobile" && (
          <svg viewBox="0 0 260 220" className="w-[62%] max-w-[20rem]" fill="none">
            {[
              { x: 30, r: -8, o: 0.55 },
              { x: 130, r: 6, o: 1 },
            ].map((p, i) => (
              <g key={i} transform={`rotate(${p.r} ${p.x + 50} 110)`} opacity={p.o}>
                <rect x={p.x} y="10" width="100" height="200" rx="18" fill="rgb(16 19 27 / .85)" stroke="rgb(255 255 255 / .18)" />
                <rect x={p.x + 38} y="18" width="24" height="5" rx="2.5" fill="rgb(255 255 255 / .15)" />
                <rect x={p.x + 10} y="34" width="80" height="46" rx="8" fill={i ? "rgb(124 92 255 / .35)" : "rgb(59 225 255 / .2)"} />
                {[0, 1, 2].map((k) => (
                  <g key={k}>
                    <rect x={p.x + 10} y={90 + k * 30} width="22" height="22" rx="6" fill="rgb(255 255 255 / .08)" />
                    <rect x={p.x + 38} y={94 + k * 30} width={44 - k * 8} height="6" rx="3" fill="rgb(255 255 255 / .16)" />
                    <rect x={p.x + 38} y={104 + k * 30} width="30" height="5" rx="2.5" fill="rgb(255 255 255 / .08)" />
                  </g>
                ))}
                <circle cx={p.x + 50} cy="194" r="7" stroke="rgb(59 225 255 / .5)" />
              </g>
            ))}
          </svg>
        )}

        {project.kind === "system" && (
          <svg viewBox="0 0 320 200" className="w-[78%] max-w-[26rem]" fill="none">
            <rect x="1" y="1" width="318" height="198" rx="12" stroke="rgb(255 255 255 / .14)" fill="rgb(16 19 27 / .7)" />
            {[0, 1, 2].map((i) => (
              <g key={i}>
                <rect x={18 + i * 98} y="18" width="88" height="48" rx="8" fill="rgb(255 255 255 / .04)" stroke="rgb(255 255 255 / .07)" />
                <rect x={28 + i * 98} y="30" width="30" height="6" rx="3" fill="rgb(255 255 255 / .16)" />
                <rect x={28 + i * 98} y="44" width={44 + i * 6} height="10" rx="5" fill={["rgb(59 225 255 / .55)", "rgb(124 92 255 / .55)", "rgb(47 107 255 / .55)"][i]} />
              </g>
            ))}
            <rect x="18" y="80" width="186" height="104" rx="8" fill="rgb(255 255 255 / .03)" stroke="rgb(255 255 255 / .07)" />
            <path d="M30 160 L62 136 L94 146 L126 112 L158 122 L192 96" stroke="rgb(59 225 255 / .8)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M30 160 L62 136 L94 146 L126 112 L158 122 L192 96 V172 H30Z" fill="rgb(59 225 255 / .07)" />
            {[0, 1, 2, 3, 4].map((k) => (
              <g key={k}>
                <rect x="216" y={80 + k * 21} width="86" height="15" rx="4" fill="rgb(255 255 255 / .035)" />
                <circle cx="226" cy={87.5 + k * 21} r="3" fill={k === 1 ? "rgb(255 120 140 / .8)" : "rgb(59 225 255 / .6)"} />
                <rect x="234" y={85 + k * 21} width={50 - k * 5} height="5" rx="2.5" fill="rgb(255 255 255 / .14)" />
              </g>
            ))}
          </svg>
        )}
      </div>
    </div>
  );
}
