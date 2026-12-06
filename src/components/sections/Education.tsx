"use client";

import { motion, useReducedMotion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { education } from "@/content/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

/** Line-art "orbit of knowledge" that draws itself on scroll. */
function AcademicArt() {
  const reduced = useReducedMotion();
  const draw = (delay: number) => ({
    initial: { pathLength: reduced ? 1 : 0, opacity: 0 },
    whileInView: { pathLength: 1, opacity: 1 },
    viewport: { once: true },
    transition: { duration: 2, delay, ease: [0.2, 0.8, 0.2, 1] as const },
  });
  return (
    <svg viewBox="0 0 300 300" className="size-full" fill="none" aria-hidden>
      <motion.circle cx="150" cy="150" r="120" stroke="rgb(255 255 255 / .08)" {...draw(0)} />
      <motion.ellipse cx="150" cy="150" rx="120" ry="46" stroke="rgb(59 225 255 / .45)" transform="rotate(-25 150 150)" {...draw(0.2)} />
      <motion.ellipse cx="150" cy="150" rx="120" ry="46" stroke="rgb(124 92 255 / .45)" transform="rotate(35 150 150)" {...draw(0.4)} />
      <motion.ellipse cx="150" cy="150" rx="46" ry="120" stroke="rgb(255 255 255 / .12)" {...draw(0.6)} />
      <motion.path d="M150 112 L196 134 L150 156 L104 134 Z" stroke="#3be1ff" strokeWidth="1.5" strokeLinejoin="round" {...draw(0.8)} />
      <motion.path d="M122 145 V170 C122 180 178 180 178 170 V145" stroke="#3be1ff" strokeWidth="1.5" {...draw(1)} />
      <motion.path d="M196 134 V160" stroke="#7c5cff" strokeWidth="1.5" strokeLinecap="round" {...draw(1.2)} />
      {[
        [258, 101],
        [42, 199],
        [196, 247],
      ].map(([x, y], i) => (
        <motion.circle key={i} cx={x} cy={y} r="4" fill={i === 1 ? "#7c5cff" : "#3be1ff"} initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 1.4 + i * 0.15 }} />
      ))}
    </svg>
  );
}

export function Education() {
  const details = [
    { label: "Institution", value: education.institution },
    { label: "Faculty", value: education.faculty },
    { label: "Department", value: education.department },
    { label: "Location", value: education.location },
    { label: education.period ? "Period" : "Status", value: education.period ?? education.status },
  ];

  return (
    <section id="education" aria-labelledby="education-title" className="section-y relative">
      <div className="container-x">
        <SectionHeading id="education-title" index="05" label="Education" title="Foundations in" accent="Computer Science." />

        <Reveal>
          <article className="relative overflow-hidden rounded-[2rem] hairline bg-surface/50">
            <div aria-hidden className="absolute -right-32 -top-32 size-96 rounded-full bg-[radial-gradient(circle,rgb(124_92_255/0.15),transparent_65%)] blur-2xl" />
            <div className="grid gap-10 p-6 md:p-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:items-center">
              <div>
                <div className="flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-full bg-signal/10 text-signal">
                    <GraduationCap className="size-5" aria-hidden />
                  </span>
                  <span className="eyebrow">{education.short} · {education.status}</span>
                </div>
                <h3 className="mt-6 text-[clamp(1.8rem,4vw,3.2rem)] leading-[1.05]">{education.degree}</h3>
                <p className="mt-6 max-w-[40rem] text-lg text-ink-2">{education.summary}</p>

                <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl hairline bg-line sm:grid-cols-2">
                  {details.map((d) => (
                    <div key={d.label} className="bg-base/90 p-5 last:sm:col-span-2">
                      <dt className="eyebrow">{d.label}</dt>
                      <dd className="mt-2 text-[0.98rem]">{d.value}</dd>
                    </div>
                  ))}
                </dl>

                <ul className="mt-8 flex flex-wrap gap-2" aria-label="Areas of study">
                  {education.focus.map((f) => (
                    <li key={f} className="rounded-full hairline px-3.5 py-1.5 text-sm text-ink-2">
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mx-auto w-full max-w-[22rem]">
                <AcademicArt />
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
