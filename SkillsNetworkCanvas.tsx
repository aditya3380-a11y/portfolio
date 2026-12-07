import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, Line, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

export interface SkillsNetworkNode {
  key: string;
  name: string;
  category: string;
  color: string;
}

export interface SkillsNetworkEdge {
  from: string;
  to: string;
}

interface SkillsNetworkCanvasProps {
  nodes: SkillsNetworkNode[];
  edges: SkillsNetworkEdge[];
  selectedCategory: string | null;
  activeNodeKey: string | null;
  relatedNodeKeys: Set<string>;
  reducedMotion: boolean;
  inView: boolean;
  onHoverNode: (nodeKey: string | null) => void;
  onSelectNode: (nodeKey: string) => void;
}

type PositionedNode = SkillsNetworkNode & {
  position: [number, number, number];
  categoryPosition: [number, number, number];
};

function NetworkScene({
  nodes,
  edges,
  selectedCategory,
  activeNodeKey,
  relatedNodeKeys,
  reducedMotion,
  inView,
  onHoverNode,
  onSelectNode,
}: SkillsNetworkCanvasProps) {
  const graphRef = useRef<THREE.Group>(null);

  const positionedNodes = useMemo(() => {
    const categories = [...new Set(nodes.map((node) => node.category))];
    const groupCounts = new Map(
      categories.map((category) => [
        category,
        nodes.filter((node) => node.category === category).length,
      ])
    );
    const groupIndexes = new Map<string, number>();
    const nodesByKey = new Map<string, PositionedNode>();

    nodes.forEach((node) => {
      const categoryIndex = categories.indexOf(node.category);
      const categoryCount = categories.length;
      const angle = (categoryIndex / Math.max(categoryCount, 1)) * Math.PI * 2;
      const groupIndex = groupIndexes.get(node.category) ?? 0;
      groupIndexes.set(node.category, groupIndex + 1);
      const groupCount = groupCounts.get(node.category) ?? 1;
      const lane = groupIndex - (groupCount - 1) / 2;
      const center: [number, number, number] = [
        Math.cos(angle) * 4.35,
        Math.sin(angle) * 2.25,
        Math.sin(angle * 2) * 0.38,
      ];
      const tangent: [number, number, number] = [
        -Math.sin(angle),
        Math.cos(angle),
        0,
      ];
      const position: [number, number, number] = [
        center[0] + tangent[0] * lane * 0.62,
        center[1] + tangent[1] * lane * 0.62,
        center[2] + tangent[2] * lane * 0.62,
      ];

      nodesByKey.set(node.key, {
        ...node,
        position,
        categoryPosition: center,
      });
    });

    return [...nodesByKey.values()];
  }, [nodes]);

  const positionedByKey = useMemo(
    () => new Map(positionedNodes.map((node) => [node.key, node])),
    [positionedNodes]
  );

  useFrame((state, delta) => {
    if (reducedMotion || !inView || !graphRef.current) return;
    const time = state.clock.elapsedTime;
    graphRef.current.rotation.y = THREE.MathUtils.damp(
      graphRef.current.rotation.y,
      Math.sin(time * 0.15) * 0.12,
      1.4,
      delta
    );
  });

  return (
    <>
      <color attach="background" args={["#12151a"]} />
      <ambientLight intensity={1.05} />
      <directionalLight position={[-3, 5, 6]} intensity={1.65} color="#dcecff" />
      <pointLight position={[0, 1, 4]} intensity={18} distance={13} color="#4aa3ff" />
      <pointLight position={[-4, -2, -1]} intensity={9} distance={11} color="#3187e0" />

      <group ref={graphRef}>
        {edges.map((edge) => {
          const from = positionedByKey.get(edge.from);
          const to = positionedByKey.get(edge.to);
          if (!from || !to) return null;

          const related =
            relatedNodeKeys.has(from.key) || relatedNodeKeys.has(to.key);
          const filtered =
            selectedCategory !== null &&
            from.category !== selectedCategory &&
            to.category !== selectedCategory;

          return (
            <Line
              key={`${edge.from}-${edge.to}`}
              points={[from.position, to.position]}
              color={related ? "#4a96df" : "#64717f"}
              transparent
              opacity={
                filtered
                  ? 0.015
                  : activeNodeKey === null
                    ? 0.2
                    : related
                      ? 0.62
                      : 0.06
              }
              lineWidth={related ? 1.15 : 0.7}
            />
          );
        })}

        {positionedNodes.map((node) => {
          const active = activeNodeKey === node.key;
          const categoryDimmed =
            selectedCategory !== null && node.category !== selectedCategory;
          const related =
            activeNodeKey === null || relatedNodeKeys.has(node.key);
          const opacity = categoryDimmed ? 0.14 : related ? 1 : 0.32;

          return (
            <group
              key={node.key}
              position={node.position}
              onPointerOver={(event) => {
                event.stopPropagation();
                onHoverNode(node.key);
              }}
              onPointerOut={(event) => {
                event.stopPropagation();
                onHoverNode(null);
              }}
              onClick={(event) => {
                event.stopPropagation();
                onSelectNode(node.key);
              }}
            >
              <mesh scale={active ? 1.65 : 1}>
                <sphereGeometry args={[0.075, 18, 18]} />
                <meshStandardMaterial
                  color={node.color}
                  emissive={node.color}
                  emissiveIntensity={active ? 1.2 : 0.42}
                  transparent
                  opacity={opacity}
                />
              </mesh>
              <Html
                center
                position={[0.2, 0.1, 0]}
                transform
                distanceFactor={8}
                sprite
                style={{ pointerEvents: "none" }}
              >
                <span
                  className="skills-3d-label"
                  style={{ color: active ? "#ffffff" : "#b9c3cf", opacity }}
                >
                  {node.name}
                </span>
              </Html>
            </group>
          );
        })}

        {[...new Set(positionedNodes.map((node) => node.category))].map(
          (category) => {
            const node = positionedNodes.find(
              (item) => item.category === category
            );
            if (!node) return null;
            const dimmed =
              selectedCategory !== null && selectedCategory !== category;

            return (
              <Html
                key={category}
                center
                position={[
                  node.categoryPosition[0],
                  node.categoryPosition[1] + 0.58,
                  node.categoryPosition[2],
                ]}
                transform
                distanceFactor={7}
                sprite
                style={{ pointerEvents: "none" }}
              >
                <span
                  className="skills-3d-category"
                  style={{ color: node.color, opacity: dimmed ? 0.18 : 0.9 }}
                >
                  {category}
                </span>
              </Html>
            );
          }
        )}
      </group>

      <OrbitControls
        makeDefault
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        rotateSpeed={0.48}
        autoRotate={!reducedMotion && inView}
        autoRotateSpeed={0.18}
        minPolarAngle={Math.PI / 2 - 0.58}
        maxPolarAngle={Math.PI / 2 + 0.58}
      />
    </>
  );
}

export default function SkillsNetworkCanvas(props: SkillsNetworkCanvasProps) {
  return (
    <Canvas
      aria-label="Interactive three-dimensional skills network"
      dpr={[1, 1.3]}
    camera={{ position: [0, 0, 10.8], fov: 40 }}
      frameloop={props.inView && !props.reducedMotion ? "always" : "demand"}
      gl={{ alpha: false, antialias: true, powerPreference: "low-power" }}
      onCreated={({ gl }) => gl.setClearColor("#12151a", 1)}
    >
      <NetworkScene {...props} />
    </Canvas>
  );
}
