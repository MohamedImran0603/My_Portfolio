"use client";

import dynamic from "next/dynamic";
import { useWebGL } from "@/hooks/useWebGL";
import { cn } from "@/lib/cn";

/* Scenes are code-split and only loaded on the client. */
const SceneCanvas = dynamic(() => import("./SceneCanvas"), { ssr: false });
const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });
const TechOrbitScene = dynamic(() => import("./TechOrbitScene"), { ssr: false });
const NeuralGraphScene = dynamic(() => import("./NeuralGraphScene"), { ssr: false });

/** The single shared WebGL canvas. Renders nothing when WebGL is unavailable. */
export function SceneRoot() {
  const gl = useWebGL();
  if (!gl) return null;
  return <SceneCanvas />;
}

/* ───── Static fallbacks (no WebGL) ───── */

function CoreFallback() {
  return (
    <div className="absolute inset-0 flex items-start justify-center pt-[8vh] lg:items-center lg:justify-end lg:pr-[12vw] lg:pt-0" aria-hidden>
      <div className="relative size-[min(70vw,440px)]">
        <div className="absolute inset-[18%] rounded-full bg-[radial-gradient(circle_at_40%_35%,#9feaff_0%,#3be1ff_18%,#2f6bff_45%,#7c5cff_70%,transparent_72%)] opacity-80 blur-[2px]" />
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgb(59_225_255/0.25),transparent_65%)] blur-2xl" />
        <div className="absolute inset-[6%] rounded-full border border-signal/30 [animation:fallback-spin_40s_linear_infinite]" style={{ borderStyle: "dashed" }} />
        <div className="absolute inset-[-4%] rounded-full border border-ion/25" />
      </div>
    </div>
  );
}

function GraphFallback() {
  return (
    <div className="absolute inset-0 grid-dots opacity-60" aria-hidden>
      <div className="absolute left-1/2 top-1/2 size-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(59_225_255/0.35),transparent_65%)] blur-xl" />
    </div>
  );
}

type Kind = "hero" | "orbit" | "graph";

/**
 * Placeholder that marks where a 3D view should render on the page.
 * With WebGL it hosts a drei <View>; without it, a static designed fallback.
 */
export function SceneSlot({ kind, className }: { kind: Kind; className?: string }) {
  const gl = useWebGL();
  const cls = cn("absolute inset-0", className);
  if (gl === null) return <div className={cls} aria-hidden />;
  if (!gl) {
    if (kind === "hero") return <CoreFallback />;
    if (kind === "graph") return <GraphFallback />;
    return null;
  }
  if (kind === "hero") return <HeroScene className={cls} />;
  if (kind === "orbit") return <TechOrbitScene className={cls} />;
  return <NeuralGraphScene className={cls} />;
}
