import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { VERTEX_SHADER, SURFACE_FRAGMENT, WIRE_FRAGMENT } from './shaders';
import { CHAPTER_EVENT, type ChapterEventDetail } from '../../lib/events';

type Pose = {
  /** Posición objetivo en escritorio (unidades de mundo). */
  x: number;
  y: number;
  z: number;
  s: number;
  rx: number;
  ry: number;
};

/**
 * Una pose por capítulo (transmision, manifiesto, novela, universo, autor, senal).
 * En móvil se recoloca automáticamente en la zona superior.
 */
const POSES: Pose[] = [
  { x: 1.15, y: 0.15, z: 0.0, s: 1.0, rx: 0.2, ry: 0.0 },
  { x: -2.35, y: 0.1, z: -0.4, s: 0.72, rx: 0.5, ry: 0.6 },
  { x: 2.3, y: 0.15, z: 0.35, s: 1.12, rx: -0.3, ry: -0.5 },
  { x: 0.0, y: 0.0, z: -1.6, s: 1.05, rx: 0.0, ry: 0.2 },
  { x: 2.4, y: 0.1, z: -0.4, s: 0.66, rx: 0.4, ry: 0.8 },
  { x: 0.0, y: 0.15, z: 0.9, s: 0.55, rx: 0.0, ry: 0.0 },
];

const COLOR_A = new THREE.Color('#ffb347');
const COLOR_B = new THREE.Color('#62e6ff');

const damp = THREE.MathUtils.damp;

