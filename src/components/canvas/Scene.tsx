import { useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import Artifact from './Artifact';
import Effects from './Effects';

/**
 * Escena 3D fija a pantalla completa, detrás del HTML.
 * Se monta tras el primer frame para no bloquear el pintado inicial.
 */
export default function Scene() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setMounted(true), 80);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      {mounted && (
        <Canvas
          dpr={[1, 1.75]}
          gl={{ antialias: false, powerPreference: 'high-performance', alpha: false }}
          camera={{ position: [0, 0, 6], fov: 40, near: 0.1, far: 50 }}
          fallback={<div className="h-full w-full bg-void" />}
        >
          <color attach="background" args={['#050507']} />
          <Artifact />
          <Effects />
        </Canvas>
      )}
    </div>
  );
}
