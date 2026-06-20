"use client";

import { Canvas, useFrame, useThree, type ThreeElements } from "@react-three/fiber";
import { Line, Html, RoundedBox } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { useMemo, useRef, Suspense } from "react";
import * as THREE from "three";
import { useReducedMotion } from "motion/react";
import { capabilities } from "@/lib/content";

const ACCENTS = ["#5b8cff", "#a585ff", "#4fe3e6", "#5b8cff", "#a585ff", "#4fe3e6"];

function createCircuitTexture() {
  const s = 512;
  const c = document.createElement("canvas");
  c.width = c.height = s;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#0a1020";
  ctx.fillRect(0, 0, s, s);
  // grid traces
  ctx.strokeStyle = "rgba(79,227,230,0.55)";
  ctx.lineWidth = 2;
  const step = s / 8;
  for (let i = 1; i < 8; i++) {
    ctx.beginPath();
    ctx.moveTo(i * step, 0);
    ctx.lineTo(i * step, s);
    ctx.moveTo(0, i * step);
    ctx.lineTo(s, i * step);
    ctx.stroke();
  }
  // some brighter random traces + pads
  ctx.strokeStyle = "rgba(91,140,255,0.9)";
  ctx.lineWidth = 4;
  for (let i = 0; i < 14; i++) {
    const x = (1 + Math.floor((i * 53) % 6)) * step;
    const y = (1 + Math.floor((i * 31) % 6)) * step;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + step * (i % 3), y);
    ctx.lineTo(x + step * (i % 3), y + step);
    ctx.stroke();
    ctx.fillStyle = "rgba(165,133,255,0.9)";
    ctx.fillRect(x - 5, y - 5, 10, 10);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.anisotropy = 4;
  return tex;
}

function Chip(props: ThreeElements["group"]) {
  const circuit = useMemo(() => createCircuitTexture(), []);

  // pins along each edge
  const pins = useMemo(() => {
    const out: { pos: [number, number, number]; rot: number }[] = [];
    const n = 7;
    const half = 1.38;
    for (let i = 0; i < n; i++) {
      const t = (i / (n - 1) - 0.5) * 2 * 1.15;
      out.push({ pos: [t, half, 0], rot: 0 });
      out.push({ pos: [t, -half, 0], rot: 0 });
      out.push({ pos: [half, t, 0], rot: Math.PI / 2 });
      out.push({ pos: [-half, t, 0], rot: Math.PI / 2 });
    }
    return out;
  }, []);

  return (
    <group rotation={[0, -0.42, 0]} {...props}>
      {/* chip body */}
      <RoundedBox args={[2.6, 2.6, 0.24]} radius={0.07} smoothness={4}>
        <meshStandardMaterial color="#0c1322" metalness={0.7} roughness={0.35} />
      </RoundedBox>
      {/* circuit die on top */}
      <mesh position={[0, 0, 0.131]}>
        <planeGeometry args={[2.25, 2.25]} />
        <meshStandardMaterial
          map={circuit}
          emissiveMap={circuit}
          emissive={"#9fd8ff"}
          emissiveIntensity={1.4}
          color="#0a1020"
          roughness={0.6}
          metalness={0.2}
        />
      </mesh>
      {/* glowing core */}
      <mesh position={[0, 0, 0.18]}>
        <boxGeometry args={[0.74, 0.74, 0.07]} />
        <meshStandardMaterial
          color="#0b1430"
          emissive={"#5b8cff"}
          emissiveIntensity={2.6}
          toneMapped={false}
        />
      </mesh>
      {/* pins */}
      {pins.map((p, i) => (
        <mesh key={i} position={p.pos} rotation={[0, 0, p.rot]}>
          <boxGeometry args={[0.14, 0.07, 0.18]} />
          <meshStandardMaterial
            color="#1a2640"
            emissive={"#4fe3e6"}
            emissiveIntensity={0.7}
            metalness={0.8}
            roughness={0.3}
          />
        </mesh>
      ))}
      {/* AI label on the core */}
      <Html position={[0, 0, 0.24]} center pointerEvents="none">
        <div className="font-display text-sm font-bold tracking-widest text-white select-none">
          AI
        </div>
      </Html>
    </group>
  );
}

