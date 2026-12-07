import { Environment, Lightformer } from "@react-three/drei";

interface HeroLightingProps {
  isMobile: boolean;
}

export function HeroLighting({ isMobile }: HeroLightingProps) {
  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[2.5, 4, 4]} intensity={1.65} color="#ffffff" />
      {!isMobile && (
        <>
          <pointLight
            position={[-2.6, 0.8, 1.5]}
            intensity={4.5}
            distance={8}
            color="#2878c6"
          />
          <pointLight
            position={[2.4, -0.3, 2.0]}
            intensity={3.6}
            distance={8}
            color="#ff6b35"
          />
        </>
      )}

      <Environment resolution={isMobile ? 128 : 256} frames={1}>
        <color attach="background" args={["#ffffff"]} />
        <Lightformer
          form="rect"
          intensity={4.2}
          color="#ffffff"
          scale={[8, 2.5, 1]}
          position={[0, 4.5, 2]}
          rotation={[Math.PI / 3, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={4.0}
          color="#f36a3d"
          scale={[4, 6, 1]}
          position={[5, 0.5, 2]}
          rotation={[0, -Math.PI / 2.4, 0]}
        />
        <Lightformer
          form="rect"
          intensity={4.2}
          color="#2878c6"
          scale={[5, 6, 1]}
          position={[-5, 0, 1]}
          rotation={[0, Math.PI / 2.4, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.8}
          color="#eff7ff"
          scale={[6, 3, 1]}
          position={[0, 1.4, 6]}
          rotation={[0, Math.PI, 0]}
        />
        <Lightformer
          form="ring"
          intensity={2.4}
          color="#ffb088"
          scale={3.5}
          position={[0, -3.5, 3]}
          rotation={[-Math.PI / 2.2, 0, 0]}
        />
      </Environment>
    </>
  );
}
