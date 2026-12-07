import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, RoundedBox } from "@react-three/drei";
import { SVGLoader } from "three/addons/loaders/SVGLoader.js";
import * as THREE from "three";
import type { ProjectId, TechnologyEntry } from "./portfolioExperience";

interface TechnologyOrbitCanvasProps {
  technologies: TechnologyEntry[];
  selectedProjectId: ProjectId | null;
  selectedTechnologyId: string | null;
  reducedMotion: boolean;
  inView: boolean;
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  onHoverTechnology: (technologyId: string | null) => void;
  onSelectTechnology: (technologyId: string) => void;
}

function TechnologyIcon({ technology }: { technology: TechnologyEntry }) {
  const geometry = useMemo(() => {
    if (!technology.icon) return null;

    const svg = new SVGLoader().parse(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="${technology.icon.path}" fill="#ffffff"/></svg>`
    );
    const shapes = svg.paths.flatMap((path) => SVGLoader.createShapes(path));
    if (shapes.length === 0) return null;

    const iconGeometry = new THREE.ExtrudeGeometry(shapes, {
      depth: 0.55,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.16,
      bevelThickness: 0.12,
    });
    iconGeometry.computeVertexNormals();
    return iconGeometry;
  }, [technology.icon]);

  useEffect(() => () => geometry?.dispose(), [geometry]);

  if (!technology.icon || !geometry) {
    return technology.logoSrc ? (
      <Html center position={[0, 0, 0.16]} transform distanceFactor={9}>
        <img
          className="technology-orbit-vscode"
          src={technology.logoSrc}
          alt=""
          width="42"
          height="42"
          draggable="false"
        />
      </Html>
    ) : null;
  }

  return (
    <mesh
      geometry={geometry}
      position={[-0.54, -0.54, 0.1]}
      scale={0.045}
      castShadow
    >
      <meshPhysicalMaterial
        color={`#${technology.icon.hex}`}
        metalness={0.32}
        roughness={0.24}
        clearcoat={0.8}
        clearcoatRoughness={0.18}
        emissive={`#${technology.icon.hex}`}
        emissiveIntensity={0.14}
      />
    </mesh>
  );
}

function TechnologyObject({
  technology,
  index,
  selected,
  related,
  reducedMotion,
  pointer,
  onHoverTechnology,
  onSelectTechnology,
}: {
  technology: TechnologyEntry;
  index: number;
  selected: boolean;
  related: boolean;
  reducedMotion: boolean;
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  onHoverTechnology: (technologyId: string | null) => void;
  onSelectTechnology: (technologyId: string) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const column = index % 4;
  const row = Math.floor(index / 4);
  const position: [number, number, number] = [
    (column - 1.5) * 2.05,
    (1.5 - row) * 1.5,
    Math.sin(index * 1.35) * 0.18,
  ];
  const hoveredRef = useRef(false);

  useFrame((state, delta) => {
    if (reducedMotion || !groupRef.current) return;

    const time = state.clock.elapsedTime;
    const hovered = hoveredRef.current;
    const targetScale = hovered || selected ? 1.12 : 1;
    const scale = THREE.MathUtils.damp(
      groupRef.current.scale.x,
      targetScale,
      9,
      delta
    );
    groupRef.current.scale.setScalar(scale);
    groupRef.current.position.y =
      position[1] + Math.sin(time * 0.8 + index * 0.7) * 0.045;
    groupRef.current.position.z =
      position[2] + (hovered ? 0.28 : selected ? 0.12 : 0);
    groupRef.current.rotation.x = THREE.MathUtils.damp(
      groupRef.current.rotation.x,
      pointer.current.y * 0.12,
      5,
      delta
    );
    groupRef.current.rotation.y = THREE.MathUtils.damp(
      groupRef.current.rotation.y,
      pointer.current.x * 0.16 + Math.sin(time * 0.55 + index) * 0.025,
      5,
      delta
    );
  });

  const accent = technology.icon ? `#${technology.icon.hex}` : "#1f9cf0";
  const opacity = related ? 1 : 0.58;

  return (
    <group
      ref={groupRef}
      position={position}
      onPointerOver={(event) => {
        event.stopPropagation();
        hoveredRef.current = true;
        onHoverTechnology(technology.id);
      }}
      onPointerOut={(event) => {
        event.stopPropagation();
        hoveredRef.current = false;
        onHoverTechnology(null);
      }}
      onClick={(event) => {
        event.stopPropagation();
        onSelectTechnology(technology.id);
      }}
    >
      <RoundedBox args={[1.3, 1.1, 0.14]} radius={0.16} smoothness={3}>
        <meshPhysicalMaterial
          color={selected ? "#302744" : "#1c1928"}
          metalness={0.72}
          roughness={0.28}
          clearcoat={0.8}
          clearcoatRoughness={0.24}
          emissive={accent}
          emissiveIntensity={selected ? 0.2 : hoveredRef.current ? 0.1 : 0.025}
          transparent={!related}
          opacity={opacity}
        />
      </RoundedBox>
      <TechnologyIcon technology={technology} />
      <Html
        center
        position={[0, -0.69, 0.16]}
        transform
        distanceFactor={9}
        style={{ pointerEvents: "none" }}
      >
        <span
          className="technology-orbit-label"
          style={{ color: selected ? "#92ceff" : "#f3f0fb", opacity }}
        >
          {technology.name}
        </span>
      </Html>
    </group>
  );
}

function OrbitParticles() {
  const positions = useMemo(() => {
    const values = new Float32Array(84 * 3);
    for (let index = 0; index < 84; index += 1) {
      const angle = index * 2.399;
      const radius = 2.7 + ((index * 17) % 29) / 18;
      values[index * 3] = Math.cos(angle) * radius;
      values[index * 3 + 1] = Math.sin(angle) * radius * 0.58;
      values[index * 3 + 2] = ((index % 9) - 4) * 0.3 - 1.4;
    }
    return values;
  }, []);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#4aa3ff"
        size={0.018}
        transparent
        opacity={0.48}
        sizeAttenuation
      />
    </points>
  );
}

function Scene({
  technologies,
  selectedProjectId,
  selectedTechnologyId,
  reducedMotion,
  pointer,
  onHoverTechnology,
  onSelectTechnology,
}: Omit<TechnologyOrbitCanvasProps, "inView">) {
  return (
    <>
      <ambientLight intensity={0.8} />
      <directionalLight
        position={[-3, 5, 7]}
        intensity={2.2}
        color="#efe8ff"
      />
      <pointLight
        position={[2, 1, 4]}
        intensity={22}
        distance={12}
        color="#4aa3ff"
      />
      <pointLight
        position={[-4, -2, 1]}
        intensity={12}
        distance={10}
        color="#92ceff"
      />
      <mesh position={[0, 0, -1.6]} rotation={[0, 0, -0.18]}>
        <torusGeometry args={[3.85, 0.009, 8, 140]} />
        <meshBasicMaterial
          color="#8068b4"
          transparent
          opacity={0.2}
        />
      </mesh>
      <mesh position={[0, 0, -1.5]} rotation={[0, 0, 0.24]}>
        <torusGeometry args={[4.25, 0.006, 8, 140]} />
        <meshBasicMaterial
          color="#a8bc62"
          transparent
          opacity={0.16}
        />
      </mesh>
      <mesh position={[0, 0, -1.3]}>
        <icosahedronGeometry args={[0.28, 1]} />
        <meshPhysicalMaterial
          color="#4aa3ff"
          emissive="#8a6fd0"
          emissiveIntensity={0.48}
          metalness={0.72}
          roughness={0.22}
        />
      </mesh>
      <OrbitParticles />
      {technologies.map((technology, index) => {
        const related =
          selectedProjectId === null ||
          technology.projectIds.includes(selectedProjectId);
        return (
          <TechnologyObject
            key={technology.id}
            technology={technology}
            index={index}
            selected={selectedTechnologyId === technology.id}
            related={related}
            reducedMotion={reducedMotion}
            pointer={pointer}
            onHoverTechnology={onHoverTechnology}
            onSelectTechnology={onSelectTechnology}
          />
        );
      })}
    </>
  );
}

export default function TechnologyOrbitCanvas({
  technologies,
  selectedProjectId,
  selectedTechnologyId,
  reducedMotion,
  inView,
  pointer,
  onHoverTechnology,
  onSelectTechnology,
}: TechnologyOrbitCanvasProps) {
  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 1.5]}
      frameloop={inView && !reducedMotion ? "always" : "demand"}
      camera={{ position: [0, 0, 9.2], fov: 45 }}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
    >
      <Scene
        technologies={technologies}
        selectedProjectId={selectedProjectId}
        selectedTechnologyId={selectedTechnologyId}
        reducedMotion={reducedMotion}
        pointer={pointer}
        onHoverTechnology={onHoverTechnology}
        onSelectTechnology={onSelectTechnology}
      />
    </Canvas>
  );
}
