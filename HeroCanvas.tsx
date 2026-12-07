import { Suspense, useEffect, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { HERO_DEPTH_URL, HERO_IMAGE_URL } from "./site";
import { HeroLighting } from "./HeroLighting";
import { PortraitDepthMesh } from "./PortraitDepthMesh";
import { ChromeDevObject } from "./ChromeDevObject";

interface HeroCanvasProps {
  maxDpr: number;
  isMobile: boolean;
  inView: boolean;
  entered: boolean;
  scrollProgressRef: React.MutableRefObject<number>;
  onReady: () => void;
}

export default function HeroCanvas({
  maxDpr,
  isMobile,
  inView,
  entered,
  scrollProgressRef,
  onReady,
}: HeroCanvasProps) {
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -((e.clientY / window.innerHeight) * 2 - 1);
      pointerRef.current.x = Math.max(-1, Math.min(1, nx));
      pointerRef.current.y = Math.max(-1, Math.min(1, ny));
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20"
    >
      <Canvas
        dpr={[1, maxDpr]}
        frameloop={inView ? "always" : "demand"}
        camera={{ position: [0, 0, 5.2], fov: 35 }}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
        }}
      >
        <Suspense fallback={null}>
          <HeroLighting isMobile={isMobile} />
          <PortraitDepthMesh
            imageUrl={HERO_IMAGE_URL}
            depthUrl={HERO_DEPTH_URL}
            pointerRef={pointerRef}
            scrollProgressRef={scrollProgressRef}
            isMobile={isMobile}
            entered={entered}
            onLoaded={onReady}
          />
          <ChromeDevObject
            pointerRef={pointerRef}
            scrollProgressRef={scrollProgressRef}
            isMobile={isMobile}
            entered={entered}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
