import { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Lightformer, OrbitControls } from '@react-three/drei';
import { BufferAttribute, BufferGeometry, MathUtils } from 'three';
import type { Group, Mesh } from 'three';
import { useAppStore } from '../store/useAppStore.ts';
import { CanvasErrorBoundary } from '../components/CanvasErrorBoundary.tsx';

function OrbitalParticles({ isDark }: { isDark: boolean }) {
  const ref = useRef<Group>(null);

  const geometry = useMemo(() => {
    const count = 130;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 2.05 + Math.random() * 1.15;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const geo = new BufferGeometry();
    geo.setAttribute('position', new BufferAttribute(positions, 3));
    return geo;
  }, []);

  useFrame((_state, delta) => {
    if (!ref.current || useAppStore.getState().isPaused) return;
    ref.current.rotation.y += Math.min(delta, 0.05) * 0.08;
    ref.current.rotation.x += Math.min(delta, 0.05) * 0.03;
  });

  return (
    <group ref={ref}>
      <points geometry={geometry}>
        <pointsMaterial
          size={0.048}
          color={isDark ? '#93c5fd' : '#1d4ed8'}
          transparent
          opacity={isDark ? 0.78 : 0.6}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </group>
  );
}

function InteractiveSculpture() {
  const rootRef = useRef<Group>(null);
  const coreRef = useRef<Mesh>(null);
  const shellRef = useRef<Mesh>(null);
  const ringARef = useRef<Mesh>(null);
  const ringBRef = useRef<Mesh>(null);
  const spinBoost = useRef(0);
  const [hovered, setHovered] = useState(false);

  const theme = useAppStore((s) => s.theme);
  const isPaused = useAppStore((s) => s.isPaused);
  const isDark = theme === 'dark';

  useFrame((_state, delta) => {
    const dt = Math.min(delta, 0.05);
    const { isPaused: paused, scrollProgress } = useAppStore.getState();

    // Same smooth scroll-disappear nature: glides up, rotates, scales down & vanishes past hero
    const heroFade = MathUtils.clamp(1 - scrollProgress * 3.1, 0, 1);

    // Decay click spin impulse smoothly
    spinBoost.current = MathUtils.lerp(spinBoost.current, 0, dt * 2.2);

    if (rootRef.current) {
      const hoverScale = hovered ? 1.07 : 1.0;
      const targetScale = hoverScale * (0.62 + heroFade * 0.38);
      const targetY = scrollProgress * 3.6;

      rootRef.current.position.y = MathUtils.lerp(
        rootRef.current.position.y,
        targetY,
        dt * 5,
      );
      rootRef.current.rotation.z = MathUtils.lerp(
        rootRef.current.rotation.z,
        scrollProgress * 0.75,
        dt * 4,
      );
      rootRef.current.scale.setScalar(
        MathUtils.lerp(rootRef.current.scale.x, targetScale, dt * 6),
      );
      rootRef.current.visible = heroFade > 0.02;
    }

    if (coreRef.current) {
      const extra = spinBoost.current;
      if (!paused || extra > 0.05) {
        coreRef.current.rotation.y += dt * (0.34 + extra * 3.2);
        coreRef.current.rotation.x += dt * (0.14 + extra * 1.1);
      }
    }

    if (!paused) {
      if (shellRef.current) {
        shellRef.current.rotation.y -= dt * 0.16;
        shellRef.current.rotation.z += dt * 0.09;
      }
      if (ringARef.current) {
        ringARef.current.rotation.z += dt * (0.28 + spinBoost.current * 1.2);
        ringARef.current.rotation.x += dt * 0.08;
      }
      if (ringBRef.current) {
        ringBRef.current.rotation.y -= dt * 0.32;
        ringBRef.current.rotation.z -= dt * 0.09;
      }
    }
  });

  return (
    <group ref={rootRef}>
      <Float
        speed={isPaused ? 0 : 1.4}
        rotationIntensity={isPaused ? 0 : 0.22}
        floatIntensity={isPaused ? 0 : 0.36}
      >
        {/* High-detail studio-grade Phantom Blue metallic torus knot */}
        <mesh
          ref={coreRef}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
            document.body.style.cursor = 'grab';
          }}
          onPointerOut={() => {
            setHovered(false);
            document.body.style.cursor = 'auto';
          }}
          onPointerDown={() => {
            document.body.style.cursor = 'grabbing';
          }}
          onPointerUp={() => {
            document.body.style.cursor = hovered ? 'grab' : 'auto';
          }}
          onClick={(e) => {
            e.stopPropagation();
            spinBoost.current = 1.8;
          }}
        >
          <torusKnotGeometry args={[1.08, 0.24, 240, 44, 2, 3]} />
          <meshPhysicalMaterial
            color={isDark ? '#1e40af' : '#1d4ed8'}
            metalness={isDark ? 0.9 : 0.78}
            roughness={isDark ? 0.11 : 0.14}
            clearcoat={1}
            clearcoatRoughness={0.04}
            reflectivity={1}
            emissive={isDark ? '#2563eb' : '#1e40af'}
            emissiveIntensity={hovered ? (isDark ? 0.62 : 0.28) : isDark ? 0.36 : 0.12}
          />
        </mesh>

        {/* Precision icosahedral wireframe cage */}
        <mesh ref={shellRef}>
          <icosahedronGeometry args={[1.82, 1]} />
          <meshBasicMaterial
            color={isDark ? '#60a5fa' : '#2563eb'}
            wireframe
            transparent
            opacity={hovered ? 0.24 : isDark ? 0.14 : 0.14}
          />
        </mesh>

        {/* Crisp orbital rings */}
        <mesh ref={ringARef} rotation={[Math.PI / 3, 0.3, 0]}>
          <torusGeometry args={[2.16, 0.015, 16, 140]} />
          <meshStandardMaterial
            color={isDark ? '#93c5fd' : '#1d4ed8'}
            metalness={0.92}
            roughness={0.14}
            emissive={isDark ? '#3b82f6' : '#2563eb'}
            emissiveIntensity={isDark ? 0.72 : 0.22}
          />
        </mesh>

        <mesh ref={ringBRef} rotation={[-Math.PI / 4.2, Math.PI / 5, 0.2]}>
          <torusGeometry args={[2.48, 0.01, 16, 140]} />
          <meshStandardMaterial
            color={isDark ? '#cbd5e1' : '#334155'}
            metalness={0.88}
            roughness={0.22}
            transparent
            opacity={isDark ? 0.45 : 0.38}
          />
        </mesh>

        <OrbitalParticles isDark={isDark} />
      </Float>
    </group>
  );
}

