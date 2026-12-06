"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { projects, profile, type Project } from "@/content/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { Button } from "@/components/ui/Button";
import { GitHubIcon } from "@/components/ui/Icons";
import { ProjectCover } from "./ProjectCover";
import { lockScroll } from "@/lib/scroll";
import { cn } from "@/lib/cn";

const EASE = [0.2, 0.8, 0.2, 1] as const;

function StatusBadge({ status }: { status: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink">
      <span className="size-1.5 rounded-full bg-signal" aria-hidden />
      {status}
    </span>
  );
}

function ProjectCard({ project, onOpen, featured }: { project: Project; onOpen: () => void; featured?: boolean }) {
  return (
    <TiltCard className="group rounded-[1.75rem]" max={featured ? 4 : 6}>
      <article className="relative flex h-full flex-col overflow-hidden rounded-[1.75rem] hairline bg-surface/60 transition-colors duration-500 group-hover:border-line-strong">
        <div className="relative">
          <ProjectCover project={project} className={cn("w-full", featured ? "aspect-[16/9] lg:aspect-[21/9]" : "aspect-[16/10]")} />
          <div className="absolute left-5 top-5 flex gap-2">
            {project.status && <StatusBadge status={project.status} />}
          </div>
          {/* Hover reveal: stack */}
          <div className="absolute inset-x-0 bottom-0 translate-y-3 bg-gradient-to-t from-void/95 via-void/70 to-transparent p-5 pt-14 opacity-0 transition-all duration-500 ease-[var(--ease-out-expo)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
            <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
              {project.tech.map((t) => (
                <li key={t} className="rounded-full bg-white/[0.08] px-2.5 py-1 font-mono text-[0.7rem] text-ink">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-6 md:p-8">
          <div className="flex items-center justify-between gap-4">
            <span className="eyebrow">
              <span className="text-signal">{project.index}</span> — {project.context}
            </span>
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} on GitHub (opens in a new tab)`}
                className="relative z-10 grid size-9 place-items-center rounded-full hairline text-ink-2 transition-colors hover:text-ink"
              >
                <GitHubIcon className="size-4" />
              </a>
            )}
          </div>
          <h3 className={cn("mt-4", featured ? "text-[clamp(1.8rem,3.5vw,3rem)]" : "text-[clamp(1.5rem,2.4vw,2rem)]")}>
            {/* Stretched button makes the whole card open the case study */}
            <button type="button" onClick={onOpen} data-cursor="View" className="text-left after:absolute after:inset-0 after:content-['']">
              {project.title}
            </button>
          </h3>
          <p className="mt-3 max-w-[40rem] text-ink-2">{project.short}</p>
          <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm text-ink transition-colors group-hover:text-signal">
            View case study
            <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
          </span>
        </div>
      </article>
    </TiltCard>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const reduced = useReducedMotion();
  const panel = useRef<HTMLDivElement>(null);
  const opener = useRef<Element | null>(null);

  useEffect(() => {
    opener.current = document.activeElement;
    lockScroll(true);
    panel.current?.querySelector<HTMLElement>("button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab" || !panel.current) return;
      const f = Array.from(panel.current.querySelectorAll<HTMLElement>("a[href], button"));
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      lockScroll(false);
      window.removeEventListener("keydown", onKey);
      (opener.current as HTMLElement | null)?.focus?.();
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-end justify-center md:items-center md:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <button type="button" aria-label="Close case study" tabIndex={-1} onClick={onClose} className="absolute inset-0 bg-void/80 backdrop-blur-md" />
      <motion.div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        data-lenis-prevent
        initial={{ y: reduced ? 0 : 60, opacity: 0, scale: reduced ? 1 : 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: reduced ? 0 : 40, opacity: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="relative max-h-[92svh] w-full max-w-4xl overflow-y-auto overscroll-contain rounded-t-[2rem] hairline bg-base md:rounded-[2rem]"
      >
        <div className="sticky top-0 z-10 flex justify-end p-4">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid size-11 place-items-center rounded-full glass text-ink transition-transform hover:rotate-90"
          >
            <X className="size-5" />
          </button>
        </div>
        <ProjectCover project={project} className="-mt-[4.75rem] aspect-[16/8] w-full" />

        <div className="p-6 md:p-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className="eyebrow">
              <span className="text-signal">{project.index}</span> — {project.context}
            </span>
            {project.status && <StatusBadge status={project.status} />}
          </div>
          <h3 id="project-modal-title" className="mt-4 text-[clamp(2rem,5vw,3.5rem)]">
            {project.title}
          </h3>

          <div className="mt-8 grid gap-10 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            <div className="space-y-4 text-lg leading-relaxed text-ink-2">
              {project.description.map((d) => (
                <p key={d}>{d}</p>
              ))}
            </div>
            <div>
              <p className="eyebrow mb-4">Tech stack</p>
              <ul className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <li key={t} className="rounded-full hairline px-3 py-1.5 font-mono text-xs text-ink">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 border-t border-line pt-8">
            <p className="eyebrow mb-5">{project.listTitle}</p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {project.list.map((item, i) => (
                <li key={item} className="flex gap-4 rounded-2xl bg-white/[0.025] p-4">
                  <span className="font-mono text-xs text-signal">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-[0.95rem]">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            {project.github ? (
              <Button href={project.github} external icon={<GitHubIcon className="size-4" />}>
                View repository
              </Button>
            ) : (
              <p className="text-sm text-ink-3">
                Repository not public.{" "}
                <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className="text-ink-2 underline decoration-line-strong underline-offset-4 hover:text-ink">
                  See more on GitHub
                </a>
              </p>
            )}
            {project.live && (
              <Button href={project.live} external variant="ghost" icon={<ArrowUpRight className="size-4" />}>
                Live demo
              </Button>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

const noopSubscribe = () => () => {};

export function Projects() {
  const [open, setOpen] = useState<Project | null>(null);
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const close = useCallback(() => setOpen(null), []);
  const [featured, ...rest] = projects;

  return (
    <section id="projects" aria-labelledby="projects-title" className="section-y relative">
      <div className="container-x">
        <SectionHeading
          id="projects-title"
          index="04"
          label="Projects"
          title="Selected"
          accent="work."
          description="From academic web platforms to mobile apps and production systems I've helped test and improve."
        />

        <div className="grid gap-6 md:grid-cols-2">
          <Reveal className="md:col-span-2">
            <ProjectCard project={featured} featured onOpen={() => setOpen(featured)} />
          </Reveal>
          {rest.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 0.08}>
              <ProjectCard project={p} onOpen={() => setOpen(p)} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 flex justify-center">
          <Button href={profile.socials.github} external variant="ghost" icon={<GitHubIcon className="size-4" />}>
            More on GitHub
          </Button>
        </Reveal>
      </div>

      {/* Portalled to <body> so the dialog sits above the fixed nav, outside <main>'s stacking context. */}
      {mounted &&
        createPortal(
          <AnimatePresence>{open && <ProjectModal key={open.slug} project={open} onClose={close} />}</AnimatePresence>,
          document.body,
        )}
    </section>
  );
}
