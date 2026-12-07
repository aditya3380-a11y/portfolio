import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

interface PortraitDepthMeshProps {
  imageUrl: string;
  depthUrl: string;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgressRef: React.MutableRefObject<number>;
  isMobile: boolean;
  entered: boolean;
  onLoaded: () => void;
}

const VERTEX_SHADER = /* glsl */ `
  uniform sampler2D uDepthMap;
  uniform float uDepthVertexScale;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    float depth = texture2D(uDepthMap, uv).r;
    vec3 displaced = position + normal * ((depth - 0.5) * uDepthVertexScale);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uTexture;
  uniform sampler2D uDepthMap;
  uniform vec2 uMouse;
  uniform float uParallaxStrength;
  uniform float uOpacity;
  uniform vec3 uRimColor;
  varying vec2 vUv;

  void main() {
    float depth = texture2D(uDepthMap, vUv).r;
    vec2 offset = (depth - 0.45) * uMouse * uParallaxStrength;
    vec2 sampleUv = clamp(vUv + offset, 0.002, 0.998);

    vec4 texColor = texture2D(uTexture, sampleUv);
    if (texColor.a < 0.01) discard;

    // Subtle blue rim light keeps inner silhouette edges distinct.
    float alphaLeft = texture2D(uTexture, clamp(sampleUv + vec2(-0.01, 0.0), 0.0, 1.0)).a;
    float alphaRight = texture2D(uTexture, clamp(sampleUv + vec2(0.01, 0.0), 0.0, 1.0)).a;
    float innerMask = smoothstep(0.35, 0.9, texColor.a);
    float edge = clamp(1.0 - min(alphaLeft, alphaRight), 0.0, 1.0) * innerMask;

    vec3 finalRgb = mix(texColor.rgb, texColor.rgb + uRimColor * 0.18, edge * 0.45);

    // Gentle bottom feather only on the last 4% to guarantee zero hard edge
    float bottomFeather = smoothstep(0.0, 0.045, vUv.y);
    gl_FragColor = vec4(finalRgb, texColor.a * bottomFeather * uOpacity);
  }
`;

export function PortraitDepthMesh({
  imageUrl,
  depthUrl,
  pointerRef,
  scrollProgressRef,
  isMobile,
  entered,
  onLoaded,
}: PortraitDepthMeshProps) {
  const groupRef = useRef<THREE.Group>(null);
  const smoothedMouse = useRef({ x: 0, y: 0 });
  const scaleProgress = useRef(0.92);
  const opacityProgress = useRef(0);
  const { viewport } = useThree();
  const isNarrow = viewport.width < 4.0;
  const responsiveFit = Math.min(1, viewport.width / 3.55);

  const textures = useMemo(() => {
    const loader = new THREE.TextureLoader();
    let loadedCount = 0;
    const markOne = () => {
      loadedCount += 1;
      if (loadedCount >= 2) onLoaded();
    };

    const colorTex = loader.load(
      imageUrl,
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        markOne();
      },
      undefined,
      () => markOne()
    );

    const depthTex = loader.load(
      depthUrl,
      (tex) => {
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        markOne();
      },
      undefined,
      () => markOne()
    );

    return { colorTex, depthTex };
  }, [imageUrl, depthUrl, onLoaded]);

  const shaderMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTexture: { value: textures.colorTex },
        uDepthMap: { value: textures.depthTex },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uParallaxStrength: { value: isMobile ? 0.014 : 0.024 },
        uDepthVertexScale: { value: 0.045 },
        uOpacity: { value: 0 },
        uRimColor: { value: new THREE.Color("#b7f36a") },
      },
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
    });
  }, [textures, isMobile]);

  // 1254 x 1164 aspect ratio (~1.077) sized so HELLO stays legible above the crown
  const geometry = useMemo(() => {
    const height = 2.38;
    const width = height * (1254 / 1164);
    return new THREE.PlaneGeometry(width, height, 48, 48);
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
      shaderMaterial.dispose();
      textures.colorTex.dispose();
      textures.depthTex.dispose();
    };
  }, [geometry, shaderMaterial, textures]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    smoothedMouse.current.x = THREE.MathUtils.lerp(
      smoothedMouse.current.x,
      pointerRef.current.x,
      1 - Math.exp(-dt * 6)
    );
    smoothedMouse.current.y = THREE.MathUtils.lerp(
      smoothedMouse.current.y,
      pointerRef.current.y,
      1 - Math.exp(-dt * 6)
    );

    shaderMaterial.uniforms.uMouse!.value.set(
      smoothedMouse.current.x,
      smoothedMouse.current.y
    );

    // Entrance scale-in & fade-in
    const targetOpacity = entered ? 1 : 0;
    const targetScale = entered ? 1 : 0.92;
    opacityProgress.current = THREE.MathUtils.lerp(
      opacityProgress.current,
      targetOpacity,
      1 - Math.exp(-dt * 4.5)
    );
    scaleProgress.current = THREE.MathUtils.lerp(
      scaleProgress.current,
      targetScale,
      1 - Math.exp(-dt * 4.5)
    );

    shaderMaterial.uniforms.uOpacity!.value = opacityProgress.current;

    if (groupRef.current) {
      const scroll = scrollProgressRef.current;
      const floatY = Math.sin(t * 1.15) * 0.045;

      // 3-6 degree smooth tilt toward cursor
      groupRef.current.rotation.y = smoothedMouse.current.x * 0.095;
      groupRef.current.rotation.x = -smoothedMouse.current.y * 0.065;

      // Scroll-driven transition as user scrolls from Hero into Work
      const baseY = isNarrow ? -0.44 : -0.3;
      groupRef.current.position.y = baseY + floatY + scroll * 0.65;
      groupRef.current.position.z = 0.25 - scroll * 0.8;
      const scrollScale = scaleProgress.current * responsiveFit * (1 - scroll * 0.16);
      groupRef.current.scale.setScalar(scrollScale);
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.3, 0.25]}>
      <mesh geometry={geometry} material={shaderMaterial} />
    </group>
  );
}
