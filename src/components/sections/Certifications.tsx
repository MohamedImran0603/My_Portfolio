"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Award, BadgeCheck, ExternalLink, Users } from "lucide-react";
import { certifications, memberships } from "@/content/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, staggerChild, staggerParent } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";

export function Certifications() {
  return (
    <section id="certifications" aria-labelledby="certifications-title" className="section-y relative">
      <div className="container-x">
        <SectionHeading
          id="certifications-title"
          index="06"
          label="Certifications"
          title="Always"
          accent="learning."
          description="Courses and programmes completed across programming, AI, and cloud — plus professional memberships."
        />

        <motion.ul
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        >
          {certifications.map((c, i) => (
            <motion.li key={c.title} variants={staggerChild}>
              <TiltCard className="group rounded-3xl" max={5}>
                <article className="flex h-full min-h-[15rem] flex-col rounded-3xl hairline bg-surface/50 p-7 transition-colors duration-500 group-hover:border-line-strong">
                  {c.image && (
                    <div className="relative -mx-2 -mt-2 mb-6 aspect-[4/3] overflow-hidden rounded-2xl">
                      <Image src={c.image} alt={`${c.title} certificate`} fill sizes="(min-width: 1024px) 30vw, 90vw" className="object-cover" />
                    </div>
                  )}
                  <div className="flex items-start justify-between">
                    <span className="grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-signal/20 to-ion/20 text-signal ring-1 ring-white/10 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                      <Award className="size-5" aria-hidden />
                    </span>
                    <span className="font-mono text-xs text-ink-3">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-6 text-2xl leading-tight">{c.title}</h3>
                  {c.issuer && <p className="mt-2 text-sm text-ink-2">{c.issuer}</p>}
                  {c.note && <p className="mt-3 text-sm leading-relaxed text-ink-3">{c.note}</p>}
                  <div className="mt-auto flex items-center justify-between pt-6">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-2">
                      <BadgeCheck className="size-3.5 text-signal" aria-hidden />
                      {c.date ?? "Completed"}
                    </span>
                    {c.verifyUrl && (
                      <a
                        href={c.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm text-signal hover:underline"
                        aria-label={`Verify ${c.title} (opens in a new tab)`}
                      >
                        Verify <ExternalLink className="size-3.5" aria-hidden />
                      </a>
                    )}
                  </div>
                </article>
              </TiltCard>
            </motion.li>
          ))}
        </motion.ul>

        <Reveal className="mt-16">
          <p className="eyebrow mb-5">Professional memberships</p>
          <ul className="grid gap-4 sm:grid-cols-2">
            {memberships.map((m) => (
              <li key={m.org} className="flex items-center gap-5 rounded-2xl hairline bg-base p-5">
                <span className="grid size-12 shrink-0 place-items-center rounded-full border border-signal/30 text-signal">
                  <Users className="size-5" aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-lg">{m.title}</p>
                  <p className="text-sm text-ink-2">{m.org}</p>
                </div>
                {m.date && <span className="ml-auto font-mono text-xs text-ink-3">{m.date}</span>}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
