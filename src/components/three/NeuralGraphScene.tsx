"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { PerspectiveCamera, View } from "@react-three/drei";
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
  SRGBColorSpace,
  type Group,
  type LineBasicMaterial,
  type Mesh,
  type MeshBasicMaterial,
  type Sprite,
} from "three";
import { research } from "@/content/profile";
import { graphStore } from "@/lib/sceneStore";
import { pointer } from "@/lib/pointer";
import { damp, mulberry32 } from "@/lib/random";
import { makeGlowTexture } from "./shaders";
import { useReducedMotionPref } from "@/hooks/useMediaQuery";
import { Particles } from "./Particles";

const SCALE = 1.3;
const SATELLITES = 70;
const PULSES = 18;

function Graph() {
  const reduced = useReducedMotionPref();
  const group = useRef<Group>(null);
  const nodeRefs = useRef<(Mesh | null)[]>([]);
  const haloRefs = useRef<(Sprite | null)[]>([]);
  const linkMat = useRef<LineBasicMaterial>(null);
  const activeLinkMat = useRef<LineBasicMaterial>(null);

  const data = useMemo(() => {
    const rand = mulberry32(11);
    const nodes = research.nodes.map((n) => n.pos.map((v) => v * SCALE) as [number, number, number]);
    const idIndex = new Map(research.nodes.map((n, i) => [n.id, i]));
    const links: [number, number][] = [];
    research.nodes.forEach((n, i) => n.links.forEach((l) => links.push([i, idIndex.get(l)!])));

    // Satellites: small neurons, each wired to its nearest main node.
    const sat: [number, number, number][] = [];
    const satLinks: number[] = [];
    for (let i = 0; i < SATELLITES; i++) {
      const base = nodes[Math.floor(rand() * nodes.length)];
      const p: [number, number, number] = [
        base[0] + (rand() - 0.5) * 1.6,
        base[1] + (rand() - 0.5) * 1.6,
        base[2] + (rand() - 0.5) * 1.6,
      ];
      sat.push(p);
      let best = 0;
      let bd = Infinity;
      nodes.forEach((m, j) => {
        const d = (m[0] - p[0]) ** 2 + (m[1] - p[1]) ** 2 + (m[2] - p[2]) ** 2;
        if (d < bd) {
          bd = d;
          best = j;
        }
      });
      satLinks.push(...p, ...nodes[best]);
    }

    const linkGeo = new BufferGeometry();
    linkGeo.setAttribute("position", new BufferAttribute(new Float32Array(links.flatMap(([a, b]) => [...nodes[a], ...nodes[b]])), 3));
    const satLinkGeo = new BufferGeometry();
    satLinkGeo.setAttribute("position", new BufferAttribute(new Float32Array(satLinks), 3));
    const satGeo = new BufferGeometry();
    satGeo.setAttribute("position", new BufferAttribute(new Float32Array(sat.flat()), 3));
    const activeGeo = new BufferGeometry();
    activeGeo.setAttribute("position", new BufferAttribute(new Float32Array(links.length * 6), 3));

    const pulseGeo = new BufferGeometry();
    pulseGeo.setAttribute("position", new BufferAttribute(new Float32Array(PULSES * 3), 3));
    const pulses = Array.from({ length: PULSES }, () => ({
      link: Math.floor(rand() * links.length),
      t: rand(),
      speed: 0.25 + rand() * 0.45,
      dir: rand() > 0.5 ? 1 : -1,
    }));

    return { nodes, links, linkGeo, satLinkGeo, satGeo, activeGeo, pulseGeo, pulses, rand };
  }, []);

  const glow = useMemo(() => {
    const t = new CanvasTexture(makeGlowTexture("rgba(160,235,255,0.9)", "rgba(124,92,255,0.18)"));
    t.colorSpace = SRGBColorSpace;
    return t;
  }, []);
  const cyan = useMemo(() => new Color("#3be1ff"), []);
  const muted = useMemo(() => new Color("#4a5a7a"), []);
  const hot = useMemo(() => new Color("#ffffff"), []);

  useFrame((state, delta) => {
    const dt = reduced ? 0 : Math.min(delta, 0.05);
    const g = group.current;
    if (g) {
      g.rotation.y += dt * 0.08;
      g.rotation.x = damp(g.rotation.x, -pointer.y * 0.25, 2, dt || 1);
      g.position.x = damp(g.position.x, pointer.x * 0.15, 2, dt || 1);
    }

    const activeId = graphStore.active;
    const activeIndex = activeId ? research.nodes.findIndex((n) => n.id === activeId) : -1;
    const neighbours = new Set<number>();
    if (activeIndex >= 0) {
      data.links.forEach(([a, b]) => {
        if (a === activeIndex) neighbours.add(b);
        if (b === activeIndex) neighbours.add(a);
      });
    }

    const k = 1 - Math.exp(-10 * Math.min(delta, 0.05));
    nodeRefs.current.forEach((m, i) => {
      if (!m) return;
      const isActive = i === activeIndex;
      const isNear = neighbours.has(i);
      const base = i === 0 ? 0.14 : 0.09;
      const target = isActive ? base * 1.9 : isNear ? base * 1.3 : base;
      const s = m.scale.x + (target - m.scale.x) * k;
      m.scale.setScalar(s);
      const mat = m.material as MeshBasicMaterial;
      mat.color.lerp(isActive ? hot : activeIndex < 0 || isNear ? cyan : muted, k);
      const h = haloRefs.current[i];
      if (h) {
        const hs = isActive ? 1.6 : i === 0 ? 1.1 : 0.7;
        h.scale.setScalar(h.scale.x + (hs - h.scale.x) * k);
        h.material.opacity += ((activeIndex < 0 || isActive || isNear ? (isActive ? 0.95 : 0.5) : 0.15) - h.material.opacity) * k;
      }
    });

    // Highlight the active node's links.
    const ap = data.activeGeo.attributes.position.array as Float32Array;
    ap.fill(0);
    let w = 0;
    if (activeIndex >= 0) {
      data.links.forEach(([a, b]) => {
        if (a !== activeIndex && b !== activeIndex) return;
        ap.set(data.nodes[a], w);
        ap.set(data.nodes[b], w + 3);
        w += 6;
      });
    }
    data.activeGeo.attributes.position.needsUpdate = true;
    data.activeGeo.setDrawRange(0, w / 3);
    if (linkMat.current) linkMat.current.opacity = damp(linkMat.current.opacity, activeIndex >= 0 ? 0.12 : 0.3, 6, Math.min(delta, 0.05));
    if (activeLinkMat.current) activeLinkMat.current.opacity = 0.75 + Math.sin(state.clock.elapsedTime * 4) * 0.2;

    // Pulses.
    const pp = data.pulseGeo.attributes.position.array as Float32Array;
    data.pulses.forEach((p, i) => {
      p.t += dt * p.speed;
      if (p.t > 1) {
        p.t = 0;
        p.link = Math.floor(data.rand() * data.links.length);
        p.dir = data.rand() > 0.5 ? 1 : -1;
      }
      const [a, b] = data.links[p.link];
      const A = data.nodes[p.dir > 0 ? a : b];
      const B = data.nodes[p.dir > 0 ? b : a];
      pp[i * 3] = A[0] + (B[0] - A[0]) * p.t;
      pp[i * 3 + 1] = A[1] + (B[1] - A[1]) * p.t;
      pp[i * 3 + 2] = A[2] + (B[2] - A[2]) * p.t;
    });
    data.pulseGeo.attributes.position.needsUpdate = true;
  });

  return (
    <group ref={group}>
      <lineSegments geometry={data.satLinkGeo}>
        <lineBasicMaterial color="#7c5cff" transparent opacity={0.12} depthWrite={false} />
      </lineSegments>
      <lineSegments geometry={data.linkGeo}>
        <lineBasicMaterial ref={linkMat} color="#3be1ff" transparent opacity={0.3} depthWrite={false} />
      </lineSegments>
      <lineSegments geometry={data.activeGeo} frustumCulled={false}>
        <lineBasicMaterial ref={activeLinkMat} color="#bff4ff" transparent opacity={0.9} depthWrite={false} />
      </lineSegments>
      <points geometry={data.satGeo}>
        <pointsMaterial color="#9b8cff" size={0.05} sizeAttenuation transparent opacity={0.75} depthWrite={false} />
      </points>
      <points geometry={data.pulseGeo} frustumCulled={false}>
        <pointsMaterial color="#ffffff" size={0.09} sizeAttenuation transparent blending={AdditiveBlending} depthWrite={false} />
      </points>
      {data.nodes.map((p, i) => (
        <group key={research.nodes[i].id} position={p}>
          <sprite
            ref={(el) => {
              haloRefs.current[i] = el;
            }}
            scale={0.7}
          >
            <spriteMaterial map={glow} transparent opacity={0.5} depthWrite={false} blending={AdditiveBlending} />
          </sprite>
          <mesh
            ref={(el) => {
              nodeRefs.current[i] = el;
            }}
            scale={0.09}
          >
            <sphereGeometry args={[1, 24, 24]} />
            <meshBasicMaterial color="#3be1ff" />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export default function NeuralGraphScene({ className }: { className?: string }) {
  return (
    <View className={className}>
      <PerspectiveCamera makeDefault position={[0, 0, 7.2]} fov={40} />
      <Graph />
      <Particles count={260} spread={[12, 8, 6]} color="#b9a9ff" size={1.8} opacity={0.5} seed={3} parallax={0.15} />
    </View>
  );
}
