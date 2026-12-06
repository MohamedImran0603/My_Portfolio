"use client";

import { Canvas } from "@react-three/fiber";
import { View, PerformanceMonitor } from "@react-three/drei";
import { useState } from "react";
import { useIsMobile, useReducedMotionPref } from "@/hooks/useMediaQuery";

/**
 * One WebGL context for the whole page. Each section renders into it via drei <View>,
 * and Views only draw while their tracked element is on screen.
 */
export default function SceneCanvas() {
  const mobile = useIsMobile();
  const reduced = useReducedMotionPref();
  const [dprCap, setDprCap] = useState(mobile ? 1.5 : 1.75);

  return (
    <Canvas
      aria-hidden
      className="!fixed inset-0 !pointer-events-none"
      style={{ position: "fixed", inset: 0, zIndex: 1, pointerEvents: "none" }}
      dpr={[1, dprCap]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop={reduced ? "demand" : "always"}
      camera={{ position: [0, 0, 6], fov: 40 }}
    >
      <PerformanceMonitor onDecline={() => setDprCap((d) => Math.max(1, d - 0.35))} />
      <View.Port />
    </Canvas>
  );
}
