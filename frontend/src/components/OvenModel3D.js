import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function OvenModel3D({ exploded }) {
  const groupRef = useRef();
  const plenumRef = useRef();
  const leftDoorRef = useRef();
  const rightDoorRef = useRef();
  const burnerTowerRef = useRef();
  
  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.002;
    }
  });

  const mainOvenWidth = 6;
  const mainOvenHeight = 4;
  const mainOvenDepth = 3;
  
  const explodeDistance = exploded ? 1.5 : 0;

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Main Oven Body */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[mainOvenWidth, mainOvenHeight, mainOvenDepth]} />
        <meshStandardMaterial 
          color="#4A4A4A" 
          metalness={0.8} 
          roughness={0.3}
        />
      </mesh>

      {/* Left Plenum Box with Honeycomb */}
      <group 
        ref={plenumRef} 
        position={[-mainOvenWidth/2 - 0.3 - explodeDistance, 0, 0]}
      >
        <mesh>
          <boxGeometry args={[0.5, mainOvenHeight, mainOvenDepth]} />
          <meshStandardMaterial 
            color="#808080" 
            metalness={0.7} 
            roughness={0.4}
          />
        </mesh>
        
        {/* Honeycomb Holes with Orange Glow */}
        {Array.from({ length: 40 }).map((_, i) => {
          const row = Math.floor(i / 8);
          const col = i % 8;
          const y = (row - 2.5) * 0.6;
          const z = (col - 3.5) * 0.35;
          
          return (
            <mesh key={i} position={[0.26, y, z]}>
              <cylinderGeometry args={[0.12, 0.12, 0.15, 16]} />
              <meshStandardMaterial 
                color="#FF6600"
                emissive="#FF6600"
                emissiveIntensity={0.8}
              />
            </mesh>
          );
        })}
      </group>

      {/* Right Plenum Box - Mirror */}
      <group position={[mainOvenWidth/2 + 0.3 + explodeDistance, 0, 0]}>
        <mesh>
          <boxGeometry args={[0.5, mainOvenHeight, mainOvenDepth]} />
          <meshStandardMaterial 
            color="#808080" 
            metalness={0.7} 
            roughness={0.4}
          />
        </mesh>
        
        {Array.from({ length: 40 }).map((_, i) => {
          const row = Math.floor(i / 8);
          const col = i % 8;
          const y = (row - 2.5) * 0.6;
          const z = (col - 3.5) * 0.35;
          
          return (
            <mesh key={i} position={[-0.26, y, z]}>
              <cylinderGeometry args={[0.12, 0.12, 0.15, 16]} />
              <meshStandardMaterial 
                color="#FF6600"
                emissive="#FF6600"
                emissiveIntensity={0.8}
              />
            </mesh>
          );
        })}
      </group>

      {/* Front Door Left */}
      <mesh 
        ref={leftDoorRef}
        position={[0, 0, mainOvenDepth/2 + 0.05 + explodeDistance]}
      >
        <boxGeometry args={[mainOvenWidth/2 - 0.1, mainOvenHeight - 0.2, 0.1]} />
        <meshStandardMaterial 
          color="#FF6600" 
          metalness={0.9} 
          roughness={0.2}
        />
      </mesh>

      {/* Front Door Right */}
      <mesh 
        ref={rightDoorRef}
        position={[0, 0, mainOvenDepth/2 + 0.05 + explodeDistance]}
      >
        <boxGeometry args={[mainOvenWidth/2 - 0.1, mainOvenHeight - 0.2, 0.1]} />
        <meshStandardMaterial 
          color="#FF6600" 
          metalness={0.9} 
          roughness={0.2}
        />
      </mesh>

      {/* Top Burner Tower */}
      <group 
        ref={burnerTowerRef}
        position={[0, mainOvenHeight/2 + 0.8 + explodeDistance, 0]}
      >
        {/* Vent Tower */}
        <mesh position={[0, -0.3, 0]}>
          <boxGeometry args={[1.2, 1.5, 1.2]} />
          <meshStandardMaterial 
            color="#606060" 
            metalness={0.7} 
            roughness={0.4}
          />
        </mesh>
        
        {/* Filter on Top */}
        <mesh position={[0, 0.5, 0]}>
          <boxGeometry args={[1.3, 0.1, 1.3]} />
          <meshStandardMaterial 
            color="#303030" 
            metalness={0.5} 
            roughness={0.7}
          />
        </mesh>
        
        {/* Burner Box (Orange Glow) */}
        <mesh position={[0, -0.8, 0]}>
          <boxGeometry args={[0.8, 0.6, 0.8]} />
          <meshStandardMaterial 
            color="#FF6600"
            emissive="#FF6600"
            emissiveIntensity={0.6}
          />
        </mesh>
      </group>

      {/* Industrial Floor */}
      <mesh position={[0, -mainOvenHeight/2 - 0.2, 0]}>
        <boxGeometry args={[mainOvenWidth + 2, 0.2, mainOvenDepth]} />
        <meshStandardMaterial 
          color="#2A2A2A" 
          metalness={0.9} 
          roughness={0.3}
        />
      </mesh>
      
      {/* Ambient Orange Point Lights */}
      <pointLight 
        position={[-mainOvenWidth/2 - 0.3, 0, 0]} 
        color="#FF6600" 
        intensity={2} 
        distance={5}
      />
      <pointLight 
        position={[mainOvenWidth/2 + 0.3, 0, 0]} 
        color="#FF6600" 
        intensity={2} 
        distance={5}
      />
      <pointLight 
        position={[0, mainOvenHeight/2 + 0.8, 0]} 
        color="#FF6600" 
        intensity={1.5} 
        distance={4}
      />
    </group>
  );
}

export default OvenModel3D;