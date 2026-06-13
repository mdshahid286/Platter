import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const ITEMS = [
  // Herb leaves — left side of canvas
  { type: 'leaf',   color: '#6B9B5E', emissive: '#3A6030', pos: [-2.8, 1.8, -0.8],  scale: [0.14, 0.42, 0.14], speed: 0.14, scrollSpeed: 0.4 },
  { type: 'leaf',   color: '#5C8A4E', emissive: '#2C5020', pos: [-3.5, -1.2, -1.5], scale: [0.10, 0.32, 0.10], speed: 0.19, scrollSpeed: 0.55 },
  // Gold flakes — scattered
  { type: 'flake',  color: '#E0B030', emissive: '#C09000', pos: [3.5, 2.4, -1.2],   scale: [0.18, 0.18, 0.06], speed: 0.21, scrollSpeed: 0.28 },
  { type: 'flake',  color: '#D4A020', emissive: '#B08000', pos: [-1.5, -3.2, -0.8], scale: [0.13, 0.13, 0.04], speed: 0.26, scrollSpeed: 0.48 },
  { type: 'flake',  color: '#F0C040', emissive: '#D09010', pos: [4.0, -0.8, -2.0],  scale: [0.11, 0.11, 0.04], speed: 0.17, scrollSpeed: 0.35 },
  // Glass bubbles — scattered for depth
  { type: 'bubble', color: '#D4A840', transmission: 0.75, pos: [-3.8, -2.8, -2.2], scale: [0.30, 0.30, 0.30], speed: 0.10, scrollSpeed: 0.60 },
  { type: 'bubble', color: '#FFFFFF', transmission: 0.90, pos: [4.2,  0.5,  -2.8], scale: [0.22, 0.22, 0.22], speed: 0.08, scrollSpeed: 0.32 },
  { type: 'bubble', color: '#F5E0A0', transmission: 0.65, pos: [0.8, -4.0, -1.5],  scale: [0.18, 0.18, 0.18], speed: 0.13, scrollSpeed: 0.70 },
  // Octahedron crystals
  { type: 'crystal', color: '#C8A84B', emissive: '#906010', pos: [-4.2,  0.5, -1.0], scale: [0.20, 0.20, 0.20], speed: 0.16, scrollSpeed: 0.42 },
  { type: 'crystal', color: '#E8C060', emissive: '#B08020', pos: [2.5, -3.5, -0.5],  scale: [0.15, 0.15, 0.15], speed: 0.23, scrollSpeed: 0.38 },
];

export default function FloatingIngredients3D({ scrollY }) {
  const groupRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPct = maxScroll > 0 ? scrollY / maxScroll : 0;

    if (!groupRef.current) return;
    groupRef.current.children.forEach((mesh, i) => {
      const item = ITEMS[i];
      const [bx, by, bz] = item.pos;
      const wave = Math.sin(time * item.speed + i * 0.8) * 0.25;

      mesh.position.x = bx + Math.cos(time * 0.09 + i * 0.6) * 0.18;
      mesh.position.y = by + wave + scrollPct * 9 * item.scrollSpeed;
      mesh.position.z = bz;

      // Slow tumble
      mesh.rotation.x += 0.004 + i * 0.001;
      mesh.rotation.y += 0.006 + i * 0.0008;
      mesh.rotation.z = Math.sin(time * 0.12 + i) * 0.5;
    });
  });

  return (
    <group ref={groupRef}>
      {ITEMS.map((item, i) => {
        switch (item.type) {
          case 'leaf':
            return (
              <mesh key={i} scale={item.scale} position={item.pos}>
                <capsuleGeometry args={[1, 2.2, 10, 18]} />
                <meshStandardMaterial
                  color={item.color}
                  emissive={item.emissive}
                  emissiveIntensity={0.25}
                  roughness={0.65}
                  metalness={0.05}
                />
              </mesh>
            );

          case 'flake':
            return (
              <mesh key={i} scale={item.scale} position={item.pos}>
                <boxGeometry args={[1, 1, 0.3]} />
                <meshStandardMaterial
                  color={item.color}
                  emissive={item.emissive}
                  emissiveIntensity={0.4}
                  metalness={0.95}
                  roughness={0.06}
                />
              </mesh>
            );

          case 'bubble':
            return (
              <mesh key={i} scale={item.scale} position={item.pos}>
                <sphereGeometry args={[1, 20, 20]} />
                <meshPhysicalMaterial
                  color={item.color}
                  roughness={0.05}
                  metalness={0.10}
                  transmission={item.transmission}
                  thickness={1.2}
                  clearcoat={1.0}
                  clearcoatRoughness={0.03}
                  envMapIntensity={2.0}
                />
              </mesh>
            );

          case 'crystal':
            return (
              <mesh key={i} scale={item.scale} position={item.pos}>
                <octahedronGeometry args={[1, 0]} />
                <meshStandardMaterial
                  color={item.color}
                  emissive={item.emissive}
                  emissiveIntensity={0.45}
                  metalness={0.92}
                  roughness={0.07}
                />
              </mesh>
            );

          default:
            return null;
        }
      })}
    </group>
  );
}
