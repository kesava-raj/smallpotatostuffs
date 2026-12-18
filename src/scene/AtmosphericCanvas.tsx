import { Canvas } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { CanvasErrorBoundary } from '../components/CanvasErrorBoundary.tsx';
import { SmokeShaderPlane } from './SmokeShaderPlane.tsx';
import { CenterpieceMesh } from './CenterpieceMesh.tsx';

export function AtmosphericCanvas() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    >
      <CanvasErrorBoundary>
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 7.2], fov: 42, near: 0.1, far: 60 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
          eventSource={typeof document !== 'undefined' ? document.body : undefined}
          eventPrefix="client"
        >
          <ambientLight intensity={0.28} />
          <directionalLight position={[6, 7, 5]} intensity={2.4} color="#eff6ff" />
          <directionalLight position={[-6, 2, -2]} intensity={1.1} color="#60a5fa" />
          <pointLight position={[-4, -3, 4]} intensity={1.8} color="#3b82f6" />

          <Environment resolution={256} frames={1}>
            <Lightformer
              form="rect"
              intensity={3.6}
              position={[0, 6, 3]}
              rotation={[Math.PI / 2.2, 0, 0]}
              scale={[10, 4, 1]}
              color="#ffffff"
            />
            <Lightformer
              form="ring"
              intensity={3.0}
              position={[-6, 2, -2]}
              rotation={[0, Math.PI / 2, 0]}
              scale={8}
              color="#3b82f6"
            />
            <Lightformer
              form="circle"
              intensity={2.8}
              position={[6, 0, 2]}
              rotation={[0, -Math.PI / 2, 0]}
              scale={6}
              color="#93c5fd"
            />
          </Environment>

          <SmokeShaderPlane />
          <CenterpieceMesh />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}
