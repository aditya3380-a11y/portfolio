import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { scrollToTarget } from "./scroll";
import { WarriorIllustration } from "./WarriorIllustration";

interface WarriorSceneProps {
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  waving: boolean;
  reducedMotion: boolean;
}

function WarriorModel({ pointer, waving, reducedMotion }: WarriorSceneProps) {
  const bodyRef = useRef<THREE.Group>(null);
  const waveArmRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const time = state.clock.elapsedTime;
    if (bodyRef.current) {
      bodyRef.current.rotation.y = THREE.MathUtils.damp(
        bodyRef.current.rotation.y,
        pointer.current.x * 0.2,
        4,
        delta
      );
      bodyRef.current.rotation.x = THREE.MathUtils.damp(
        bodyRef.current.rotation.x,
        pointer.current.y * -0.08,
        4,
        delta
      );
      bodyRef.current.position.y = Math.sin(time * 1.15) * 0.035;
    }
    if (waveArmRef.current) {
      waveArmRef.current.rotation.z = waving
        ? -0.58 + Math.sin(time * 3.2) * 0.2
        : -0.2;
    }
  });

  return (
    <group ref={bodyRef} position={[0, -0.78, 0]}>
      <mesh position={[0, 0.28, 0]}>
        <capsuleGeometry args={[0.22, 0.35, 5, 12]} />
        <meshStandardMaterial color="#292438" metalness={0.45} roughness={0.34} />
      </mesh>
      <RoundedBox
        args={[0.76, 0.78, 0.46]}
        radius={0.19}
        smoothness={4}
        position={[0, 0.86, 0]}
      >
        <meshPhysicalMaterial
          color="#302944"
          metalness={0.62}
          roughness={0.27}
          clearcoat={0.8}
        />
      </RoundedBox>
      <mesh position={[0, 0.88, 0.25]} rotation={[0, 0, Math.PI / 4]}>
        <octahedronGeometry args={[0.19, 0]} />
        <meshPhysicalMaterial
          color="#d7f27c"
          emissive="#a6c64e"
          emissiveIntensity={0.24}
          metalness={0.35}
          roughness={0.2}
        />
      </mesh>

      <mesh position={[-0.48, 1.07, 0]}>
        <sphereGeometry args={[0.25, 20, 16]} />
        <meshPhysicalMaterial color="#b69cff" metalness={0.7} roughness={0.24} />
      </mesh>
      <mesh position={[0.48, 1.07, 0]}>
        <sphereGeometry args={[0.25, 20, 16]} />
        <meshPhysicalMaterial color="#b69cff" metalness={0.7} roughness={0.24} />
      </mesh>

      <group ref={waveArmRef} position={[-0.48, 1.05, 0]}>
        <mesh position={[-0.05, 0.24, 0]} rotation={[0, 0, -0.08]}>
          <capsuleGeometry args={[0.12, 0.36, 4, 10]} />
          <meshStandardMaterial color="#b69cff" metalness={0.6} roughness={0.3} />
        </mesh>
        <mesh position={[-0.05, 0.52, 0.04]}>
          <sphereGeometry args={[0.14, 18, 14]} />
          <meshStandardMaterial color="#f0d2b4" roughness={0.58} />
        </mesh>
      </group>

      <group position={[0.48, 0.86, 0]} rotation={[0, 0, -0.52]}>
        <mesh position={[0.02, 0.22, 0]}>
          <capsuleGeometry args={[0.11, 0.3, 4, 10]} />
          <meshStandardMaterial color="#b69cff" metalness={0.6} roughness={0.3} />
        </mesh>
        <mesh position={[0.02, 0.42, 0.02]}>
          <sphereGeometry args={[0.13, 16, 12]} />
          <meshStandardMaterial color="#f0d2b4" roughness={0.58} />
        </mesh>
        <RoundedBox args={[0.12, 0.48, 0.07]} radius={0.05} position={[0.02, 0.76, 0]}>
          <meshPhysicalMaterial
            color="#d7f27c"
            metalness={0.3}
            roughness={0.28}
            clearcoat={0.8}
          />
        </RoundedBox>
        <mesh position={[0.02, 1.04, 0]}>
          <sphereGeometry args={[0.08, 16, 12]} />
          <meshStandardMaterial color="#eea8d1" metalness={0.25} roughness={0.3} />
        </mesh>
        <mesh position={[0.02, 0.52, 0]}>
          <cylinderGeometry args={[0.17, 0.17, 0.07, 6]} />
          <meshStandardMaterial color="#eea8d1" metalness={0.5} roughness={0.3} />
        </mesh>
      </group>

    </group>
  );
}

