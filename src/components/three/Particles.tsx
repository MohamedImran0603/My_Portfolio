"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { AdditiveBlending, BufferAttribute, BufferGeometry, Color, ShaderMaterial, type Points } from "three";
import { pointsFragment, pointsVertex } from "./shaders";
import { mulberry32 } from "@/lib/random";
import { pointer } from "@/lib/pointer";

interface Props {
  count: number;
  spread?: [number, number, number];
  color?: string;
  size?: number;
  opacity?: number;
  seed?: number;
  parallax?: number;
}

/** Depth field of soft twinkling points with gentle pointer parallax. */
export function Particles({ count, spread = [18, 10, 8], color = "#9fdcff", size = 2.2, opacity = 0.8, seed = 7, parallax = 0.25 }: Props) {
  const ref = useRef<Points>(null);
  const dpr = useThree((s) => s.viewport.dpr);

  const geometry = useMemo(() => {
    const rand = mulberry32(seed);
    const pos = new Float32Array(count * 3);
    const seeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (rand() - 0.5) * spread[0];
      pos[i * 3 + 1] = (rand() - 0.5) * spread[1];
      pos[i * 3 + 2] = -rand() * spread[2] + 1.5;
      seeds[i] = rand();
    }
    const g = new BufferGeometry();
    g.setAttribute("position", new BufferAttribute(pos, 3));
    g.setAttribute("aSeed", new BufferAttribute(seeds, 1));
    return g;
  }, [count, seed, spread]);

  const material = useMemo(
    () =>
      new ShaderMaterial({
        vertexShader: pointsVertex,
        fragmentShader: pointsFragment,
        transparent: true,
        depthWrite: false,
        blending: AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uSize: { value: size },
          uPixelRatio: { value: dpr },
          uColor: { value: new Color(color) },
          uOpacity: { value: opacity },
        },
      }),
    [color, dpr, opacity, size],
  );

  useFrame((state) => {
    material.uniforms.uTime.value = state.clock.elapsedTime;
    const p = ref.current;
    if (!p) return;
    p.position.x += (pointer.x * parallax - p.position.x) * 0.03;
    p.position.y += (pointer.y * parallax * 0.6 - p.position.y) * 0.03;
  });

  return <points ref={ref} geometry={geometry} material={material} frustumCulled={false} />;
}
