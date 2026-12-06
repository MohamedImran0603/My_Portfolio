"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { navItems, profile } from "@/content/profile";
import { lockScroll, scrollToId } from "@/lib/scroll";
import { cn } from "@/lib/cn";
import { GitHubIcon, LinkedInIcon } from "./Icons";

const EASE = [0.2, 0.8, 0.2, 1] as const;

function useActiveSection() {
  const [active, setActive] = useState<string>("home");
  useEffect(() => {
    const els = navItems.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

export function Nav() {
  const active = useActiveSection();
  const reduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile menu: scroll lock, Esc to close, focus trap.
  useEffect(() => {
    if (!open) return;
    lockScroll(true);
    const first = menuRef.current?.querySelector<HTMLElement>("a, button");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key !== "Tab" || !menuRef.current) return;
      const f = Array.from(menuRef.current.querySelectorAll<HTMLElement>("a, button"));
      const all = [toggleRef.current!, ...f];
      const i = all.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && i <= 0) {
        e.preventDefault();
        all[all.length - 1].focus();
      } else if (!e.shiftKey && i === all.length - 1) {
        e.preventDefault();
        all[0].focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      lockScroll(false);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    // Let the menu close (and scroll unlock) before scrolling.
    requestAnimationFrame(() => scrollToId(id));
  };

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 md:pt-5">
        <motion.nav
          aria-label="Primary"
          initial={reduced ? false : { y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
          className={cn(
            "pointer-events-auto flex w-full max-w-[82rem] items-center justify-between rounded-full px-2 py-2 transition-all duration-500 ease-[var(--ease-out-expo)] lg:w-auto lg:gap-2",
            scrolled || open ? "glass shadow-[0_10px_40px_-10px_rgb(0_0_0/0.6)]" : "border border-transparent",
          )}
        >
          <a
            href="#home"
            onClick={go("home")}
            className="flex items-center gap-2.5 rounded-full py-1 pl-1 pr-3"
            aria-label={`${profile.name} — back to top`}
          >
            <span className="relative grid size-9 place-items-center rounded-full bg-gradient-to-br from-signal/90 to-ion/90 font-display text-[0.8rem] font-semibold text-void">
              {profile.initials}
            </span>
            <span className="font-display text-[0.95rem] font-medium tracking-tight lg:hidden xl:inline">{profile.name}</span>
          </a>

          <ul className="hidden items-center lg:flex">
            {navItems
              .filter((n) => n.id !== "home")
              .map((item) => {
                const isActive = active === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={go(item.id)}
                      aria-current={isActive ? "true" : undefined}
                      className={cn(
                        "relative block rounded-full px-3.5 py-2 text-[0.82rem] transition-colors duration-300",
                        isActive ? "text-ink" : "text-ink-2 hover:text-ink",
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 -z-10 rounded-full bg-white/[0.07] ring-1 ring-white/10"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        />
                      )}
                      {item.label}
                    </a>
                  </li>
                );
              })}
          </ul>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="relative grid size-11 place-items-center rounded-full hairline bg-white/[0.03] lg:hidden"
          >
            <span className="sr-only">Menu</span>
            <span
              className={cn(
                "absolute h-px w-4.5 bg-ink transition-transform duration-500 ease-[var(--ease-out-expo)]",
                open ? "rotate-45" : "-translate-y-[3.5px]",
              )}
            />
            <span
              className={cn(
                "absolute h-px w-4.5 bg-ink transition-transform duration-500 ease-[var(--ease-out-expo)]",
                open ? "-rotate-45" : "translate-y-[3.5px]",
              )}
            />
          </button>
        </motion.nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="fixed inset-0 z-40 flex flex-col bg-void/90 px-[var(--gutter)] pb-10 pt-28 backdrop-blur-2xl lg:hidden"
            initial={{ clipPath: "circle(0% at calc(100% - 2.6rem) 2.6rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 2.6rem) 2.6rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 2.6rem) 2.6rem)" }}
            transition={{ duration: reduced ? 0.01 : 0.7, ease: EASE }}
          >
            <ul className="flex flex-1 flex-col justify-center gap-1">
              {navItems.map((item, i) => (
                <li key={item.id} className="overflow-hidden">
                  <motion.a
                    href={`#${item.id}`}
                    onClick={go(item.id)}
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "110%", transition: { duration: 0.25 } }}
                    transition={{ duration: 0.7, delay: reduced ? 0 : 0.12 + i * 0.045, ease: EASE }}
                    className={cn(
                      "flex items-baseline gap-4 py-1.5 font-display text-[clamp(2rem,9vw,3.2rem)] leading-none tracking-tight",
                      active === item.id ? "text-ink" : "text-ink-2",
                    )}
                  >
                    <span className="font-mono text-xs text-signal">{String(i + 1).padStart(2, "0")}</span>
                    {item.label}
                  </motion.a>
                </li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.5 } }}
              exit={{ opacity: 0 }}
              className="flex items-center justify-between border-t border-line pt-6"
            >
              <span className="eyebrow">{profile.location}</span>
              <div className="flex gap-3">
                <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="grid size-11 place-items-center rounded-full hairline">
                  <GitHubIcon className="size-4.5" />
                </a>
                <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="grid size-11 place-items-center rounded-full hairline">
                  <LinkedInIcon className="size-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
