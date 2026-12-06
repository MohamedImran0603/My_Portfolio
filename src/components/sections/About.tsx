"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { about, certifications, experience, memberships, profile, projects } from "@/content/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { Counter } from "@/components/ui/Counter";
import { cn } from "@/lib/cn";

/* Every number is derived from the profile data — nothing is invented. */
const stats = [
  { value: experience.length, label: "Internships" },
  { value: projects.length, label: "Projects" },
  { value: certifications.length, label: "Certifications" },
  { value: memberships.length, label: "Memberships" },
];

function Portrait() {
  return (
    <TiltCard className="group relative aspect-[4/5] overflow-hidden rounded-[2rem] hairline bg-surface" max={6}>
      {/* Tech backdrop — shown behind the cutout photo, or alone with the monogram. */}
      <div aria-hidden className="absolute inset-0 flex items-center justify-center">
        <div className="absolute inset-0 grid-dots opacity-70" />
        <div className="absolute size-[70%] rounded-full bg-[radial-gradient(circle,rgb(59_225_255/0.22),rgb(124_92_255/0.08)_45%,transparent_70%)] blur-xl" />
        <div className="absolute size-[62%] rounded-full border border-signal/20" />
        <div className="absolute size-[80%] rounded-full border border-dashed border-ion/20 [animation:fallback-spin_60s_linear_infinite]" />
      </div>
      {profile.photo ? (
        <div className="absolute left-1/2 top-[7%] aspect-[325/925] h-[165%] -translate-x-1/2 origin-top transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.03]">
          <Image
            src={profile.photo}
            alt={`Portrait of ${profile.fullName}`}
            fill
            sizes="(min-width: 1024px) 26vw, 70vw"
            className="object-contain object-top drop-shadow-[0_20px_40px_rgb(0_0_0/0.55)]"
          />
        </div>
      ) : (
        <div className="absolute inset-0 flex items-center justify-center" role="img" aria-label={`${profile.fullName} monogram`}>
          <span className="relative font-display text-[clamp(5rem,14vw,9rem)] font-semibold tracking-[-0.06em] text-gradient">
            {profile.initials}
          </span>
        </div>
      )}
      {/* Scan lines + vignette */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(0deg,rgb(255_255_255/0.025)_0_1px,transparent_1px_4px)]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void via-void/40 via-25% to-transparent to-55%" />
      {/* Corner brackets */}
      {["left-4 top-4 border-l border-t", "right-4 top-4 border-r border-t", "left-4 bottom-4 border-l border-b", "right-4 bottom-4 border-r border-b"].map((c) => (
        <span key={c} aria-hidden className={cn("absolute size-5 border-signal/60", c)} />
      ))}
      <div className="absolute inset-x-6 bottom-6 flex items-end justify-between">
        <div>
          <p className="font-display text-xl">{profile.fullName}</p>
          <p className="eyebrow mt-1">{profile.title}</p>
        </div>
        <span className="eyebrow text-signal">{profile.location}</span>
      </div>
    </TiltCard>
  );
}

export function About() {
  const [tab, setTab] = useState(0);

  return (
    <section id="about" aria-labelledby="about-title" className="section-y relative">
      <div className="container-x">
        <SectionHeading id="about-title" index="01" label="About" title="Engineering with" accent="purpose." />

        <div className="grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <Reveal className="mx-auto w-full max-w-[26rem] lg:sticky lg:top-28 lg:max-w-none lg:self-start">
            <Portrait />
          </Reveal>

          <div>
            <Reveal>
              <p className="font-display text-[clamp(1.5rem,2.8vw,2.3rem)] leading-[1.2] tracking-[-0.015em]">
                {profile.intro}
              </p>
              <p className="mt-6 max-w-[40rem] text-lg text-ink-2">{about.lead}</p>
            </Reveal>

            {/* Beats as tabs to keep text digestible */}
            <Reveal className="mt-14" delay={0.1}>
              <div role="tablist" aria-label="About me" className="flex gap-1 rounded-full hairline bg-surface/60 p-1 sm:inline-flex">
                {about.beats.map((b, i) => (
                  <button
                    key={b.label}
                    role="tab"
                    id={`about-tab-${i}`}
                    aria-selected={tab === i}
                    aria-controls={`about-panel-${i}`}
                    tabIndex={tab === i ? 0 : -1}
                    onClick={() => setTab(i)}
                    onKeyDown={(e) => {
                      if (e.key === "ArrowRight") setTab((tab + 1) % about.beats.length);
                      if (e.key === "ArrowLeft") setTab((tab - 1 + about.beats.length) % about.beats.length);
                    }}
                    className={cn(
                      "relative flex-1 rounded-full px-5 py-2.5 text-sm transition-colors sm:flex-none",
                      tab === i ? "text-void" : "text-ink-2 hover:text-ink",
                    )}
                  >
                    {tab === i && (
                      <motion.span layoutId="about-tab" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                    )}
                    <span className="relative">{b.label}</span>
                  </button>
                ))}
              </div>
              <div className="relative mt-8 min-h-[9.5rem]">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={tab}
                    role="tabpanel"
                    id={`about-panel-${tab}`}
                    aria-labelledby={`about-tab-${tab}`}
                    initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
                    transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
                    className="max-w-[40rem] text-lg leading-relaxed text-ink-2"
                  >
                    {about.beats[tab].text}
                  </motion.p>
                </AnimatePresence>
              </div>
            </Reveal>

            {/* How I work */}
            <Reveal className="mt-12" delay={0.1}>
              <p className="eyebrow mb-5">How I work — across the lifecycle</p>
              <ol className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl hairline bg-line sm:grid-cols-3">
                {about.lifecycle.map((step, i) => (
                  <li key={step} className="bg-base p-5 transition-colors duration-500 hover:bg-surface">
                    <span className="font-mono text-xs text-signal">{String(i + 1).padStart(2, "0")}</span>
                    <p className="mt-3 text-[0.95rem] leading-snug">{step}</p>
                  </li>
                ))}
              </ol>
            </Reveal>

            {/* Stats */}
            <Reveal className="mt-12" delay={0.1}>
              <dl className="grid grid-cols-2 gap-8 border-t border-line pt-10 sm:grid-cols-4">
                {stats.map((s) => (
                  <div key={s.label} className="flex flex-col-reverse">
                    <dt className="eyebrow mt-2">{s.label}</dt>
                    <dd className="font-display text-5xl tracking-tight">
                      <Counter to={s.value} />
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal className="mt-12" delay={0.1}>
              <ul className="flex flex-wrap gap-2" aria-label="Professional strengths">
                {about.strengths.map((s) => (
                  <li key={s} className="rounded-full hairline px-4 py-2 text-sm text-ink-2">
                    {s}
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
