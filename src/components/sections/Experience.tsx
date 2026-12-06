"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Briefcase } from "lucide-react";
import { experience } from "@/content/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Experience() {
  const track = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start 70%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  return (
    <section id="experience" aria-labelledby="experience-title" className="section-y relative">
      <div className="container-x">
        <SectionHeading
          id="experience-title"
          index="03"
          label="Experience"
          title="Learning inside"
          accent="real systems."
          description="Hands-on internship work across production debugging, database testing, and frontend development."
        />

        <ol ref={track} className="relative ml-2 md:ml-[calc(25%-1px)]">
          {/* Rail */}
          <span aria-hidden className="absolute left-0 top-2 bottom-2 w-px bg-line" />
          <motion.span
            aria-hidden
            style={{ scaleY: progress }}
            className="absolute left-0 top-2 bottom-2 w-px origin-top bg-gradient-to-b from-signal via-signal to-ion shadow-[0_0_12px_rgb(59_225_255/0.6)]"
          />

          {experience.map((job, i) => (
            <li key={job.org} className="relative pb-20 pl-8 last:pb-0 md:pl-14">
              {/* Node */}
              <span aria-hidden className="absolute -left-[7px] top-2 grid size-[15px] place-items-center rounded-full border border-signal/60 bg-void">
                <span className="size-[5px] rounded-full bg-signal shadow-[0_0_10px_#3be1ff]" />
              </span>

              {/* Meta (left column on desktop) */}
              <Reveal className="md:absolute md:right-[calc(100%+3.5rem)] md:top-0 md:w-[min(18rem,22vw)] md:text-right">
                <p className="eyebrow text-signal">{String(i + 1).padStart(2, "0")} — Internship</p>
                {job.period && <p className="mt-2 font-mono text-sm text-ink-2">{job.period}</p>}
              </Reveal>

              <Reveal delay={0.05} className="mt-3 md:mt-0">
                <article className="spotlight group rounded-3xl hairline bg-surface/50 p-6 backdrop-blur-sm transition-colors duration-500 hover:border-line-strong md:p-9"
                  onPointerMove={(e) => {
                    const r = e.currentTarget.getBoundingClientRect();
                    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
                    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
                  }}
                >
                  <header className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="text-[clamp(1.5rem,3vw,2.2rem)]">{job.role}</h3>
                      <p className="mt-2 flex items-center gap-2 text-ink-2">
                        <Briefcase className="size-4 text-signal" aria-hidden />
                        {job.org}
                      </p>
                    </div>
                  </header>

                  <p className="mt-6 max-w-[44rem] text-ink-2">{job.summary}</p>

                  <ul className="mt-6 grid gap-3">
                    {job.points.map((p) => (
                      <li key={p} className="flex gap-3 text-[0.95rem] leading-relaxed">
                        <span aria-hidden className="mt-[0.6em] h-px w-3 shrink-0 bg-signal" />
                        {p}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-col gap-5 border-t border-line pt-6 md:flex-row md:items-end md:justify-between">
                    <ul className="flex flex-wrap gap-2" aria-label="Technologies">
                      {job.tech.map((t) => (
                        <li key={t} className="rounded-full bg-white/[0.04] px-3 py-1 font-mono text-xs text-ink-2">
                          {t}
                        </li>
                      ))}
                    </ul>
                    <p className="max-w-[22rem] text-sm italic text-ink-3 md:text-right">{job.takeaway}</p>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
