"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, Languages } from "lucide-react";
import { research } from "@/content/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { SceneSlot } from "@/components/three/Scenes";
import { setGraphActive } from "@/lib/sceneStore";
import { cn } from "@/lib/cn";

export function Research() {
  const [active, setActive] = useState<string>("edu");
  const node = research.nodes.find((n) => n.id === active) ?? research.nodes[0];

  const select = (id: string | null) => {
    if (id) setActive(id);
    setGraphActive(id);
  };

  return (
    <section id="research" aria-labelledby="research-title" className="section-y relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/3 size-[70vw] max-w-[1000px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgb(124_92_255/0.12),transparent_60%)] blur-3xl" />
      <div className="container-x relative">
        <SectionHeading
          id="research-title"
          index="08"
          label="Research & Interests"
          title="Where AI meets"
          accent="learning."
          description={research.intro}
        />

        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <div className="order-2 lg:order-1">
            <p className="eyebrow mb-4">Areas of interest — select to explore</p>
            <ul className="flex flex-wrap gap-2" onMouseLeave={() => select(null)}>
              {research.nodes.map((n) => (
                <li key={n.id}>
                  <button
                    type="button"
                    onMouseEnter={() => select(n.id)}
                    onFocus={() => select(n.id)}
                    onClick={() => select(n.id)}
                    aria-pressed={active === n.id}
                    className={cn(
                      "rounded-full px-4 py-2 text-sm transition-all duration-300",
                      active === n.id
                        ? "bg-signal/15 text-ink ring-1 ring-signal/50"
                        : "hairline text-ink-2 hover:border-line-strong hover:text-ink",
                    )}
                  >
                    {n.label}
                  </button>
                </li>
              ))}
            </ul>

            <div className="relative mt-8 min-h-[9rem] rounded-3xl hairline bg-surface/50 p-7" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.div
                  key={node.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.35 }}
                >
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-signal">Interest</p>
                  <h3 className="mt-3 text-2xl">{node.label}</h3>
                  <p className="mt-2 text-ink-2">{node.detail}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <Reveal className="order-1 lg:order-2">
            <div className="relative aspect-square w-full lg:aspect-[6/5]" role="img" aria-label="Animated neural network visualising connected research interests">
              <SceneSlot kind="graph" />
            </div>
          </Reveal>
        </div>

        {/* AI in Education focus */}
        <Reveal className="mt-20">
          <article className="grid gap-10 rounded-[2rem] hairline bg-base/80 p-7 md:p-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div>
              <span className="grid size-11 place-items-center rounded-full bg-ion/15 text-ion">
                <BookOpen className="size-5" aria-hidden />
              </span>
              <h3 className="mt-6 text-[clamp(1.8rem,3.5vw,2.8rem)]">AI in Education</h3>
              <p className="mt-4 text-ink-2">
                Exploring AI-powered educational solutions for Sri Lankan school students, designed for the local
                educational environment and its languages.
              </p>
              <div className="mt-8 flex items-center gap-3">
                <Languages className="size-4 text-signal" aria-hidden />
                <ul className="flex gap-2" aria-label="Target languages">
                  {research.languages.map((l) => (
                    <li key={l} className="rounded-full bg-white/[0.05] px-3 py-1 font-mono text-xs">
                      {l}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <ul className="grid gap-px overflow-hidden rounded-2xl bg-line sm:grid-cols-2">
              {research.educationFocus.map((f, i) => (
                <li key={f} className="flex items-start gap-4 bg-base p-5 transition-colors duration-500 hover:bg-surface last:sm:col-span-2">
                  <span className="font-mono text-xs text-signal">{String(i + 1).padStart(2, "0")}</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </article>
          <p className="mt-6 text-center text-sm text-ink-3">
            Research interests and ongoing exploration — not published work.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
