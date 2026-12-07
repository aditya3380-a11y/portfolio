import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function ChromeKnot() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (!meshRef.current) return;
    meshRef.current.rotation.x += dt * 0.35;
    meshRef.current.rotation.y += dt * 0.5;
    meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.4) * 0.08;
  });

  return (
    <mesh ref={meshRef} scale={1.15}>
      <icosahedronGeometry args={[1, 1]} />
      <meshStandardMaterial
        color="#b7f36a"
        metalness={0.92}
        roughness={0.14}
        wireframe
      />
    </mesh>
  );
}

interface AboutOrbCanvasProps {
  enabled: boolean;
  maxDpr: number;
}

export function AboutOrbCanvas({ enabled, maxDpr }: AboutOrbCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(Boolean(entry?.isIntersecting)),
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative flex h-64 w-64 items-center justify-center sm:h-72 sm:w-72"
    >
      <div
        className="pointer-events-none absolute inset-4 rounded-full border border-[#b7f36a]/20"
      />
      {enabled ? (
        <Canvas
          dpr={[1, maxDpr]}
          frameloop={inView ? "always" : "demand"}
          camera={{ position: [0, 0, 3.4], fov: 38 }}
          gl={{ alpha: true, antialias: true }}
          onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
        >
          <ambientLight intensity={0.6} />
          <directionalLight position={[2, 3, 4]} intensity={1.8} color="#ffffff" />
          <pointLight position={[-2, -1, 2]} intensity={3} color="#b7f36a" />
          <ChromeKnot />
        </Canvas>
      ) : (
        <div className="animate-css-float relative h-40 w-40 rounded-full border-4 border-[#ff8a3d] bg-[#f4f4ed] shadow-[8px_8px_0_#b7f36a]" />
      )}
    </div>
  );
}
