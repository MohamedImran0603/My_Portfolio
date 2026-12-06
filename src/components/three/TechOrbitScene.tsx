"use client";

import { Component, Suspense, useMemo, useRef, type ReactNode } from "react";
import { useFrame } from "@react-three/fiber";
import { PerspectiveCamera, useTexture, View } from "@react-three/drei";
import { Color, SRGBColorSpace, Vector3, type Group, type Sprite, type SpriteMaterial } from "three";
import { TECH, type TechId } from "@/content/profile";
import { orbitStore } from "@/lib/sceneStore";
import { pointer } from "@/lib/pointer";
import { damp } from "@/lib/random";
import { useReducedMotionPref } from "@/hooks/useMediaQuery";

const IDS = Object.keys(TECH) as TechId[];
const RADIUS = 2.05;
const tmp = new Vector3();

/** Evenly distributed points on a sphere (Fibonacci lattice). */
function fibonacciSphere(n: number, r: number) {
  const pts: [number, number, number][] = [];
  const phi = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const rad = Math.sqrt(1 - y * y);
    const theta = phi * i;
    pts.push([Math.cos(theta) * rad * r, y * r, Math.sin(theta) * rad * r]);
  }
  return pts;
}

function Orbit() {
  const reduced = useReducedMotionPref();
  const group = useRef<Group>(null);
  const sprites = useRef<(Sprite | null)[]>([]);
  const rot = useRef({ x: 0.25, y: 0, vx: 0, vy: 0 });
  const textures = useTexture(IDS.map((id) => `/tech/${id}.svg`));
  textures.forEach((t) => {
    t.colorSpace = SRGBColorSpace;
    t.anisotropy = 4;
  });
  const points = useMemo(() => fibonacciSphere(IDS.length, RADIUS), []);
  const dim = useMemo(() => new Color("#5c6378"), []);
  const white = useMemo(() => new Color("#ffffff"), []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const r = rot.current;
    // Drag velocity from the DOM layer, otherwise a slow idle spin.
    if (orbitStore.dragging) {
      r.vx = orbitStore.vx;
      r.vy = orbitStore.vy;
      orbitStore.vx *= 0.5;
      orbitStore.vy *= 0.5;
    } else {
      r.vx = damp(r.vx, 0, 2, dt);
      r.vy = damp(r.vy, reduced ? 0 : 0.18, 1.2, dt);
    }
    r.y += r.vy * dt;
    r.x = Math.max(-0.9, Math.min(0.9, r.x + r.vx * dt));

    const g = group.current;
    if (!g) return;
    g.rotation.y = r.y + pointer.x * 0.15;
    g.rotation.x = r.x - pointer.y * 0.1;
    g.updateMatrixWorld();

    const active = orbitStore.active;
    sprites.current.forEach((s, i) => {
      if (!s) return;
      s.getWorldPosition(tmp);
      const depth = (tmp.z + RADIUS) / (RADIUS * 2); // 0 back → 1 front
      const isActive = !active || active.has(IDS[i]);
      const mat = s.material as SpriteMaterial;
      const targetOpacity = isActive ? 0.25 + depth * 0.75 : 0.08;
      mat.opacity = damp(mat.opacity, targetOpacity, 8, dt);
      mat.color.lerp(isActive ? white : dim, 1 - Math.exp(-8 * dt));
      const base = 0.36 + depth * 0.16;
      const target = active && isActive ? base * 1.35 : base;
      const sc = damp(s.scale.x, target, 8, dt);
      s.scale.set(sc, sc, 1);
    });
  });

  return (
    <group ref={group}>
      {/* Structural wire sphere */}
      <mesh>
        <sphereGeometry args={[RADIUS * 0.985, 28, 18]} />
        <meshBasicMaterial color="#3be1ff" wireframe transparent opacity={0.045} depthWrite={false} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.32, 32, 32]} />
        <meshBasicMaterial color="#3be1ff" transparent opacity={0.12} />
      </mesh>
      {points.map((p, i) => (
        <sprite
          key={IDS[i]}
          ref={(el) => {
            sprites.current[i] = el;
          }}
          position={p}
          scale={[0.4, 0.4, 1]}
        >
          <spriteMaterial map={textures[i]} transparent opacity={0.8} depthWrite={false} />
        </sprite>
      ))}
    </group>
  );
}

/** Keeps a failed texture load from taking down the shared WebGL canvas. */
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function TechOrbitScene({ className }: { className?: string }) {
  return (
    <View className={className}>
      <PerspectiveCamera makeDefault position={[0, 0, 6.4]} fov={40} />
      <SceneBoundary>
        <Suspense fallback={null}>
          <Orbit />
        </Suspense>
      </SceneBoundary>
    </View>
  );
}
