"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF, Center, Environment, Lightformer } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { useMemo, useRef, Suspense } from "react";
import * as THREE from "three";
import { useReducedMotion } from "motion/react";

const MODEL = "/models/chip.glb";
useGLTF.preload(MODEL);

// window-global pointer so the canvas can stay pointer-events:none
const pointer = { x: 0.5, y: 0.5 };
if (typeof window !== "undefined") {
  window.addEventListener("mousemove", (e) => {
    pointer.x = e.clientX / window.innerWidth;
    pointer.y = 1 - e.clientY / window.innerHeight;
  });
}

function radialGlow() {
  const s = 256;
  const c = document.createElement("canvas");
  c.width = c.height = s;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.25, "rgba(120,170,255,0.8)");
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, s, s);
  return new THREE.CanvasTexture(c);
}

function Chip() {
  const { scene } = useGLTF(MODEL);
  const glow = useMemo(() => radialGlow(), []);

  const model = useMemo(() => {
    const root = scene.clone(true);
    root.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) {
        m.material = new THREE.MeshStandardMaterial({
          color: new THREE.Color("#18223c"),
          metalness: 0.95,
          roughness: 0.26,
          envMapIntensity: 1.9,
        });
      }
    });
    // normalize to unit size so scaling is predictable
    const box = new THREE.Box3().setFromObject(root);
    const size = new THREE.Vector3();
    box.getSize(size);
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    root.scale.setScalar(1 / maxDim);
    return root;
  }, [scene]);

  return (
    <group>
      {/* soft additive glow behind the chip → "lit from within" */}
      <sprite position={[0, 0, -0.4]} scale={[2.6, 2.6, 1]}>
        <spriteMaterial
          map={glow}
          color="#3b78ff"
          transparent
          opacity={0.85}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </sprite>
      <Center>
        <primitive object={model} />
      </Center>
      {/* small glowing core (blue, not blown-out white) */}
      <mesh position={[0, 0, 0.06]}>
        <boxGeometry args={[0.2, 0.2, 0.04]} />
        <meshStandardMaterial color="#0b1430" emissive="#4f8bff" emissiveIntensity={1.7} toneMapped={false} />
      </mesh>
    </group>
  );
}

function Rig() {
  const ref = useRef<THREE.Group>(null);
  const { size } = useThree();
  const reduce = useReducedMotion();

  useFrame((state) => {
    if (!ref.current) return;
    const isMobile = size.width < 768;
    const baseScale = isMobile ? 1.7 : 2.4;
    const baseX = isMobile ? 0 : 1.7;
    const px = reduce ? 0 : (pointer.x - 0.5) * 0.3;
    const py = reduce ? 0 : (pointer.y - 0.5) * 0.3;
    ref.current.position.x += (baseX - ref.current.position.x) * 0.08;
    const s = ref.current.scale.x + (baseScale - ref.current.scale.x) * 0.1;
    ref.current.scale.setScalar(s);
    const idle = reduce ? 0 : Math.sin(state.clock.elapsedTime * 0.4) * 0.05;
    ref.current.rotation.x += (-0.45 + py - ref.current.rotation.x) * 0.05;
    ref.current.rotation.y += (-0.5 + idle + px - ref.current.rotation.y) * 0.05;
  });

  return (
    <group ref={ref} position={[1.7, 0, 0]} rotation={[-0.45, -0.5, 0]} scale={2.4}>
      <Chip />
    </group>
  );
}

export default function ChipScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 9], fov: 40 }}
      dpr={[1, 1.6]}
      gl={{
        antialias: true,
        alpha: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.15,
      }}
      onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
      style={{ pointerEvents: "none", background: "transparent" }}
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 5, 5]} intensity={2.2} color="#cfe0ff" />
      <pointLight position={[-4, -2, 3]} intensity={40} color="#3b6dff" />
      <pointLight position={[3, -3, -2]} intensity={25} color="#7c5bff" />

      <Suspense fallback={null}>
        <Rig />
        <Environment resolution={256}>
          <color attach="background" args={["#05070e"]} />
          <Lightformer intensity={3} position={[5, 5, 4]} scale={10} color="#bcd4ff" />
          <Lightformer intensity={2} position={[-6, 1, 4]} scale={8} color="#3b6dff" />
          <Lightformer intensity={1.5} position={[0, -4, 3]} scale={7} color="#7c5bff" />
        </Environment>
      </Suspense>

      <EffectComposer>
        <Bloom mipmapBlur intensity={1.1} luminanceThreshold={0.3} luminanceSmoothing={0.3} />
      </EffectComposer>
    </Canvas>
  );
}