function WarriorHead({
  pointer,
  reducedMotion,
}: Pick<WarriorSceneProps, "pointer" | "reducedMotion">) {
  const headRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!reducedMotion && headRef.current) {
      headRef.current.rotation.y = THREE.MathUtils.damp(
        headRef.current.rotation.y,
        pointer.current.x * 0.24,
        5,
        delta
      );
    }
  });

  return (
    <group ref={headRef} position={[0, 1.68, 0]}>
      <mesh position={[0, -0.05, 0.12]} scale={[0.56, 0.62, 0.46]}>
        <sphereGeometry args={[1, 28, 22]} />
        <meshStandardMaterial color="#f0d2b4" roughness={0.62} />
      </mesh>
      <mesh position={[0, 0.3, 0.02]}>
        <sphereGeometry args={[0.72, 28, 20, 0, Math.PI * 2, 0, Math.PI / 1.8]} />
        <meshPhysicalMaterial
          color="#b69cff"
          metalness={0.72}
          roughness={0.22}
          clearcoat={0.9}
        />
      </mesh>
      <mesh position={[0, 0.16, 0.48]}>
        <RoundedBox args={[0.82, 0.16, 0.12]} radius={0.07} smoothness={3}>
          <meshPhysicalMaterial
            color="#d7f27c"
            metalness={0.45}
            roughness={0.22}
            clearcoat={0.8}
          />
        </RoundedBox>
      </mesh>
      <mesh position={[-0.17, -0.08, 0.53]}>
        <sphereGeometry args={[0.055, 12, 10]} />
        <meshBasicMaterial color="#211a2d" />
      </mesh>
      <mesh position={[0.17, -0.08, 0.53]}>
        <sphereGeometry args={[0.055, 12, 10]} />
        <meshBasicMaterial color="#211a2d" />
      </mesh>
      <mesh position={[-0.31, -0.22, 0.48]}>
        <sphereGeometry args={[0.075, 12, 10]} />
        <meshBasicMaterial color="#eea8d1" />
      </mesh>
      <mesh position={[0.31, -0.22, 0.48]}>
        <sphereGeometry args={[0.075, 12, 10]} />
        <meshBasicMaterial color="#eea8d1" />
      </mesh>
      <mesh position={[0, -0.31, 0.51]} rotation={[0, 0, Math.PI]}>
        <torusGeometry args={[0.12, 0.018, 8, 20, Math.PI]} />
        <meshBasicMaterial color="#7b577e" />
      </mesh>
      <mesh position={[-0.62, 0.23, -0.03]} rotation={[0, 0, 0.42]}>
        <coneGeometry args={[0.2, 0.48, 5]} />
        <meshPhysicalMaterial color="#d7f27c" metalness={0.4} roughness={0.24} />
      </mesh>
      <mesh position={[0.62, 0.23, -0.03]} rotation={[0, 0, -0.42]}>
        <coneGeometry args={[0.2, 0.48, 5]} />
        <meshPhysicalMaterial color="#eea8d1" metalness={0.4} roughness={0.24} />
      </mesh>
    </group>
  );
}

