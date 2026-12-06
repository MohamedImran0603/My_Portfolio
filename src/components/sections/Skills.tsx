"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { engineeringPractices, skillGroups, TECH } from "@/content/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, staggerChild, staggerParent } from "@/components/ui/Reveal";
import { TechLogo } from "@/components/ui/TechLogo";
import { SceneSlot } from "@/components/three/Scenes";
import { setOrbitActive, setOrbitDrag } from "@/lib/sceneStore";
import { cn } from "@/lib/cn";

function OrbitStage() {
  const last = useRef<{ x: number; y: number; t: number } | null>(null);

  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setOrbitDrag(true);
    last.current = { x: e.clientX, y: e.clientY, t: performance.now() };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    if (!last.current) return;
    const now = performance.now();
    const dt = Math.max((now - last.current.t) / 1000, 0.008);
    setOrbitDrag(true, ((e.clientY - last.current.y) / dt) * 0.004, ((e.clientX - last.current.x) / dt) * 0.006);
    last.current = { x: e.clientX, y: e.clientY, t: now };
  };
  const onUp = () => {
    setOrbitDrag(false);
    last.current = null;
  };

  return (
    <div
      className="relative aspect-square w-full touch-pan-y select-none"
      data-cursor="Drag"
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      role="img"
      aria-label="Interactive 3D sphere of technology logos. Drag to rotate."
    >
      <div aria-hidden className="absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgb(59_225_255/0.10),transparent_65%)] blur-2xl" />
      <div aria-hidden className="absolute inset-[3%] rounded-full border border-line" />
      <SceneSlot kind="orbit" />
      <span className="eyebrow pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap">
        ← Drag to rotate →
      </span>
    </div>
  );
}

export function Skills() {
  const [active, setActive] = useState<string | null>(null);

  const highlight = (id: string | null) => {
    setActive(id);
    const group = skillGroups.find((g) => g.id === id);
    setOrbitActive(group ? group.tech : null);
  };

  const allNames = Object.values(TECH).map((t) => t.name);

  return (
    <section id="skills" aria-labelledby="skills-title" className="section-y relative overflow-hidden">
      <div className="container-x">
        <SectionHeading
          id="skills-title"
          index="02"
          label="Skills"
          title="A toolkit for the"
          accent="full stack."
          description="Languages, frameworks, and tools I use across web, mobile, data, and AI. Hover a category to light it up in the orbit."
        />

        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-16">
          <motion.ul
            className="divide-y divide-line border-y border-line"
            variants={staggerParent}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            onMouseLeave={() => highlight(null)}
          >
            {skillGroups.map((g, i) => {
              const isActive = active === g.id;
              return (
                <motion.li
                  key={g.id}
                  variants={staggerChild}
                  onMouseEnter={() => highlight(g.id)}
                  className={cn(
                    "py-6 transition-[padding] duration-500 ease-[var(--ease-out-expo)] md:py-7",
                    isActive && "md:pl-3",
                  )}
                >
                  <h3>
                    <button
                      type="button"
                      onFocus={() => highlight(g.id)}
                      onClick={() => highlight(isActive ? null : g.id)}
                      aria-pressed={isActive}
                      className="flex w-full items-baseline justify-between gap-6 text-left"
                    >
                      <span className={cn("flex items-baseline gap-4 font-display text-2xl transition-colors md:text-3xl", isActive ? "text-ink" : "text-ink/85")}>
                        <span className={cn("font-mono text-xs transition-colors", isActive ? "text-signal" : "text-ink-3")}>
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {g.title}
                      </span>
                      <span className="eyebrow shrink-0">{g.tech.length + g.extras.length} items</span>
                    </button>
                  </h3>
                    <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${g.title} technologies`}>
                      {g.tech.map((id) => (
                        <li
                          key={id}
                          className={cn(
                            "flex items-center gap-2 rounded-full hairline py-1.5 pl-2 pr-3.5 text-sm transition-all duration-300",
                            isActive ? "border-signal/30 bg-signal/[0.06] text-ink" : "bg-white/[0.02] text-ink-2",
                          )}
                        >
                          <TechLogo id={id} size={18} />
                          {TECH[id].name}
                        </li>
                      ))}
                      {g.extras.map((x) => (
                        <li key={x} className="rounded-full border border-dashed border-line-strong px-3.5 py-1.5 text-sm text-ink-3">
                          {x}
                        </li>
                      ))}
                    </ul>
                </motion.li>
              );
            })}
          </motion.ul>

          <Reveal className="mx-auto w-full max-w-[32rem] lg:sticky lg:top-28" delay={0.15}>
            <OrbitStage />
          </Reveal>
        </div>

        <Reveal className="mt-20">
          <p className="eyebrow mb-5">Engineering practice</p>
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {engineeringPractices.map((p) => (
              <li key={p} className="flex items-center gap-3 font-display text-xl text-ink/90 md:text-2xl">
                <span className="size-1.5 rotate-45 bg-signal" aria-hidden />
                {p}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      {/* Marquee */}
      <div className="mt-24 overflow-hidden border-y border-line py-6 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]" aria-hidden>
        <div className="flex w-max [animation:marquee_60s_linear_infinite] hover:[animation-play-state:paused]">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 items-center gap-10 pr-10">
              {allNames.map((n) => (
                <span key={`${k}-${n}`} className="flex items-center gap-10 font-display text-4xl tracking-tight text-ink/20 md:text-6xl">
                  {n}
                  <span className="size-2 rounded-full bg-signal/40" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
