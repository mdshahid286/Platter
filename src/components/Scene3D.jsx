import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import InteractivePlatter from './InteractivePlatter';
import FloatingIngredients3D from './FloatingIngredients3D';

export default function Scene3D({ scrollY }) {
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      zIndex: 0,
      pointerEvents: 'none',
      opacity: 1
    }}>
      <Canvas
        camera={{ position: [0, 0, 5.5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        {/* Bright ambient so everything is visible on cream bg */}
        <ambientLight intensity={1.8} color="#FFF8EC" />
        {/* Key champagne-gold light from top-right */}
        <directionalLight position={[6, 6, 4]} intensity={3.5} color="#D4A840" />
        {/* Warm fill from left */}
        <pointLight position={[-5, 2, 3]} intensity={2.0} color="#FFE4A0" />
        {/* Cool rim light for depth */}
        <pointLight position={[0, -4, -3]} intensity={1.0} color="#FFFFFF" />

        <Suspense fallback={null}>
          <InteractivePlatter scrollY={scrollY} />
          <FloatingIngredients3D scrollY={scrollY} />
        </Suspense>
      </Canvas>
    </div>
  );
}