function WarriorCanvas({
  waving,
  reducedMotion,
  pointer,
  dpr = 1.25,
}: WarriorSceneProps & { dpr?: number }) {
  return (
    <Canvas
      dpr={[1, dpr]}
      frameloop={reducedMotion ? "demand" : "always"}
      camera={{ position: [0, 0.7, 5.4], fov: 34 }}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
    >
      <ambientLight intensity={0.85} />
      <directionalLight position={[-2, 4, 5]} intensity={2.2} color="#f0e9ff" />
      <pointLight position={[2, 1, 3]} intensity={18} distance={8} color="#b69cff" />
      <pointLight position={[-2, -1, 1]} intensity={8} distance={7} color="#d7f27c" />
      <WarriorModel
        pointer={pointer}
        waving={waving}
        reducedMotion={reducedMotion}
      />
      <WarriorHead pointer={pointer} reducedMotion={reducedMotion} />
    </Canvas>
  );
}

const SECTION_MESSAGES: Record<string, string> = {
  home: "Our journey starts with a question. Take a look at the things I’m building.",
  work: "Every build began with curiosity. Explore a project to see its interactive preview.",
  journey: "Follow each project’s story—these are narrative stages, not dated milestones.",
  stack: "Meet the tools I’m exploring and using to bring ideas to life.",
  about: "I’m a first-year CSE-DS student, learning by experimenting and building.",
  achievements: "Small milestones, shared learning, and plenty more to explore.",
  contact: "Have an idea or opportunity? I’d love to connect.",
  "page-end": "Thanks for exploring my digital universe. I hope our paths cross again.",
};

interface WarriorGuideProps {
  activeSection: string;
  reducedMotion: boolean;
  isMobile: boolean;
}

