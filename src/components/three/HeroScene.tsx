"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, PerspectiveCamera, View } from "@react-three/drei";
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
  DoubleSide,
  EdgesGeometry,
  IcosahedronGeometry,
  ShaderMaterial,
  SRGBColorSpace,
  type Group,
  type Mesh,
  type SpriteMaterial,
} from "three";
import { coreFragment, coreVertex, makeGlowTexture } from "./shaders";
import { Particles } from "./Particles";
import { pointer } from "@/lib/pointer";
import { onIntroDone } from "@/lib/intro";
import { heroStore } from "@/lib/sceneStore";
import { clamp, damp, easeOutExpo, mulberry32 } from "@/lib/random";
import { useIsMobile, useReducedMotionPref } from "@/hooks/useMediaQuery";

/** Build the lattice graph: unique vertices + edges + adjacency, for travelling light pulses. */
function buildLattice(radius: number, detail: number) {
  const edges = new EdgesGeometry(new IcosahedronGeometry(radius, detail));
  const arr = edges.attributes.position.array as Float32Array;
  const verts: number[][] = [];
  const index = new Map<string, number>();
  const key = (x: number, y: number, z: number) => `${x.toFixed(3)},${y.toFixed(3)},${z.toFixed(3)}`;
  const vid = (x: number, y: number, z: number) => {
    const k = key(x, y, z);
    let i = index.get(k);
    if (i === undefined) {
      i = verts.length;
      verts.push([x, y, z]);
      index.set(k, i);
    }
    return i;
  };
  const pairs: [number, number][] = [];
  for (let i = 0; i < arr.length; i += 6) {
    pairs.push([vid(arr[i], arr[i + 1], arr[i + 2]), vid(arr[i + 3], arr[i + 4], arr[i + 5])]);
  }
  const adj: number[][] = verts.map(() => []);
  pairs.forEach(([a, b]) => {
    adj[a].push(b);
    adj[b].push(a);
  });
  const nodes = new BufferGeometry();
  nodes.setAttribute("position", new BufferAttribute(new Float32Array(verts.flat()), 3));
  return { edges, verts, adj, nodes };
}

const PULSES = 26;

