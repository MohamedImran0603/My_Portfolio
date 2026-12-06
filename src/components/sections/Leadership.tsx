"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { leadership } from "@/content/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, staggerChild, staggerParent } from "@/components/ui/Reveal";

export function Leadership() {
  const { highlight } = leadership;

  return (
    <section id="leadership" aria-labelledby="leadership-title" className="section-y relative">
      <div className="container-x">
        <SectionHeading
          id="leadership-title"
          index="07"
          label="Leadership & Activities"
          title="Building the"
          accent="community."
          description="Organizing technical events and supporting the Computer Science student community at SEUSL."
        />

        <div className="grid gap-5 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          {/* Highlight role */}
          <Reveal>
            <article className="relative h-full overflow-hidden rounded-[2rem] p-8 md:p-12">
              <div aria-hidden className="absolute inset-0 bg-gradient-to-br from-signal/15 via-deep/10 to-ion/20" />
              <div aria-hidden className="absolute inset-0 grid-dots opacity-50" />
              <div aria-hidden className="absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-white/10" />
              <div className="relative flex h-full flex-col">
                <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-3 py-1 font-mono text-xs uppercase tracking-[0.14em]">
                  <Sparkles className="size-3.5 text-signal" aria-hidden /> {highlight.period}
                </span>
                <h3 className="mt-8 text-[clamp(2.4rem,6vw,4.6rem)] leading-[0.95]">{highlight.role}</h3>
                <p className="mt-3 font-display text-xl text-ink-2">{highlight.org}</p>
                <p className="mt-8 max-w-[32rem] text-lg text-ink-2">{highlight.text}</p>
                <ul className="mt-auto flex flex-wrap gap-2 pt-10" aria-label="Skills developed">
                  {leadership.growth.map((g) => (
                    <li key={g} className="rounded-full bg-void/40 px-3.5 py-1.5 text-sm ring-1 ring-white/10">
                      {g}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>

          <div className="grid gap-5">
            {leadership.roles.map((r, i) => (
              <Reveal key={r.org} delay={0.08 * (i + 1)}>
                <article className="h-full rounded-[1.75rem] hairline bg-surface/50 p-7 transition-colors duration-500 hover:border-line-strong">
                  <span className="font-mono text-xs text-signal">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-4 text-2xl">{r.org}</h3>
                  <p className="mt-3 text-ink-2">{r.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Events */}
        <div className="mt-20 grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <Reveal>
            <p className="eyebrow">Event organization</p>
            <p className="mt-4 max-w-[26rem] text-ink-2">
              Planning, coordinating, and supporting university technology activities — from coding contests to robotics.
            </p>
          </Reveal>
          <div>
            <motion.ul
              className="divide-y divide-line border-y border-line"
              variants={staggerParent}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              {leadership.namedEvents.map((e) => (
                <motion.li key={e} variants={staggerChild} className="group flex items-center justify-between py-5">
                  <span className="font-display text-[clamp(1.8rem,4vw,3rem)] tracking-tight transition-all duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-2 group-hover:text-gradient">
                    {e}
                  </span>
                  <span className="size-2 rounded-full bg-line-strong transition-colors duration-500 group-hover:bg-signal" aria-hidden />
                </motion.li>
              ))}
            </motion.ul>
            <Reveal className="mt-8">
              <ul className="flex flex-wrap gap-2" aria-label="Other activities">
                {leadership.activities.map((a) => (
                  <li key={a} className="rounded-full hairline px-3.5 py-1.5 text-sm text-ink-2">
                    {a}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
