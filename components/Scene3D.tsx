'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Component, useMemo, useRef, type ReactNode } from 'react';
import * as THREE from 'three';
import { sceneState } from '@/lib/store';

const TUNNEL_LENGTH = 70;

function Field() {
  const points = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const n = 1800;
    const a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      a[i * 3] = (Math.random() - 0.5) * 34;
      a[i * 3 + 1] = (Math.random() - 0.5) * 22;
      a[i * 3 + 2] = 10 - Math.random() * TUNNEL_LENGTH;
    }
    return a;
  }, []);
  const color = useMemo(() => new THREE.Color('#3a86ff'), []);
  const target = useMemo(() => new THREE.Color(), []);

  useFrame((_, dt) => {
    const p = points.current;
    if (!p) return;
    target.set(sceneState.accent);
    color.lerp(target, Math.min(1, dt * 2));
    (p.material as THREE.PointsMaterial).color.copy(color);
    p.rotation.z += dt * 0.01;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.055} sizeAttenuation transparent opacity={0.75} depthWrite={false} />
    </points>
  );
}

/** A wireframe "planning core" that rides with the camera and reshapes per chapter. */
function Core() {
  const group = useRef<THREE.Group>(null);
  const ico = useRef<THREE.Mesh>(null);
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);
  const color = useMemo(() => new THREE.Color('#3a86ff'), []);
  const target = useMemo(() => new THREE.Color(), []);
  const scale = useRef(1);

  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    const cam = state.camera;
    const active = sceneState.active;

    // Sits toward the text edge (opposite the interactive visual), never behind the cards.
    const side = active < 0 ? 0 : active % 2 === 0 ? -1 : 1;
    const targetX = active < 0 ? 0 : side * 5.6;
    g.position.x = THREE.MathUtils.damp(g.position.x, targetX, 3, dt);
    g.position.y = THREE.MathUtils.damp(g.position.y, active < 0 ? 0 : 0.2, 3, dt);
    g.position.z = cam.position.z - 9;

    // Zoom: big in the hero, settling to a companion size per chapter, punching in on stage chapters.
    const heroZoom = 1 + sceneState.hero * 2.4;
    const base = active < 0 ? heroZoom : 0.75 + (active % 4) * 0.1;
    scale.current = THREE.MathUtils.damp(scale.current, base, 3, dt);
    g.scale.setScalar(scale.current);

    g.rotation.y += dt * 0.18;
    g.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.15;
    if (ring1.current) ring1.current.rotation.x += dt * 0.35;
    if (ring2.current) ring2.current.rotation.y -= dt * 0.28;

    target.set(sceneState.accent);
    color.lerp(target, Math.min(1, dt * 2.5));
    const dim = active < 0 ? 1 : 0.4;
    const mats: [THREE.Mesh | null, number][] = [
      [ico.current, 0.55],
      [ring1.current, 0.7],
      [ring2.current, 0.4],
    ];
    for (const [m, o] of mats) {
      if (!m) continue;
      const mat = m.material as THREE.MeshBasicMaterial;
      mat.color.copy(color);
      mat.opacity = THREE.MathUtils.damp(mat.opacity, o * dim, 3, dt);
    }
  });

  return (
    <group ref={group}>
      <mesh ref={ico}>
        <icosahedronGeometry args={[1.6, 1]} />
        <meshBasicMaterial wireframe transparent opacity={0.55} />
      </mesh>
      <mesh ref={ring1} rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[2.5, 0.012, 8, 120]} />
        <meshBasicMaterial transparent opacity={0.7} />
      </mesh>
      <mesh ref={ring2} rotation={[0, 0, Math.PI / 5]}>
        <torusGeometry args={[3.1, 0.01, 8, 120]} />
        <meshBasicMaterial transparent opacity={0.4} />
      </mesh>
    </group>
  );
}

/** Camera flies down the tunnel with scroll and drifts with the pointer. */
function Rig() {
  useFrame((state, dt) => {
    const cam = state.camera;
    const targetZ = 8 - sceneState.progress * (TUNNEL_LENGTH - 24);
    cam.position.z = THREE.MathUtils.damp(cam.position.z, targetZ, 4, dt);
    cam.position.x = THREE.MathUtils.damp(cam.position.x, state.pointer.x * 0.7, 2, dt);
    cam.position.y = THREE.MathUtils.damp(cam.position.y, state.pointer.y * 0.45, 2, dt);
    cam.lookAt(cam.position.x * 0.2, cam.position.y * 0.2, cam.position.z - 10);
  });
  return null;
}

class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function Scene3D() {
  return (
    <Boundary>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 8], fov: 55, near: 0.1, far: 120 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ position: 'absolute', inset: 0 }}
      >
        <fog attach="fog" args={['#060b18', 12, 46]} />
        <Rig />
        <Field />
        <Core />
      </Canvas>
    </Boundary>
  );
}
