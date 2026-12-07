import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

interface ChromeDevObjectProps {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgressRef: React.MutableRefObject<number>;
  isMobile: boolean;
  entered: boolean;
}

function createBracketShape(direction: "left" | "right"): THREE.Shape {
  const s = new THREE.Shape();
  const sign = direction === "left" ? 1 : -1;
  // Crisp geometric chevron `<` or `>`
  s.moveTo(sign * 0.22, 0.34);
  s.lineTo(sign * -0.22, 0);
  s.lineTo(sign * 0.22, -0.34);
  s.lineTo(sign * 0.31, -0.23);
  s.lineTo(sign * -0.02, 0);
  s.lineTo(sign * 0.31, 0.23);
  s.closePath();
  return s;
}

function createSlashShape(): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(-0.14, -0.38);
  s.lineTo(-0.02, -0.38);
  s.lineTo(0.14, 0.38);
  s.lineTo(0.02, 0.38);
  s.closePath();
  return s;
}

export function ChromeDevObject({
  pointerRef,
  scrollProgressRef,
  isMobile,
  entered,
}: ChromeDevObjectProps) {
  const groupRef = useRef<THREE.Group>(null);
  const flyInProgress = useRef(0);
  const { viewport } = useThree();
  const isNarrow = viewport.width < 4.0;
  const responsiveFit = Math.min(1, viewport.width / 3.8);

  const geometries = useMemo(() => {
    const extrudeSettings: THREE.ExtrudeGeometryOptions = {
      depth: 0.12,
      bevelEnabled: true,
      bevelThickness: 0.035,
      bevelSize: 0.025,
      bevelSegments: isMobile ? 3 : 5,
      curveSegments: 8,
    };

    const leftGeo = new THREE.ExtrudeGeometry(
      createBracketShape("left"),
      extrudeSettings
    );
    leftGeo.center();

    const slashGeo = new THREE.ExtrudeGeometry(
      createSlashShape(),
      extrudeSettings
    );
    slashGeo.center();

    const rightGeo = new THREE.ExtrudeGeometry(
      createBracketShape("right"),
      extrudeSettings
    );
    rightGeo.center();

    return { leftGeo, slashGeo, rightGeo };
  }, [isMobile]);

  const material = useMemo(() => {
    return new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#f4f6ff"),
      metalness: 1,
      roughness: 0.08,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
      envMapIntensity: 2.3,
      iridescence: 0.28,
      iridescenceIOR: 1.4,
    });
  }, []);

  useEffect(() => {
    return () => {
      geometries.leftGeo.dispose();
      geometries.slashGeo.dispose();
      geometries.rightGeo.dispose();
      material.dispose();
    };
  }, [geometries, material]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    flyInProgress.current = THREE.MathUtils.lerp(
      flyInProgress.current,
      entered ? 1 : 0,
      1 - Math.exp(-dt * 3.8)
    );

    if (!groupRef.current) return;

    const scroll = scrollProgressRef.current;
    const baseX = isNarrow ? -viewport.width * 0.23 : -1.14;
    const baseY = isNarrow ? 0.56 : 0.12;

    const flyOffset = (1 - flyInProgress.current) * -1.4;
    const driftX = Math.sin(t * 0.9) * 0.05;
    const driftY = Math.cos(t * 1.25) * 0.07;

    groupRef.current.position.x =
      baseX + flyOffset + driftX + pointerRef.current.x * 0.12 - scroll * 0.9;
    groupRef.current.position.y =
      baseY + driftY + pointerRef.current.y * 0.09 + scroll * 0.5;
    groupRef.current.position.z = 0.55 - scroll * 0.5;

    // Tilted developer glyph orientation + subtle cursor reactivity
    groupRef.current.rotation.x =
      0.24 + Math.sin(t * 0.8) * 0.08 - pointerRef.current.y * 0.22;
    groupRef.current.rotation.y =
      0.42 + Math.cos(t * 0.7) * 0.12 + pointerRef.current.x * 0.35 + scroll * 1.2;
    groupRef.current.rotation.z = -0.18 + Math.sin(t * 0.6) * 0.05;

    const scale =
      (isNarrow ? 0.34 * responsiveFit : 0.48) *
      flyInProgress.current *
      (1 - scroll * 0.2);
    groupRef.current.scale.setScalar(Math.max(0.001, scale));
  });

  return (
    <group ref={groupRef} position={[-1.42, 0.14, 0.55]}>
      <mesh
        geometry={geometries.leftGeo}
        material={material}
        position={[-0.42, 0, 0]}
      />
      <mesh
        geometry={geometries.slashGeo}
        material={material}
        position={[0, 0, 0.04]}
      />
      <mesh
        geometry={geometries.rightGeo}
        material={material}
        position={[0.42, 0, 0]}
      />
    </group>
  );
}
