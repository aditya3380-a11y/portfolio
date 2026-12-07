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
  labelOffset: [number, number, number];
};

interface SignalPath {
  from: PositionedNode;
  to: PositionedNode;
  phase: number;
  color: THREE.Color;
}

function SignalFlow({
  edges,
  positionedByKey,
  selectedCategory,
  activeNodeKey,
  relatedNodeKeys,
  reducedMotion,
  inView,
}: {
  edges: SkillsNetworkEdge[];
  positionedByKey: Map<string, PositionedNode>;
  selectedCategory: string | null;
  activeNodeKey: string | null;
  relatedNodeKeys: Set<string>;
  reducedMotion: boolean;
  inView: boolean;
}) {
  const pointsRef = useRef<THREE.Points>(null);
  const paths = useMemo(() => {
    const signals: SignalPath[] = [];

    edges.forEach((edge, index) => {
      const from = positionedByKey.get(edge.from);
      const to = positionedByKey.get(edge.to);
      if (!from || !to) return;

      const filtered =
        selectedCategory !== null &&
        from.category !== selectedCategory &&
        to.category !== selectedCategory;
      const related =
        activeNodeKey === null ||
        relatedNodeKeys.has(from.key) ||
        relatedNodeKeys.has(to.key);
      const intensity = filtered
        ? 0.035
        : activeNodeKey === null
          ? 1.15
          : related
            ? 1.6
            : 0.2;

      for (let pulse = 0; pulse < 3; pulse += 1) {
        signals.push({
          from,
          to,
          phase:
            ((index / Math.max(edges.length, 1)) + pulse / 3) % 1,
          color: new THREE.Color(from.color).multiplyScalar(intensity),
        });
      }
    });

    return signals;
  }, [
    activeNodeKey,
    edges,
    positionedByKey,
    relatedNodeKeys,
    selectedCategory,
  ]);
  const positions = useMemo(
    () => new Float32Array(paths.length * 3),
    [paths.length]
  );
  const colors = useMemo(() => {
    const values = new Float32Array(paths.length * 3);
    paths.forEach((path, index) => path.color.toArray(values, index * 3));
    return values;
  }, [paths]);
  const point = useMemo(() => new THREE.Vector3(), []);
  const targetPoint = useMemo(() => new THREE.Vector3(), []);

  useFrame((state) => {
    if (!inView || reducedMotion || !pointsRef.current) return;
    const attribute = pointsRef.current.geometry.getAttribute(
      "position"
    ) as THREE.BufferAttribute;
    const time = state.clock.elapsedTime;

    paths.forEach((path, index) => {
      const progress = (time * 0.34 + path.phase) % 1;
      point
        .set(...path.from.position)
        .lerp(targetPoint.set(...path.to.position), progress);
      point.y += Math.sin(progress * Math.PI * 2 + path.phase * 8) * 0.11;
      point.z += Math.sin(progress * Math.PI) * 0.1;
      attribute.setXYZ(index, point.x, point.y, point.z);
    });

    attribute.needsUpdate = true;
  });

  if (reducedMotion) return null;

  return (
    <points ref={pointsRef} visible={inView} renderOrder={2}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.12}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.94}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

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
        center[0] + tangent[0] * lane * 0.86,
        center[1] + tangent[1] * lane * 0.86,
        center[2] + tangent[2] * lane * 0.86,
      ];
      const labelStagger = groupIndex % 2 === 0 ? 1 : -1;
      const labelOffset: [number, number, number] =
        Math.abs(tangent[1]) > 0.72
          ? [0.18 + labelStagger * 0.16, 0.1, 0.05]
          : [0.18, 0.1 + labelStagger * 0.5, 0.05];

      nodesByKey.set(node.key, {
        ...node,
        position,
        categoryPosition: center,
        labelOffset,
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
      <color attach="background" args={["#111219"]} />
      <ambientLight intensity={1.05} />
      <directionalLight position={[-3, 5, 6]} intensity={1.65} color="#dcecff" />
      <pointLight position={[0, 1, 4]} intensity={18} distance={13} color="#b7f36a" />
      <pointLight position={[-4, -2, -1]} intensity={9} distance={11} color="#ff8a3d" />
      <pointLight position={[4, -1, 2]} intensity={7} distance={12} color="#ff8a3d" />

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
              color={related ? from.color : "#64717f"}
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

        <SignalFlow
          edges={edges}
          positionedByKey={positionedByKey}
          selectedCategory={selectedCategory}
          activeNodeKey={activeNodeKey}
          relatedNodeKeys={relatedNodeKeys}
          reducedMotion={reducedMotion}
          inView={inView}
        />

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
                position={node.labelOffset}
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
                  node.categoryPosition[0] * 1.2,
                  node.categoryPosition[1] * 1.2 +
                    (node.categoryPosition[1] > 0
                      ? 0.6
                      : node.categoryPosition[1] < 0
                        ? -0.6
                        : 0),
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
      onCreated={({ gl }) => gl.setClearColor("#111219", 1)}
    >
      <NetworkScene {...props} />
    </Canvas>
  );
}
