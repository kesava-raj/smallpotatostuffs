import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Color, MathUtils, Vector2 } from 'three';
import type { ShaderMaterial } from 'three';
import { useAppStore } from '../store/useAppStore.ts';

const VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.999, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  uniform float uScroll;
  uniform float uIsDark;

  varying vec2 vUv;

  // Compact hash & value noise
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);

    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = rot * p * 2.02 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

    vec2 mouseP = (uMouse - 0.5) * vec2(aspect, 1.0);
    float mouseDist = length(p - mouseP);
    float mousePull = exp(-mouseDist * 2.2) * 0.35;

    float t = uTime * 0.14;
    vec2 flow = p * 1.35 + vec2(t * 0.4, -uScroll * 0.55 - t * 0.2);
    flow += (p - mouseP) * mousePull;

    // Domain-warped fluid smoke
    vec2 q = vec2(
      fbm(flow + vec2(0.0, t * 0.5)),
      fbm(flow + vec2(5.2, 1.3 - t * 0.4))
    );
    vec2 r = vec2(
      fbm(flow + 2.4 * q + vec2(1.7, 9.2) + t * 0.35),
      fbm(flow + 2.4 * q + vec2(8.3, 2.8) - t * 0.25)
    );
    float f = fbm(flow + 1.8 * r);
    float ridge = smoothstep(0.28, 0.86, f);
    float fine = smoothstep(0.45, 0.95, length(q) * 0.72);

    // Dark theme palette: Deep Obsidian + silky Phantom Blue aurora smoke
    vec3 darkBg = vec3(0.0157, 0.0235, 0.0549);       // #04060E
    vec3 darkDeep = vec3(0.035, 0.075, 0.175);        // deep midnight blue
    vec3 darkPhantom = vec3(0.114, 0.306, 0.847);     // #1D4ED8
    vec3 darkGlow = vec3(0.231, 0.510, 0.965);        // #3B82F6

    // Subtle right-side spotlight halo behind the 3D centerpiece
    float heroSpot = exp(-length((p - vec2(0.45, 0.04)) * vec2(1.1, 1.35)) * 1.45) * (1.0 - smoothstep(0.0, 0.55, uScroll));

    vec3 darkCol = mix(darkBg, darkDeep, ridge * 0.65);
    darkCol = mix(darkCol, darkPhantom, smoothstep(0.46, 0.94, f) * (0.28 + heroSpot * 0.32));
    darkCol += darkGlow * fine * (0.06 + heroSpot * 0.14 + mousePull * 0.22);

    // Light theme palette: Crisp Porcelain Ice + delicate Phantom Blue mist
    vec3 lightBg = vec3(0.965, 0.976, 0.992);         // #F6F9FD
    vec3 lightMist = vec3(0.878, 0.922, 0.985);       // icy blue mist
    vec3 lightPhantom = vec3(0.376, 0.647, 0.980);    // #60A5FA
    vec3 lightCobalt = vec3(0.145, 0.388, 0.922);     // #2563EB

    vec3 lightCol = mix(lightBg, lightMist, ridge * 0.58);
    lightCol = mix(lightCol, lightPhantom, smoothstep(0.50, 0.95, f) * (0.14 + heroSpot * 0.16));
    lightCol = mix(lightCol, lightCobalt, fine * (0.02 + heroSpot * 0.06 + mousePull * 0.08));

    // Clean vignette keeping edges crisp and typography ultra-legible
    float vignette = 1.0 - smoothstep(0.48, 1.42, length(p * vec2(0.85, 1.05)));
    darkCol = mix(darkBg, darkCol, mix(0.52, 1.0, vignette));
    lightCol = mix(lightBg, lightCol, mix(0.72, 1.0, vignette));

    vec3 color = mix(lightCol, darkCol, uIsDark);
    gl_FragColor = vec4(color, 1.0);
  }
`;

export function SmokeShaderPlane() {
  const matRef = useRef<ShaderMaterial>(null);
  const { size, pointer } = useThree();
  const smoothMouse = useRef(new Vector2(0.5, 0.5));
  const smoothDark = useRef(useAppStore.getState().theme === 'dark' ? 1 : 0);
  const smoothScroll = useRef(0);
  const elapsedRef = useRef(0);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uResolution: { value: new Vector2(size.width, size.height) },
      uMouse: { value: new Vector2(0.5, 0.5) },
      uScroll: { value: 0 },
      uIsDark: { value: useAppStore.getState().theme === 'dark' ? 1 : 0 },
      uTint: { value: new Color('#3b82f6') },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  useFrame((_state, delta) => {
    if (!matRef.current) return;
    const dt = Math.min(delta, 0.05);
    const { isPaused, theme, scrollProgress } = useAppStore.getState();

    if (!isPaused) {
      elapsedRef.current += dt;
    }

    const targetX = pointer.x * 0.5 + 0.5;
    const targetY = pointer.y * 0.5 + 0.5;
    smoothMouse.current.x = MathUtils.lerp(smoothMouse.current.x, targetX, dt * 3.5);
    smoothMouse.current.y = MathUtils.lerp(smoothMouse.current.y, targetY, dt * 3.5);

    const targetDark = theme === 'dark' ? 1 : 0;
    smoothDark.current = MathUtils.lerp(smoothDark.current, targetDark, dt * 5.0);
    smoothScroll.current = MathUtils.lerp(smoothScroll.current, scrollProgress, dt * 4.5);

    const u = matRef.current.uniforms;
    u.uTime.value = elapsedRef.current;
    u.uResolution.value.set(size.width, size.height);
    u.uMouse.value.copy(smoothMouse.current);
    u.uScroll.value = smoothScroll.current;
    u.uIsDark.value = smoothDark.current;
  });

  return (
    <mesh frustumCulled={false} renderOrder={-10}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
        uniforms={uniforms}
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  );
}
