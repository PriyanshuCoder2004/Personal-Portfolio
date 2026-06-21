import React, { useRef, useState, Suspense, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Points, PointMaterial } from '@react-three/drei';

function FloatingShape() {
  const meshRef = useRef();
  const [deviceType, setDeviceType] = useState(() => {
    if (typeof window === 'undefined') return 'desktop';
    const w = window.innerWidth;
    if (w < 768) return 'mobile';
    if (w < 1024) return 'tablet';
    return 'desktop';
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleResize = () => {
      const w = window.innerWidth;
      if (w < 768) {
        setDeviceType('mobile');
      } else if (w < 1024) {
        setDeviceType('tablet');
      } else {
        setDeviceType('desktop');
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    // Rotate the shape slowly
    meshRef.current.rotation.x = time * 0.12;
    meshRef.current.rotation.y = time * 0.18;
    
    // Wave hovering animation
    const hoverY = Math.sin(time * 0.8) * 0.12;
    
    // Position shape based on device to prevent content overlap
    if (deviceType === 'desktop') {
      meshRef.current.position.x = 1.15;
      meshRef.current.position.y = hoverY;
    } else if (deviceType === 'tablet') {
      meshRef.current.position.x = 0;
      meshRef.current.position.y = 0.5 + hoverY;
    } else {
      meshRef.current.position.x = 0;
      meshRef.current.position.y = 0.75 + hoverY;
    }
  });

  // Responsive scale parameters
  const outerScale = deviceType === 'desktop' ? 1.25 : deviceType === 'tablet' ? 1.05 : 0.85;
  const innerScale = deviceType === 'desktop' ? 0.65 : deviceType === 'tablet' ? 0.55 : 0.45;

  return (
    <group ref={meshRef}>
      {/* Outer distorted wireframe sphere */}
      <mesh scale={outerScale}>
        <sphereGeometry args={[1, 64, 64]} />
        <MeshDistortMaterial
          color="#a100ff"
          attach="material"
          distort={0.4}
          speed={1.8}
          roughness={0.2}
          metalness={0.9}
          wireframe
        />
      </mesh>
      
      {/* Inner glowing core sphere */}
      <mesh scale={innerScale}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial
          color="#00f2fe"
          emissive="#00f2fe"
          emissiveIntensity={0.6}
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>
    </group>
  );
}

function StarBackground() {
  const pointsRef = useRef();

  // Generate 800 stars mathematically
  const [positions] = useState(() => {
    const arr = new Float32Array(800 * 3);
    for (let i = 0; i < 800 * 3; i += 3) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      // Create random distribution within a shell of radius 1.5 to 3.5
      const r = Math.cbrt(Math.random()) * 2.0 + 1.5;
      arr[i] = r * Math.sin(phi) * Math.cos(theta);
      arr[i + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i + 2] = r * Math.cos(phi);
    }
    return arr;
  });

  useFrame((state, delta) => {
    pointsRef.current.rotation.x += delta * 0.015;
    pointsRef.current.rotation.y += delta * 0.02;
  });

  return (
    <Points ref={pointsRef} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#00f2fe"
        size={0.007}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.5}
      />
    </Points>
  );
}

export default function Canvas3D() {
  return (
    <div className="absolute inset-0 -z-10 h-full w-full overflow-hidden">
      <Canvas camera={{ position: [0, 0, 3.2], fov: 75 }}>
        <ambientLight intensity={0.35} />
        <directionalLight position={[5, 5, 5]} intensity={1.5} />
        <pointLight position={[-10, 10, -5]} intensity={1} color="#00f2fe" />
        <pointLight position={[5, -5, 10]} intensity={1.5} color="#a100ff" />
        <Suspense fallback={null}>
          <FloatingShape />
          <StarBackground />
        </Suspense>
      </Canvas>
    </div>
  );
}