export function HeroObject3D() {
  const scrollProgress = useAppStore((s) => s.scrollProgress);
  const opacity = MathUtils.clamp(1 - scrollProgress * 3.1, 0, 1);

  return (
    <div
      style={{ opacity, pointerEvents: opacity > 0.1 ? undefined : 'none' }}
      className="pointer-events-none absolute right-0 bottom-16 z-[6] aspect-square w-[72vw] max-w-[380px] touch-pan-y sm:w-[58vw] sm:max-w-[440px] lg:pointer-events-auto lg:top-16 lg:right-[1.5%] lg:bottom-10 lg:aspect-auto lg:w-[49vw] lg:max-w-[700px]"
    >
      <CanvasErrorBoundary>
        <Canvas
          role="img"
          aria-label="Interactive 3D Phantom Blue sculpture — drag to orbit, click to spin"
          dpr={[1, 2]}
          camera={{ position: [0, 0, 6.2], fov: 44, near: 0.1, far: 50 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
        >
          <ambientLight intensity={0.35} />
          <directionalLight position={[6, 7, 5]} intensity={2.6} color="#f8fafc" />
          <directionalLight position={[-6, 2, -2]} intensity={1.4} color="#60a5fa" />
          <pointLight position={[-4, -3, 4]} intensity={2.0} color="#3b82f6" />

          <Environment resolution={256} frames={1}>
            <Lightformer
              form="rect"
              intensity={4.0}
              position={[0, 6, 3]}
              rotation={[Math.PI / 2.2, 0, 0]}
              scale={[10, 4, 1]}
              color="#ffffff"
            />
            <Lightformer
              form="ring"
              intensity={3.4}
              position={[-6, 2, -2]}
              rotation={[0, Math.PI / 2, 0]}
              scale={8}
              color="#3b82f6"
            />
            <Lightformer
              form="circle"
              intensity={3.0}
              position={[6, 0, 2]}
              rotation={[0, -Math.PI / 2, 0]}
              scale={6}
              color="#93c5fd"
            />
          </Environment>

          <InteractiveSculpture />

          <OrbitControls
            makeDefault
            enableZoom={false}
            enablePan={false}
            enableDamping
            dampingFactor={0.06}
            rotateSpeed={0.85}
          />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}