function Signals() {
  const reduce = useReducedMotion();
  const pulseRefs = useRef<(THREE.Mesh | null)[]>([]);

  const nodes = useMemo(() => {
    const R = 3.05;
    return capabilities.map((label, i) => {
      const a = -Math.PI / 2 + (i / capabilities.length) * Math.PI * 2;
      const end = new THREE.Vector3(Math.cos(a) * R, Math.sin(a) * R, 0);
      const start = new THREE.Vector3(Math.cos(a) * 1.25, Math.sin(a) * 1.25, 0.2);
      const mid = start.clone().add(end).multiplyScalar(0.5);
      mid.z += 0.9; // bow toward camera
      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      return { label, color: ACCENTS[i % ACCENTS.length], curve, end, points: curve.getPoints(40) };
    });
  }, []);

  useFrame((state) => {
    if (reduce) return;
    const t = state.clock.elapsedTime;
    nodes.forEach((n, i) => {
      const m = pulseRefs.current[i];
      if (!m) return;
      const p = n.curve.getPointAt(((t * 0.22 + i * 0.16) % 1));
      m.position.copy(p);
    });
  });

  return (
    <group>
      {nodes.map((n, i) => (
        <group key={n.label}>
          <Line
            points={n.points.map((p) => [p.x, p.y, p.z] as [number, number, number])}
            color={n.color}
            lineWidth={1.8}
            transparent
            opacity={0.75}
          />
          {/* traveling pulse */}
          <mesh ref={(el) => { pulseRefs.current[i] = el; }} position={[n.end.x, n.end.y, n.end.z]}>
            <sphereGeometry args={[0.075, 16, 16]} />
            <meshStandardMaterial color={n.color} emissive={n.color} emissiveIntensity={3} toneMapped={false} />
          </mesh>
          {/* node + label */}
          <mesh position={[n.end.x, n.end.y, n.end.z]}>
            <sphereGeometry args={[0.05, 16, 16]} />
            <meshStandardMaterial color={n.color} emissive={n.color} emissiveIntensity={2} toneMapped={false} />
          </mesh>
          <Html position={[n.end.x, n.end.y, n.end.z]} center pointerEvents="none">
            <div className="-translate-y-7 rounded-md border border-line-2 bg-panel/70 px-2.5 py-1 font-mono text-[11px] whitespace-nowrap text-paper backdrop-blur-sm select-none">
              {n.label}
            </div>
          </Html>
        </group>
      ))}
    </group>
  );
}

function Rig() {
  const ref = useRef<THREE.Group>(null);
  const target = useRef({ x: 0, y: 0 });
  const { size } = useThree();

  useFrame(() => {
    const isMobile = size.width < 768;
    target.current.x = (pointer.x - 0.5) * 0.3;
    target.current.y = (pointer.y - 0.5) * 0.3;
    if (ref.current) {
      // centered + smaller on mobile, shifted right + full size on desktop
      const baseX = isMobile ? 0 : 2.3;
      const baseScale = isMobile ? 0.78 : 1;
      ref.current.position.x += (baseX - ref.current.position.x) * 0.1;
      const s = ref.current.scale.x + (baseScale - ref.current.scale.x) * 0.1;
      ref.current.scale.setScalar(s);
      ref.current.rotation.x += (-0.5 + target.current.y - ref.current.rotation.x) * 0.05;
      ref.current.rotation.z += (0.12 + target.current.x - ref.current.rotation.z) * 0.05;
    }
  });

  return (
    <group ref={ref} position={[2.3, 0, 0]} rotation={[-0.5, 0, 0.12]}>
      <Chip />
      <Signals />
    </group>
  );
}

// module-level pointer tracker (window-global so canvas can stay pointer-events:none)
const pointer = { x: 0.5, y: 0.5 };
if (typeof window !== "undefined") {
  window.addEventListener("mousemove", (e) => {
    pointer.x = e.clientX / window.innerWidth;
    pointer.y = 1 - e.clientY / window.innerHeight;
  });
}

export default function ChipScene() {
  return (
    <Canvas
      camera={{ position: [0, 0.1, 11.4], fov: 40 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true }}
      onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
      style={{ pointerEvents: "none", background: "transparent" }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 4, 5]} intensity={1.2} />
      <pointLight position={[-3, -2, 3]} intensity={20} color="#5b8cff" />
      <Suspense fallback={null}>
        <Rig />
      </Suspense>
      <EffectComposer>
        <Bloom mipmapBlur intensity={0.9} luminanceThreshold={0.24} luminanceSmoothing={0.3} />
      </EffectComposer>
    </Canvas>
  );
}
