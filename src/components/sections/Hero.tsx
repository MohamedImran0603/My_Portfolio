"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowDownRight, ArrowUpRight, MapPin } from "lucide-react";
import { profile } from "@/content/profile";
import { onIntroDone } from "@/lib/intro";
import { cn } from "@/lib/cn";
import { scrollToId } from "@/lib/scroll";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/Icons";
import { SceneSlot } from "@/components/three/Scenes";

gsap.registerPlugin(useGSAP);

/**
 * Splits a word into individually animated letters. A gradient can't be clipped from the parent
 * (transformed inline-blocks paint on their own layers), so each letter gets its own slice of it.
 */
function SplitWord({ text, gradient = false }: { text: string; gradient?: boolean }) {
  const n = text.length;
  return (
    <span className="inline-block overflow-hidden pb-[0.06em] align-bottom" aria-hidden>
      {text.split("").map((c, i) => (
        <span
          key={i}
          className={cn("hero-char inline-block will-change-transform", gradient && "text-gradient")}
          style={
            gradient
              ? { backgroundSize: `${n * 100}% 100%`, backgroundPosition: `${n > 1 ? (i / (n - 1)) * 100 : 0}% 0` }
              : undefined
          }
        >
          {c}
        </span>
      ))}
    </span>
  );
}

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const [first, ...rest] = profile.name.split(" ");

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const q = gsap.utils.selector(root);
      if (reduced) {
        gsap.set(q(".hero-reveal"), { opacity: 1 });
        return;
      }
      const tl = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
      tl.set(q(".hero-reveal"), { opacity: 1 })
        .from(q(".hero-char"), { yPercent: 115, rotate: 6, duration: 1.3, stagger: 0.035 }, 0)
        // fromTo, not from: .hero-reveal elements start at CSS opacity 0, which .from() would
        // record as its end value — leaving them invisible.
        .fromTo(q(".hero-fade"), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, stagger: 0.08 }, 0.35)
        .from(q(".hero-line"), { scaleX: 0, transformOrigin: "left", duration: 1.4 }, 0.3);
      return onIntroDone(() => tl.play());
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] flex-col overflow-hidden"
    >
      {/* Ambient background */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 grid-dots opacity-50" />
        <div className="absolute left-[55%] top-[45%] size-[60vw] max-w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(47_107_255/0.18),transparent_60%)] blur-3xl max-lg:top-[25%] max-lg:left-1/2" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-void" />
      </div>

      {/* 3D core */}
      <SceneSlot kind="hero" />

      <div className="container-x relative z-10 flex flex-1 flex-col justify-end pb-24 pt-[46svh] sm:pt-[50svh] lg:justify-center lg:pb-16 lg:pt-28">
        <div className="max-w-[44rem]">
          <p className="hero-reveal hero-fade eyebrow mb-7 flex items-center gap-3">
            <span className="relative flex size-2">
              <span className="absolute inset-0 rounded-full bg-signal [animation:pulse-ring_2s_ease-out_infinite]" />
              <span className="relative size-2 rounded-full bg-signal" />
            </span>
            {profile.title}
            <span className="h-px w-8 bg-line-strong" />
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-3" aria-hidden /> {profile.location}
            </span>
          </p>

          <h1 className="hero-reveal font-display text-[clamp(3.6rem,13vw,9.5rem)] font-medium leading-[0.86] tracking-[-0.04em]">
            <span className="sr-only">
              {profile.name} — {profile.title}
            </span>
            <SplitWord text={first} />
            <br />
            <SplitWord text={rest.join(" ")} gradient />
          </h1>

          <div className="hero-reveal mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.95rem] text-ink-2 md:text-[1rem]">
            <span className="hero-fade font-display text-lg text-ink md:text-xl">{profile.title}</span>
            {profile.roles.map((r) => (
              <span key={r} className="hero-fade flex items-center gap-4">
                <span className="size-1 rounded-full bg-ink-3" aria-hidden />
                {r}
              </span>
            ))}
          </div>

          <div className="hero-reveal hero-line mt-8 h-px w-full max-w-[34rem] bg-gradient-to-r from-signal/60 via-line-strong to-transparent" />

          <p className="hero-reveal hero-fade mt-8 max-w-[34rem] text-lg leading-relaxed text-ink-2 md:text-xl">
            {profile.headline}
          </p>

          <div className="hero-reveal hero-fade mt-10 flex flex-wrap items-center gap-3">
            <Button href="#projects" onClick={(e) => { e.preventDefault(); scrollToId("projects"); }} icon={<ArrowDownRight className="size-4" />}>
              View My Work
            </Button>
            <Button href="#contact" variant="ghost" onClick={(e) => { e.preventDefault(); scrollToId("contact"); }} icon={<ArrowUpRight className="size-4" />}>
              Contact Me
            </Button>
            <div className="ml-1 flex items-center gap-2">
              <Magnetic>
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile (opens in a new tab)"
                  className="grid size-13 place-items-center rounded-full hairline text-ink-2 transition-colors hover:border-line-strong hover:text-ink"
                >
                  <GitHubIcon className="size-5" />
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile (opens in a new tab)"
                  className="grid size-13 place-items-center rounded-full hairline text-ink-2 transition-colors hover:border-line-strong hover:text-ink"
                >
                  <LinkedInIcon className="size-[1.1rem]" />
                </a>
              </Magnetic>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="hero-reveal hero-fade container-x relative z-10 hidden items-end justify-between pb-8 md:flex">
        <span className="eyebrow">Scroll to explore</span>
        <span className="relative h-12 w-px overflow-hidden bg-line" aria-hidden>
          <span className="absolute inset-x-0 top-0 h-1/2 bg-signal [animation:scroll-cue_1.8s_var(--ease-out-expo)_infinite]" />
        </span>
        <span className="eyebrow">CS @ SEUSL</span>
      </div>
    </section>
  );
}
