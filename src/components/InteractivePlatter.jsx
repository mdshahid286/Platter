import React, { useRef, useState, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export default function InteractivePlatter({ scrollY }) {
  const platterRef  = useRef();
  const goldCoreRef = useRef();
  const ringsRef    = useRef();
  const particlesRef = useRef();
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  React.useEffect(() => {
    const handleMouseMove = (e) => {
      setMouse({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // 50 golden orbiting particles
  const positions = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 50; i++) {
      const angle  = (i / 50) * Math.PI * 2;
      const radius = 1.7 + Math.random() * 0.9;
      arr.push(new THREE.Vector3(
        Math.cos(angle) * radius,
        (Math.random() - 0.5) * 0.7,
        Math.sin(angle) * radius
      ));
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPct = maxScroll > 0 ? scrollY / maxScroll : 0;

    if (platterRef.current) {
      // Position to right side of canvas (x=1.8) and slightly up
      const targetX = 1.8 + scrollPct * 1.2;
      const targetY = 0.2 - scrollPct * 2.5;
      const targetScale = 1 - scrollPct * 0.35;

      platterRef.current.position.x = THREE.MathUtils.lerp(platterRef.current.position.x, targetX, 0.06);
      platterRef.current.position.y = THREE.MathUtils.lerp(platterRef.current.position.y, targetY, 0.06);
      platterRef.current.scale.setScalar(
        THREE.MathUtils.lerp(platterRef.current.scale.x, targetScale, 0.06)
      );

      // Continuous slow Y-rotation + subtle mouse tilt
      platterRef.current.rotation.y = time * 0.22;
      platterRef.current.rotation.x = THREE.MathUtils.lerp(
        platterRef.current.rotation.x,
        mouse.y * 0.3 + Math.sin(time * 0.4) * 0.08,
        0.04
      );
      platterRef.current.rotation.z = THREE.MathUtils.lerp(
        platterRef.current.rotation.z,
        mouse.x * 0.25,
        0.04
      );
    }

    // Pulsing gold core
    if (goldCoreRef.current) {
      goldCoreRef.current.rotation.y = -time * 0.5;
      goldCoreRef.current.rotation.x =  time * 0.3;
      const pulse = 1 + Math.sin(time * 2.2) * 0.07;
      goldCoreRef.current.scale.setScalar(pulse);
    }

    // Orbiting rings
    if (ringsRef.current) {
      ringsRef.current.rotation.x = time * 0.18;
      ringsRef.current.rotation.z = time * 0.12;
    }

    // Particles orbit
    if (particlesRef.current) {
      particlesRef.current.children.forEach((mesh, i) => {
        const speed  = 0.28 + (i % 4) * 0.09;
        const angle  = time * speed + i * 0.9;
        const radius = 1.55 + Math.sin(time * 0.25 + i) * 0.35;
        mesh.position.x = Math.cos(angle) * radius;
        mesh.position.z = Math.sin(angle) * radius;
        mesh.position.y = Math.sin(time * 0.7 + i) * 0.3;
        mesh.rotation.y += delta * 1.2;
      });
    }
  });

  return (
    <group ref={platterRef} position={[1.8, 0.2, 0]}>

      {/* ── Outer Torus Knot — deep gold glass ── */}
      <mesh castShadow>
        <torusKnotGeometry args={[0.95, 0.30, 140, 18, 2, 3]} />
        <meshPhysicalMaterial
          color="#C8A84B"
          roughness={0.04}
          metalness={0.55}
          transmission={0.45}
          thickness={1.8}
          clearcoat={1.0}
          clearcoatRoughness={0.04}
          reflectivity={1.0}
          envMapIntensity={3.0}
          emissive="#7A5C00"
          emissiveIntensity={0.12}
        />
      </mesh>

      {/* ── Decorative halo ring 1 ── */}
      <mesh>
        <torusGeometry args={[1.65, 0.025, 16, 120]} />
        <meshStandardMaterial
          color="#D4A820"
          metalness={1.0}
          roughness={0.05}
          emissive="#C09000"
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* ── Decorative halo ring 2 ── */}
      <mesh rotation={[Math.PI / 4, 0, 0]}>
        <torusGeometry args={[1.9, 0.015, 12, 100]} />
        <meshStandardMaterial
          color="#BCA356"
          metalness={0.9}
          roughness={0.08}
          emissive="#9C8030"
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* ── Inner rotating dodecahedron core ── */}
      <mesh ref={goldCoreRef}>
        <dodecahedronGeometry args={[0.40, 1]} />
        <meshStandardMaterial
          color="#F0C040"
          metalness={0.98}
          roughness={0.05}
          emissive="#E0A000"
          emissiveIntensity={0.55}
        />
      </mesh>

      {/* ── Orbiting gold dust particles ── */}
      <group ref={particlesRef}>
        {positions.map((pos, i) => (
          <mesh key={i} position={pos.toArray()}>
            <sphereGeometry args={[0.030 + (i % 4) * 0.012, 8, 8]} />
            <meshStandardMaterial
              color={i % 3 === 0 ? '#F0C040' : i % 3 === 1 ? '#D4A820' : '#FFF0A0'}
              metalness={0.95}
              roughness={0.08}
              emissive="#C09000"
              emissiveIntensity={0.35}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}