export default function Artifact() {
  const poseRef = useRef<THREE.Group>(null);
  const spinRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const satRef = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<THREE.Points>(null);

  const { size } = useThree();

  const chapter = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });
  const pointerTarget = useRef({ x: 0, y: 0 });

  const reduced = useMemo(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  );
  const coarse = useMemo(
    () => typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches,
    [],
  );

  const geometry = useMemo(
    () => new THREE.TorusKnotGeometry(1.02, 0.31, coarse ? 180 : 280, coarse ? 24 : 36, 2, 3),
    [coarse],
  );

  const { surfaceMat, wireMat } = useMemo(() => {
    const makeUniforms = (wire: boolean) => ({
      uTime: { value: 0 },
      uAmp: { value: 0.16 },
      uPulse: { value: 0 },
      uOpacity: { value: wire ? 0.55 : 1 },
      uColorA: { value: COLOR_A },
      uColorB: { value: COLOR_B },
    });

    return {
      surfaceMat: new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: SURFACE_FRAGMENT,
        uniforms: makeUniforms(false),
      }),
      wireMat: new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: WIRE_FRAGMENT,
        uniforms: makeUniforms(true),
        wireframe: true,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    };
  }, []);

  const particlesGeometry = useMemo(() => {
    const count = coarse ? 140 : 360;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 1.9 + Math.random() * 2.6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.cos(phi) * 0.75;
      arr[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    return g;
  }, [coarse]);

  useEffect(
    () => () => {
      geometry.dispose();
      surfaceMat.dispose();
      wireMat.dispose();
      particlesGeometry.dispose();
    },
    [geometry, surfaceMat, wireMat, particlesGeometry],
  );

  useEffect(() => {
    const onChapter = (e: Event) => {
      const detail = (e as CustomEvent<ChapterEventDetail>).detail;
      chapter.current = THREE.MathUtils.clamp(detail.activeIndex, 0, POSES.length - 1);
    };
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      pointerTarget.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerTarget.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    window.addEventListener(CHAPTER_EVENT, onChapter);
    window.addEventListener('pointermove', onPointer, { passive: true });
    return () => {
      window.removeEventListener(CHAPTER_EVENT, onChapter);
      window.removeEventListener('pointermove', onPointer);
    };
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const speed = reduced ? 0.15 : 1;

    const aspect = size.width / Math.max(1, size.height);
    const mobile = aspect < 0.85;
    const pose = POSES[chapter.current] ?? POSES[0];

    pointer.current.x = damp(pointer.current.x, pointerTarget.current.x, 3, dt);
    pointer.current.y = damp(pointer.current.y, pointerTarget.current.y, 3, dt);
    const px = pointer.current.x;
    const py = pointer.current.y;

    // Posición: escritorio según capítulo; móvil arriba y centrado.
    const xScale = mobile ? 0.2 : THREE.MathUtils.clamp((aspect - 0.6) / 1.2, 0.35, 1);
    const tx = mobile ? pose.x * 0.2 : pose.x * xScale;
    const ty = mobile ? 1.15 + pose.y * 0.4 : pose.y;
    const ts = pose.s * (mobile ? 0.6 : 1) * (!mobile && aspect < 1.2 ? 0.85 : 1);

    const group = poseRef.current;
    if (group) {
      group.position.x = damp(group.position.x, tx + px * 0.12, 3.2, dt);
      group.position.y = damp(group.position.y, ty - py * 0.1, 3.2, dt);
      group.position.z = damp(group.position.z, pose.z, 3.2, dt);
      const currentScale = damp(group.scale.x, ts, 3.2, dt);
      group.scale.setScalar(currentScale);
      group.rotation.x = damp(group.rotation.x, pose.rx + py * 0.12, 2.5, dt);
      group.rotation.y = damp(group.rotation.y, pose.ry + px * 0.22, 2.5, dt);
    }

    // Rotación continua + inclinación por puntero.
    const spin = spinRef.current;
    if (spin) {
      spin.rotation.y = t * 0.16 * speed + px * 0.25;
      spin.rotation.x = Math.sin(t * 0.23 * speed) * 0.14 - py * 0.15;
    }

    // Anillos y satélite.
    if (ringARef.current) ringARef.current.rotation.z = t * 0.25 * speed;
    if (ringBRef.current) ringBRef.current.rotation.z = -t * 0.18 * speed;
    if (satRef.current) {
      const a = t * 0.55 * speed;
      satRef.current.position.set(Math.cos(a) * 2.1, Math.sin(a * 1.3) * 0.45, Math.sin(a) * 2.1);
    }
    if (pointsRef.current) pointsRef.current.rotation.y = t * 0.05 * speed;

    // Uniforms del shader.
    const shaderTime = t * speed;
    const pulse = 0.5 + 0.5 * Math.sin(t * 1.1 * speed);
    for (const mat of [surfaceMat, wireMat]) {
      mat.uniforms.uTime.value = shaderTime;
      mat.uniforms.uPulse.value = reduced ? 0.25 : pulse;
    }

    // Deriva sutil de cámara con el puntero.
    const cam = state.camera;
    cam.position.x = damp(cam.position.x, px * 0.25, 2, dt);
    cam.position.y = damp(cam.position.y, -py * 0.18, 2, dt);
    cam.lookAt(0, 0, 0);
  });

  return (
    <group ref={poseRef}>
      <group ref={spinRef}>
        <mesh geometry={geometry}>
          <primitive object={surfaceMat} attach="material" />
        </mesh>
        <mesh geometry={geometry} scale={1.004}>
          <primitive object={wireMat} attach="material" />
        </mesh>
      </group>

      <mesh ref={ringARef} rotation={[Math.PI / 2.3, 0.3, 0]}>
        <torusGeometry args={[1.95, 0.006, 8, 160]} />
        <meshBasicMaterial color="#ffb347" toneMapped={false} transparent opacity={0.85} />
      </mesh>
      <mesh ref={ringBRef} rotation={[Math.PI / 1.7, -0.5, 0.4]}>
        <torusGeometry args={[2.25, 0.004, 8, 160]} />
        <meshBasicMaterial color="#62e6ff" toneMapped={false} transparent opacity={0.55} />
      </mesh>
      <mesh ref={satRef}>
        <sphereGeometry args={[0.035, 12, 12]} />
        <meshBasicMaterial color="#ffd28a" toneMapped={false} />
      </mesh>

      <points ref={pointsRef} geometry={particlesGeometry}>
        <pointsMaterial
          size={0.022}
          color="#ffcf8a"
          transparent
          opacity={0.65}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
