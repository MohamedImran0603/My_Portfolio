"use client";

import { useEffect, useRef, useState } from "react";
import { useFinePointer, useReducedMotionPref } from "@/hooks/useMediaQuery";

type Mode = "default" | "link" | "label";

/**
 * Desktop-only custom cursor: a precise dot plus a trailing ring.
 * pointer-events: none everywhere — it never intercepts clicks or selection.
 * Elements can opt into a label with data-cursor="View" etc.
 */
export function Cursor() {
  const fine = useFinePointer();
  const reduced = useReducedMotionPref();
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<Mode>("default");
  const [label, setLabel] = useState("");
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    if (!fine) return;
    const root = document.documentElement;
    root.classList.add("has-cursor");

    const target = { x: -100, y: -100 };
    const ringPos = { x: -100, y: -100 };
    let raf = 0;

    const loop = () => {
      const k = reduced ? 1 : 0.18;
      ringPos.x += (target.x - ringPos.x) * k;
      ringPos.y += (target.y - ringPos.y) * k;
      if (dot.current) dot.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      target.x = e.clientX;
      target.y = e.clientY;
      setVisible(true);
    };
    const onOver = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>(
        "[data-cursor], a, button, [role='button'], label, summary",
      );
      if (!el) {
        setMode("default");
        setLabel("");
        return;
      }
      const l = el.dataset.cursor;
      if (l) {
        setMode("label");
        setLabel(l);
      } else {
        setMode("link");
        setLabel("");
      }
    };
    const onLeave = () => setVisible(false);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [fine, reduced]);

  if (!fine) return null;

  const ringSize = mode === "label" ? 84 : mode === "link" ? 52 : 34;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[100]" style={{ opacity: visible ? 1 : 0, transition: "opacity .3s" }}>
      <div ref={ring} className="absolute left-0 top-0 will-change-transform">
        <div
          className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-[width,height,background-color,border-color] duration-300 ease-[var(--ease-out-expo)]"
          style={{
            width: ringSize * (pressed ? 0.85 : 1),
            height: ringSize * (pressed ? 0.85 : 1),
            borderColor: mode === "default" ? "rgb(255 255 255 / 0.28)" : "rgb(59 225 255 / 0.7)",
            backgroundColor: mode === "label" ? "rgb(59 225 255 / 0.92)" : mode === "link" ? "rgb(59 225 255 / 0.08)" : "transparent",
          }}
        >
          {mode === "label" && (
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-void">{label}</span>
          )}
        </div>
      </div>
      <div ref={dot} className="absolute left-0 top-0 will-change-transform">
        <div
          className="-translate-x-1/2 -translate-y-1/2 rounded-full bg-signal transition-opacity duration-200"
          style={{ width: 6, height: 6, opacity: mode === "label" ? 0 : 1 }}
        />
      </div>
    </div>
  );
}
