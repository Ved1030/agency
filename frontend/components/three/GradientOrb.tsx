'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, MeshTransmissionMaterial } from '@react-three/drei';
import * as THREE from 'three';

interface GradientOrbProps {
  mouse?: { x: number; y: number };
}

export default function GradientOrb({ mouse }: GradientOrbProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const groupRef = useRef<THREE.Group>(null);

  const particleCount = 2000;
  const positions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 2.5 + Math.random() * 1.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = radius * Math.cos(phi);
    }
    return pos;
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.1;
      groupRef.current.rotation.x = Math.sin(t * 0.05) * 0.1;
      if (mouse) {
        groupRef.current.rotation.x += (mouse.y * 0.3 - groupRef.current.rotation.x) * 0.01;
        groupRef.current.rotation.y += (mouse.x * 0.3 - groupRef.current.rotation.y) * 0.01;
      }
      groupRef.current.position.y = Math.sin(t * 0.3) * 0.2;
    }
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(t * 0.2) * 0.1;
      meshRef.current.rotation.z = Math.cos(t * 0.15) * 0.1;
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y = t * 0.02;
    }
  });

  return (
    <group ref={groupRef}>
      <Sphere ref={meshRef} args={[1, 64, 64]}>
        <MeshTransmissionMaterial
          backside
          samples={8}
          thickness={0.5}
          roughness={0.1}
          metalness={0.1}
          clearcoat={0.3}
          clearcoatRoughness={0.4}
          color="#3b82f6"
          attenuationColor="#6366f1"
          attenuationDistance={0.3}
          envMapIntensity={1}
        />
      </Sphere>
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particleCount}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.015}
          color="#818cf8"
          transparent
          opacity={0.6}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>
    </group>
  );
}
