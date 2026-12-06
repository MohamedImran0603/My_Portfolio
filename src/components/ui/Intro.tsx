"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { profile } from "@/content/profile";
import { markIntroDone } from "@/lib/intro";
import { lockScroll } from "@/lib/scroll";

/**
 * Cinematic intro (once per session). Server-rendered so it covers the first paint;
 * an inline script in <head> marks html[data-intro="skip"] to hide it for repeat
 * visits and reduced-motion users before anything is painted.
 */
export function Intro() {
  const root = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    if (html.dataset.intro === "skip" || !root.current) {
      markIntroDone();
      setGone(true);
      return;
    }

    lockScroll(true);
    const q = gsap.utils.selector(root);
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      try {
        sessionStorage.setItem("mi-intro", "1");
      } catch {}
      lockScroll(false);
      markIntroDone();
      gsap.to(root.current, {
        clipPath: "inset(0 0 100% 0)",
        duration: 1.1,
        ease: "expo.inOut",
        onComplete: () => setGone(true),
      });
    };

    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.from(q(".intro-char"), { yPercent: 120, duration: 1.1, stagger: 0.04 }, 0.1)
      .from(q(".intro-meta"), { opacity: 0, y: 10, duration: 0.8, stagger: 0.08 }, 0.4)
      .fromTo(q(".intro-bar"), { scaleX: 0 }, { scaleX: 1, duration: 1.5, ease: "power2.inOut" }, 0.2);

    // Wait for fonts + the minimum sequence length, whichever is later.
    const fonts = document.fonts?.ready ?? Promise.resolve();
    const minTime = new Promise((r) => setTimeout(r, 1900));
    Promise.all([fonts, minTime]).then(finish);
    const safety = setTimeout(finish, 4000);

    const skip = (e: KeyboardEvent | PointerEvent) => {
      if (e instanceof KeyboardEvent && !["Escape", "Enter", " "].includes(e.key)) return;
      tl.progress(1);
      finish();
    };
    window.addEventListener("keydown", skip);
    root.current.addEventListener("pointerdown", skip);

    return () => {
      clearTimeout(safety);
      window.removeEventListener("keydown", skip);
      tl.kill();
    };
  }, []);

  if (gone) return null;

  return (
    <div
      ref={root}
      className="intro-overlay fixed inset-0 z-[90] flex flex-col justify-between bg-void px-[var(--gutter)] py-8"
      style={{ clipPath: "inset(0 0 0% 0)" }}
      aria-hidden
    >
      <div className="flex items-center justify-between">
        <span className="intro-meta eyebrow">{profile.initials} / Portfolio</span>
        <span className="intro-meta eyebrow">Press Esc to skip</span>
      </div>

      <div className="flex flex-col items-start">
        <div className="overflow-hidden font-display text-[clamp(3rem,12vw,10rem)] font-medium leading-[0.9] tracking-[-0.04em]">
          {profile.name.split("").map((c, i) => (
            <span key={i} className="intro-char inline-block whitespace-pre">
              {c}
            </span>
          ))}
        </div>
        <div className="mt-8 flex w-full items-center gap-6">
          <span className="intro-meta eyebrow whitespace-nowrap text-signal">{profile.title}</span>
          <span className="relative h-px flex-1 overflow-hidden bg-line">
            <span className="intro-bar absolute inset-0 origin-left bg-gradient-to-r from-signal to-ion" />
          </span>
          <span className="intro-meta eyebrow whitespace-nowrap">{profile.location}</span>
        </div>
      </div>

      <div className="intro-meta eyebrow">{profile.roles.join("  ·  ")}</div>
    </div>
  );
}
