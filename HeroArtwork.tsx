import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";

function OrbitingSculpture({ reducedMotion }: { reducedMotion: boolean }) {
  const sculptureRef = useRef<THREE.Group>(null);
  const limeRingRef = useRef<THREE.Mesh>(null);
  const orangeRingRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }, delta) => {
    if (reducedMotion) return;
    const time = clock.getElapsedTime();
    if (sculptureRef.current) {
      sculptureRef.current.rotation.y += delta * 0.13;
      sculptureRef.current.rotation.x = Math.sin(time * 0.35) * 0.08;
      sculptureRef.current.position.y = Math.sin(time * 0.7) * 0.08;
    }
    if (limeRingRef.current) limeRingRef.current.rotation.z -= delta * 0.18;
    if (orangeRingRef.current) orangeRingRef.current.rotation.x += delta * 0.12;
  });

  return (
    <>
      <ambientLight intensity={0.8} />
      <directionalLight position={[3, 4, 5]} intensity={2.1} color="#f6f6ed" />
      <pointLight position={[-2.2, 1.4, 1.8]} intensity={9} distance={8} color="#b7f36a" />
      <pointLight position={[2, -1.5, 1.4]} intensity={7} distance={7} color="#ff8a3d" />
      <group ref={sculptureRef}>
        <mesh>
          <icosahedronGeometry args={[0.78, 2]} />
          <meshPhysicalMaterial
            color="#d9f9b5"
            emissive="#9bd84f"
            emissiveIntensity={0.18}
            metalness={0.52}
            roughness={0.2}
            clearcoat={0.8}
          />
        </mesh>
        <mesh scale={1.12}>
          <icosahedronGeometry args={[0.78, 1]} />
          <meshBasicMaterial
            color="#f4f4ed"
            wireframe
            transparent
            opacity={0.34}
          />
        </mesh>
        <mesh ref={orangeRingRef} rotation={[0.86, 0.18, 0.3]}>
          <torusGeometry args={[1.34, 0.018, 12, 144]} />
          <meshStandardMaterial
            color="#ff8a3d"
            emissive="#ff6b20"
            emissiveIntensity={0.25}
            metalness={0.76}
            roughness={0.28}
          />
        </mesh>
        <mesh ref={limeRingRef} rotation={[0.18, 0.92, -0.5]}>
          <torusGeometry args={[1.72, 0.012, 10, 160]} />
          <meshStandardMaterial
            color="#b7f36a"
            emissive="#8fd63d"
            emissiveIntensity={0.22}
            metalness={0.65}
            roughness={0.3}
          />
        </mesh>
        <mesh position={[1.18, 0.7, 0.2]} scale={0.12}>
          <sphereGeometry args={[1, 24, 24]} />
          <meshStandardMaterial color="#f7f7f0" emissive="#b7f36a" emissiveIntensity={0.3} />
        </mesh>
        <mesh position={[-1.42, -0.2, 0.3]} scale={0.09}>
          <sphereGeometry args={[1, 24, 24]} />
          <meshStandardMaterial color="#ff8a3d" emissive="#ff8a3d" emissiveIntensity={0.3} />
        </mesh>
      </group>
      <Sparkles
        count={reducedMotion ? 0 : 72}
        scale={4.8}
        size={2.2}
        speed={0.28}
        opacity={0.58}
        color="#f4f4ed"
      />
    </>
  );
}

export function HeroArtwork({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.35]}
      frameloop={reducedMotion ? "demand" : "always"}
      camera={{ position: [0, 0, 5.2], fov: 36 }}
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      }}
      onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
      fallback={<div className="hero-artwork-fallback" />}
    >
      <OrbitingSculpture reducedMotion={reducedMotion} />
    </Canvas>
  );
}
