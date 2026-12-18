import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import { BufferAttribute, BufferGeometry, MathUtils } from 'three';
import type { Group, Mesh } from 'three';
import { useAppStore } from '../store/useAppStore.ts';

function OrbitalParticles({ isDark }: { isDark: boolean }) {
  const ref = useRef<Group>(null);

  const geometry = useMemo(() => {
    const count = 110;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 2.1 + Math.random() * 1.4;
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
    ref.current.rotation.y += Math.min(delta, 0.05) * 0.09;
    ref.current.rotation.x += Math.min(delta, 0.05) * 0.03;
  });

  return (
    <group ref={ref}>
      <points geometry={geometry}>
        <pointsMaterial
          size={0.045}
          color={isDark ? '#60a5fa' : '#1d4ed8'}
          transparent
          opacity={isDark ? 0.72 : 0.48}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </group>
  );
}

export function CenterpieceMesh() {
  const rootRef = useRef<Group>(null);
  const coreRef = useRef<Mesh>(null);
  const shellRef = useRef<Mesh>(null);
  const ringARef = useRef<Mesh>(null);
  const ringBRef = useRef<Mesh>(null);
  const { pointer, viewport } = useThree();
  const theme = useAppStore((s) => s.theme);
  const isPaused = useAppStore((s) => s.isPaused);
  const isDark = theme === 'dark';

  const isWide = viewport.width > 8.5;

  useFrame((_state, delta) => {
    const dt = Math.min(delta, 0.05);
    const { isPaused: paused, scrollProgress } = useAppStore.getState();

    // Fade & glide the 3D centerpiece smoothly as user scrolls past the hero
    const heroFade = MathUtils.clamp(1 - scrollProgress * 3.1, 0.0, 1.0);

    if (rootRef.current) {
      const targetX = (isWide ? 2.55 : 0.0) + pointer.x * 0.35;
      const targetY = (isWide ? 0.15 : 0.65) + pointer.y * 0.25 + scrollProgress * 4.5;
      const targetScale = (isWide ? 1.02 : 0.72) * (0.68 + heroFade * 0.32);

      rootRef.current.position.x = MathUtils.lerp(rootRef.current.position.x, targetX, dt * 4);
      rootRef.current.position.y = MathUtils.lerp(rootRef.current.position.y, targetY, dt * 4);
      rootRef.current.rotation.y = MathUtils.lerp(
        rootRef.current.rotation.y,
        pointer.x * 0.45 + scrollProgress * 2.2,
        dt * 3.5,
      );
      rootRef.current.rotation.x = MathUtils.lerp(
        rootRef.current.rotation.x,
        -pointer.y * 0.3 + scrollProgress * 0.8,
        dt * 3.5,
      );
      rootRef.current.scale.setScalar(
        MathUtils.lerp(rootRef.current.scale.x, targetScale, dt * 5),
      );
      rootRef.current.visible = heroFade > 0.02;
    }

    if (!paused) {
      if (coreRef.current) {
        coreRef.current.rotation.y += dt * 0.32;
        coreRef.current.rotation.x += dt * 0.14;
      }
      if (shellRef.current) {
        shellRef.current.rotation.y -= dt * 0.18;
        shellRef.current.rotation.z += dt * 0.1;
      }
      if (ringARef.current) {
        ringARef.current.rotation.z += dt * 0.26;
        ringARef.current.rotation.x += dt * 0.09;
      }
      if (ringBRef.current) {
        ringBRef.current.rotation.y -= dt * 0.31;
        ringBRef.current.rotation.z -= dt * 0.08;
      }
    }
  });

  return (
    <group ref={rootRef} position={[isWide ? 2.55 : 0, 0.15, 0]}>
      <Float
        speed={isPaused ? 0 : 1.4}
        rotationIntensity={isPaused ? 0 : 0.2}
        floatIntensity={isPaused ? 0 : 0.38}
      >
        {/* Sleek Phantom Blue metallic sculptural knot */}
        <mesh ref={coreRef}>
          <torusKnotGeometry args={[1.04, 0.22, 220, 40, 2, 3]} />
          <meshPhysicalMaterial
            color={isDark ? '#0f2557' : '#1d4ed8'}
            metalness={isDark ? 0.88 : 0.68}
            roughness={isDark ? 0.12 : 0.18}
            clearcoat={1}
            clearcoatRoughness={0.05}
            emissive={isDark ? '#2563eb' : '#1d4ed8'}
            emissiveIntensity={isDark ? 0.42 : 0.16}
            reflectivity={1}
          />
        </mesh>

        {/* Subtle precision wireframe icosahedron cage */}
        <mesh ref={shellRef}>
          <icosahedronGeometry args={[1.76, 1]} />
          <meshBasicMaterial
            color={isDark ? '#60a5fa' : '#2563eb'}
            wireframe
            transparent
            opacity={isDark ? 0.14 : 0.11}
          />
        </mesh>

        {/* Crisp orbital rings */}
        <mesh ref={ringARef} rotation={[Math.PI / 3, 0.3, 0]}>
          <torusGeometry args={[2.12, 0.012, 16, 140]} />
          <meshStandardMaterial
            color={isDark ? '#93c5fd' : '#1d4ed8'}
            metalness={0.92}
            roughness={0.14}
            emissive={isDark ? '#3b82f6' : '#2563eb'}
            emissiveIntensity={isDark ? 0.75 : 0.2}
          />
        </mesh>

        <mesh ref={ringBRef} rotation={[-Math.PI / 4.2, Math.PI / 5, 0.2]}>
          <torusGeometry args={[2.46, 0.008, 16, 140]} />
          <meshStandardMaterial
            color={isDark ? '#cbd5e1' : '#334155'}
            metalness={0.88}
            roughness={0.2}
            transparent
            opacity={isDark ? 0.42 : 0.3}
          />
        </mesh>

        <OrbitalParticles isDark={isDark} />
      </Float>
    </group>
  );
}