export function WarriorGuide({
  activeSection,
  reducedMotion,
  isMobile,
}: WarriorGuideProps) {
  const pointer = useRef({ x: 0, y: 0 });
  const [webglAvailable, setWebglAvailable] = useState(false);
  const [welcomeOpen, setWelcomeOpen] = useState(false);
  const [welcomed, setWelcomed] = useState(false);
  const [manuallyOpen, setManuallyOpen] = useState(false);
  const open = welcomeOpen || manuallyOpen;

  useEffect(() => {
    try {
      setWelcomed(sessionStorage.getItem("aditya-warrior-welcomed") === "true");
      setWelcomeOpen(
        sessionStorage.getItem("aditya-warrior-welcomed") !== "true"
      );
    } catch {
      setWelcomeOpen(true);
    }
    const canvas = document.createElement("canvas");
    setWebglAvailable(
      Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  }, []);

  useEffect(() => {
    if (activeSection === "home" || welcomed) return;
    setWelcomeOpen(false);
    setWelcomed(true);
    try {
      sessionStorage.setItem("aditya-warrior-welcomed", "true");
    } catch {
      setWelcomed(false);
    }
  }, [activeSection, welcomed]);

  const dismissWelcome = () => {
    setWelcomeOpen(false);
    setManuallyOpen(false);
    setWelcomed(true);
    try {
      sessionStorage.setItem("aditya-warrior-welcomed", "true");
    } catch {
      setWelcomed(false);
    }
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (reducedMotion || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointer.current.x = (event.clientX - bounds.left) / bounds.width - 0.5;
    pointer.current.y = (event.clientY - bounds.top) / bounds.height - 0.5;
  };

  const greeting =
    !welcomed && activeSection === "home"
      ? "Greetings, explorer! Welcome to Aditya’s digital universe. Ready to explore ideas, technology and things I’ve built?"
      : SECTION_MESSAGES[activeSection] ?? SECTION_MESSAGES.home;

  return (
    <div
      className="warrior-guide"
      data-guide-open={open}
      data-active-section={activeSection}
    >
      <div className="warrior-guide-avatar" aria-hidden="true">
        {!isMobile &&
        activeSection !== "contact" &&
        activeSection !== "page-end" &&
        webglAvailable ? (
          <WarriorCanvas
            pointer={pointer}
            waving={open || activeSection === "contact"}
            reducedMotion={reducedMotion}
            dpr={1.25}
          />
        ) : (
          <WarriorIllustration />
        )}
      </div>
      <button
        type="button"
        className="warrior-guide-trigger"
        aria-label={open ? "Close explorer guide" : "Open explorer guide"}
        aria-expanded={open}
        aria-controls="warrior-guide-message"
        onClick={() => {
          if (open) dismissWelcome();
          else setManuallyOpen(true);
        }}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => {
          pointer.current.x = 0;
          pointer.current.y = 0;
        }}
      >
        <span className="sr-only">
          {open ? "Close explorer guide" : "Open explorer guide"}
        </span>
      </button>
      {open && (
        <aside
          id="warrior-guide-message"
          className="warrior-guide-message"
          aria-live="polite"
        >
          <span className="page-kicker">YOUR GUIDE · ADITYA’S DIGITAL WORLD</span>
          <p>
            {!welcomed && activeSection === "home"
              ? "Greetings, explorer! Welcome to Aditya’s digital universe."
              : greeting}
          </p>
          {!welcomed && activeSection === "home" && (
            <p className="warrior-guide-prompt">
              Ready to explore ideas, technology and things I’ve built?
            </p>
          )}
          <div className="warrior-guide-actions">
            <button
              type="button"
              onClick={() => {
                dismissWelcome();
                scrollToTarget("#work");
              }}
            >
              EXPLORE WORK <span aria-hidden="true">↗</span>
            </button>
            <button type="button" onClick={dismissWelcome}>
              CLOSE
            </button>
          </div>
        </aside>
      )}
    </div>
  );
}

interface WarriorContactProps {
  reducedMotion: boolean;
  isMobile: boolean;
}

export function WarriorContact({
  reducedMotion,
  isMobile,
}: WarriorContactProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const [inView, setInView] = useState(false);
  const [webglAvailable, setWebglAvailable] = useState(false);

  useEffect(() => {
    const element = stageRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(Boolean(entry?.isIntersecting)),
      { rootMargin: "100px" }
    );
    observer.observe(element);
    const canvas = document.createElement("canvas");
    setWebglAvailable(
      Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
    return () => observer.disconnect();
  }, []);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointer.current.x = (event.clientX - bounds.left) / bounds.width - 0.5;
    pointer.current.y = (event.clientY - bounds.top) / bounds.height - 0.5;
  };

  return (
    <div
      ref={stageRef}
      className="contact-warrior-stage"
      aria-hidden="true"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        pointer.current.x = 0;
        pointer.current.y = 0;
      }}
    >
      {!isMobile && webglAvailable && inView ? (
        <WarriorCanvas
          pointer={pointer}
          waving
          reducedMotion={reducedMotion}
          dpr={1}
        />
      ) : (
        <WarriorIllustration />
      )}
    </div>
  );
}

interface WarriorFarewellProps {
  reducedMotion: boolean;
  isMobile: boolean;
}

export function WarriorFarewell({
  reducedMotion,
  isMobile,
}: WarriorFarewellProps) {
  const figureRef = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const [inView, setInView] = useState(false);
  const [webglAvailable, setWebglAvailable] = useState(false);

  useEffect(() => {
    const element = figureRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(Boolean(entry?.isIntersecting)),
      { rootMargin: "120px" }
    );
    observer.observe(element);
    const canvas = document.createElement("canvas");
    setWebglAvailable(
      Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
    return () => observer.disconnect();
  }, []);

  return (
    <div className="warrior-farewell">
      <div
        ref={figureRef}
        className="warrior-farewell-figure"
        aria-hidden="true"
      >
        {!isMobile && webglAvailable && inView ? (
          <WarriorCanvas
            pointer={pointer}
            waving
            reducedMotion={reducedMotion}
            dpr={1}
          />
        ) : (
          <WarriorIllustration />
        )}
      </div>
      <p>Your journey through my universe ends here, explorer. Until we meet again!</p>
    </div>
  );
}