function Core({ mobile, reduced }: { mobile: boolean; reduced: boolean }) {
  const root = useRef<Group>(null);
  const spin = useRef<Group>(null);
  const lattice = useRef<Group>(null);
  const shell = useRef<Mesh>(null);
  const rings = useRef<Group>(null);
  const halo = useRef<SpriteMaterial>(null);
  const { viewport, size } = useThree();

  const coreMat = useMemo(
    () =>
      new ShaderMaterial({
        vertexShader: coreVertex,
        fragmentShader: coreFragment,
        uniforms: {
          uTime: { value: 0 },
          uIntensity: { value: 1.15 },
          uA: { value: new Color("#3be1ff") },
          uB: { value: new Color("#2f6bff") },
          uC: { value: new Color("#7c5cff") },
        },
      }),
    [],
  );

  const glow = useMemo(() => {
    const t = new CanvasTexture(makeGlowTexture("rgba(120,220,255,0.55)", "rgba(80,90,255,0.12)"));
    t.colorSpace = SRGBColorSpace;
    return t;
  }, []);

  const graph = useMemo(() => buildLattice(1.62, 1), []);
  const shellEdges = useMemo(() => new EdgesGeometry(new IcosahedronGeometry(1.08, 0)), []);

  // Light pulses travelling along lattice edges.
  const pulse = useMemo(() => {
    const rand = mulberry32(42);
    const from = new Int32Array(PULSES);
    const to = new Int32Array(PULSES);
    const t = new Float32Array(PULSES);
    const speed = new Float32Array(PULSES);
    for (let i = 0; i < PULSES; i++) {
      from[i] = Math.floor(rand() * graph.verts.length);
      const n = graph.adj[from[i]];
      to[i] = n[Math.floor(rand() * n.length)];
      t[i] = rand();
      speed[i] = 0.35 + rand() * 0.6;
    }
    const geo = new BufferGeometry();
    geo.setAttribute("position", new BufferAttribute(new Float32Array(PULSES * 3), 3));
    return { from, to, t, speed, geo, rand };
  }, [graph]);

  useEffect(
    () =>
      onIntroDone(() => {
        if (heroStore.assembledAt < 0) heroStore.assembledAt = performance.now();
      }),
    [],
  );

  const placed = useRef(false);

  useFrame((state, delta) => {
    const dt = reduced ? 0 : Math.min(delta, 0.05);
    const time = state.clock.elapsedTime;
    coreMat.uniforms.uTime.value = reduced ? 1.5 : time;

    // Assemble-in after intro.
    const start = heroStore.assembledAt;
    const a = reduced ? 1 : start < 0 ? 0 : easeOutExpo(clamp((performance.now() - start) / 1800));

    // Scroll: drift back & dim as the hero leaves.
    const scroll = clamp(window.scrollY / Math.max(window.innerHeight, 1), 0, 1.4);

    const g = root.current;
    if (g) {
      const desktop = size.width >= 1024;
      const baseX = desktop ? viewport.width * 0.2 : 0;
      const baseY = desktop ? 0 : viewport.height * (mobile ? 0.25 : 0.19);
      const s = (desktop ? 1 : mobile ? 0.52 : 0.8) * (0.55 + 0.45 * a) * (1 - scroll * 0.25);
      g.scale.setScalar(Math.max(s, 0.001));
      // First frame: start at the resting position instead of easing in from the origin.
      if (!placed.current) {
        g.position.set(baseX, baseY + scroll * 1.1, 0);
        placed.current = true;
      }
      g.position.x = damp(g.position.x, baseX + pointer.x * 0.18, 3, dt || 1);
      g.position.y = damp(g.position.y, baseY + pointer.y * 0.12 + scroll * 1.1, 3, dt || 1);
      g.rotation.x = damp(g.rotation.x, -pointer.y * 0.35 + scroll * 0.6, 2.5, dt || 1);
      g.rotation.y = damp(g.rotation.y, pointer.x * 0.5, 2.5, dt || 1);
    }

    if (spin.current) spin.current.rotation.y += dt * 0.12;
    if (shell.current) {
      shell.current.rotation.y -= dt * 0.18;
      shell.current.rotation.z += dt * 0.07;
    }
    if (lattice.current) {
      lattice.current.rotation.y -= dt * 0.06;
      lattice.current.rotation.x += dt * 0.025;
      lattice.current.scale.setScalar(0.7 + 0.3 * a);
    }
    if (rings.current) {
      rings.current.children[0].rotation.z += dt * 0.15;
      rings.current.children[1].rotation.z -= dt * 0.1;
    }
    if (halo.current) halo.current.opacity = (0.75 + Math.sin(time * 1.3) * 0.08) * a * (1 - scroll * 0.5);

    // Advance pulses.
    const pos = pulse.geo.attributes.position.array as Float32Array;
    for (let i = 0; i < PULSES; i++) {
      pulse.t[i] += dt * pulse.speed[i];
      if (pulse.t[i] >= 1) {
        pulse.t[i] = 0;
        pulse.from[i] = pulse.to[i];
        const n = graph.adj[pulse.from[i]];
        pulse.to[i] = n[Math.floor(pulse.rand() * n.length)];
      }
      const A = graph.verts[pulse.from[i]];
      const B = graph.verts[pulse.to[i]];
      const k = pulse.t[i];
      pos[i * 3] = A[0] + (B[0] - A[0]) * k;
      pos[i * 3 + 1] = A[1] + (B[1] - A[1]) * k;
      pos[i * 3 + 2] = A[2] + (B[2] - A[2]) * k;
    }
    pulse.geo.attributes.position.needsUpdate = true;
  });

  return (
    <group ref={root}>
      <sprite scale={5.2}>
        <spriteMaterial ref={halo} map={glow} transparent depthWrite={false} blending={AdditiveBlending} opacity={0} />
      </sprite>

      <group ref={spin}>
        {/* Inner energy core */}
        <mesh material={coreMat}>
          <icosahedronGeometry args={[0.62, mobile ? 24 : 48]} />
        </mesh>

        {/* Faceted iridescent glass shell */}
        <mesh ref={shell}>
          <icosahedronGeometry args={[1.08, 0]} />
          <meshPhysicalMaterial
            color="#a8dcff"
            transparent
            opacity={0.2}
            roughness={0.06}
            metalness={0.25}
            clearcoat={1}
            clearcoatRoughness={0.05}
            iridescence={1}
            iridescenceIOR={1.7}
            envMapIntensity={2.4}
            flatShading
            side={DoubleSide}
            depthWrite={false}
          />
          <lineSegments geometry={shellEdges}>
            <lineBasicMaterial color="#cfefff" transparent opacity={0.4} />
          </lineSegments>
        </mesh>
      </group>

      {/* Geodesic lattice with nodes and travelling pulses */}
      <group ref={lattice}>
        <lineSegments geometry={graph.edges}>
          <lineBasicMaterial color="#3be1ff" transparent opacity={0.16} depthWrite={false} />
        </lineSegments>
        <points geometry={graph.nodes}>
          <pointsMaterial color="#9feaff" size={0.045} sizeAttenuation transparent opacity={0.8} depthWrite={false} />
        </points>
        <points geometry={pulse.geo} frustumCulled={false}>
          <pointsMaterial color="#ffffff" size={0.085} sizeAttenuation transparent opacity={0.95} blending={AdditiveBlending} depthWrite={false} />
        </points>
      </group>

      {/* Instrument rings */}
      <group ref={rings} rotation={[1.15, 0.2, 0]}>
        <mesh>
          <torusGeometry args={[2.15, 0.004, 8, 160]} />
          <meshBasicMaterial color="#3be1ff" transparent opacity={0.35} />
        </mesh>
        <mesh rotation={[0.5, 0.35, 0]}>
          <torusGeometry args={[2.45, 0.003, 8, 160, Math.PI * 1.4]} />
          <meshBasicMaterial color="#7c5cff" transparent opacity={0.45} />
        </mesh>
      </group>
    </group>
  );
}

function HeroContent() {
  const mobile = useIsMobile();
  const reduced = useReducedMotionPref();
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 7]} fov={38} />
      <ambientLight intensity={0.3} />
      <directionalLight position={[3, 4, 5]} intensity={1.4} color="#bfe9ff" />
      <pointLight position={[-4, -2, 2]} intensity={12} color="#7c5cff" />
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={5} color="#3be1ff" position={[4, 2, 3]} scale={[5, 1.2, 1]} />
        <Lightformer form="rect" intensity={3} color="#7c5cff" position={[-4, -1, 2]} scale={[4, 3, 1]} />
        <Lightformer form="ring" intensity={2.5} color="#ffffff" position={[0, 4, -3]} scale={2.5} />
        <Lightformer form="rect" intensity={1} color="#2f6bff" position={[0, -4, 0]} rotation-x={Math.PI / 2} scale={[8, 8, 1]} />
      </Environment>
      <Core mobile={mobile} reduced={reduced} />
      <Particles count={mobile ? 420 : 1400} spread={mobile ? [9, 14, 8] : [20, 11, 9]} size={mobile ? 2.6 : 2.2} />
    </>
  );
}

export default function HeroScene({ className }: { className?: string }) {
  return (
    <View className={className}>
      <HeroContent />
    </View>
  );
}
