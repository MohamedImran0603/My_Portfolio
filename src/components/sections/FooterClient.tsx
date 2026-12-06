"use client";

import { ArrowUp } from "lucide-react";
import { scrollToId } from "@/lib/scroll";

export function FooterLink({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <a
      href={`#${id}`}
      onClick={(e) => {
        e.preventDefault();
        scrollToId(id);
      }}
      className="text-ink-2 transition-colors hover:text-ink"
    >
      {children}
    </a>
  );
}

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => scrollToId("home")}
      className="group inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-ink-2 transition-colors hover:text-ink"
    >
      Back to top
      <span className="grid size-10 place-items-center rounded-full hairline transition-transform duration-500 group-hover:-translate-y-1">
        <ArrowUp className="size-4" aria-hidden />
      </span>
    </button>
  );
}
