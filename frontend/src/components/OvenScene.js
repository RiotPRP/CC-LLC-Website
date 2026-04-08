import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import * as THREE from 'three';

function OvenScene() {
  const [exploded, setExploded] = useState(false);
  const canvasRef = useRef(null);
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const cameraRef = useRef(null);
  const ovenPartsRef = useRef({});

  useEffect(() => {
    if (!canvasRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xC8C8C8); // Brushed steel background
    sceneRef.current = scene;

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      50,
      canvasRef.current.clientWidth / canvasRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.set(8, 4, 8);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ 
      canvas: canvasRef.current,
      antialias: true 
    });
    renderer.setSize(canvasRef.current.clientWidth, canvasRef.current.clientHeight);
    renderer.shadowMap.enabled = true;
    rendererRef.current = renderer;

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    scene.add(ambientLight);

    const directionalLight1 = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight1.position.set(10, 10, 5);
    directionalLight1.castShadow = true;
    scene.add(directionalLight1);

    const directionalLight2 = new THREE.DirectionalLight(0xffffff, 0.5);
    directionalLight2.position.set(-10, 5, -5);
    scene.add(directionalLight2);

    // Create Oven
    createOven(scene);

    // Animation loop
    let animationId;
    const animate = () => {
      animationId = requestAnimationFrame(animate);
      
      // Rotate scene slowly
      if (sceneRef.current.children.length > 0) {
        sceneRef.current.rotation.y += 0.002;
      }
      
      renderer.render(scene, camera);
    };
    animate();

    // Handle resize
    const handleResize = () => {
      if (!canvasRef.current) return;
      camera.aspect = canvasRef.current.clientWidth / canvasRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(canvasRef.current.clientWidth, canvasRef.current.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
      renderer.dispose();
    };
  }, []);

  // Handle exploded view animation
  useEffect(() => {
    if (!ovenPartsRef.current || Object.keys(ovenPartsRef.current).length === 0) return;

    const parts = ovenPartsRef.current;
    const duration = 1000; // Animation duration in ms
    const startTime = Date.now();
    
    const animateExplode = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function (ease-in-out)
      const eased = progress < 0.5
        ? 2 * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 2) / 2;
      
      const explodeDistance = exploded ? 1.5 * eased : 1.5 * (1 - eased);
      
      // Animate left plenum
      if (parts.leftPlenum) {
        parts.leftPlenum.position.x = -3.3 - explodeDistance;
      }
      
      // Animate right plenum
      if (parts.rightPlenum) {
        parts.rightPlenum.position.x = 3.3 + explodeDistance;
      }
      
      // Animate front door
      if (parts.frontDoor) {
        parts.frontDoor.position.z = 1.55 + explodeDistance;
      }
      
      // Animate burner tower (move up)
      if (parts.tower) {
        parts.tower.position.y = 3.1 + explodeDistance;
      }
      
      // Animate burner box
      if (parts.burner) {
        parts.burner.position.y = 2.3 + explodeDistance * 0.5;
      }
      
      if (progress < 1) {
        requestAnimationFrame(animateExplode);
      }
    };
    
    animateExplode();
  }, [exploded]);

  const createOven = (scene) => {
    const group = new THREE.Group();
    ovenPartsRef.current = {}; // Store references for exploded view

    // Main oven body
    const mainGeometry = new THREE.BoxGeometry(6, 4, 3);
    const mainMaterial = new THREE.MeshStandardMaterial({
      color: 0x4A4A4A,
      metalness: 0.8,
      roughness: 0.3
    });
    const mainBody = new THREE.Mesh(mainGeometry, mainMaterial);
    ovenPartsRef.current.mainBody = mainBody;
    group.add(mainBody);

    // Left Plenum with honeycomb glow
    const plenumGeometry = new THREE.BoxGeometry(0.5, 4, 3);
    const plenumMaterial = new THREE.MeshStandardMaterial({
      color: 0x808080,
      metalness: 0.7,
      roughness: 0.4
    });
    const leftPlenum = new THREE.Mesh(plenumGeometry, plenumMaterial);
    leftPlenum.userData.basePosition = { x: -3.3, y: 0, z: 0 };
    leftPlenum.position.set(-3.3, 0, 0);
    ovenPartsRef.current.leftPlenum = leftPlenum;
    group.add(leftPlenum);

    // Right Plenum
    const rightPlenum = new THREE.Mesh(plenumGeometry, plenumMaterial);
    rightPlenum.userData.basePosition = { x: 3.3, y: 0, z: 0 };
    rightPlenum.position.set(3.3, 0, 0);
    ovenPartsRef.current.rightPlenum = rightPlenum;
    group.add(rightPlenum);

    // Orange honeycomb cylinders (left side)
    const cylinderGeometry = new THREE.CylinderGeometry(0.12, 0.12, 0.15, 16);
    const orangeMaterial = new THREE.MeshStandardMaterial({
      color: 0xFF6600,
      emissive: 0xFF6600,
      emissiveIntensity: 0.8
    });

    const leftCylinders = new THREE.Group();
    for (let i = 0; i < 40; i++) {
      const row = Math.floor(i / 8);
      const col = i % 8;
      const y = (row - 2.5) * 0.6;
      const z = (col - 3.5) * 0.35;
      
      const cylinder = new THREE.Mesh(cylinderGeometry, orangeMaterial);
      cylinder.position.set(-3.04, y, z);
      cylinder.rotation.z = Math.PI / 2;
      leftCylinders.add(cylinder);
    }
    leftPlenum.add(leftCylinders);

    const rightCylinders = new THREE.Group();
    for (let i = 0; i < 40; i++) {
      const row = Math.floor(i / 8);
      const col = i % 8;
      const y = (row - 2.5) * 0.6;
      const z = (col - 3.5) * 0.35;
      
      const cylinderRight = new THREE.Mesh(cylinderGeometry, orangeMaterial);
      cylinderRight.position.set(3.04, y, z);
      cylinderRight.rotation.z = Math.PI / 2;
      rightCylinders.add(cylinderRight);
    }
    rightPlenum.add(rightCylinders);

    // Front doors
    const doorGeometry = new THREE.BoxGeometry(5.8, 3.8, 0.1);
    const doorMaterial = new THREE.MeshStandardMaterial({
      color: 0xFF6600,
      metalness: 0.9,
      roughness: 0.2
    });
    const frontDoor = new THREE.Mesh(doorGeometry, doorMaterial);
    frontDoor.userData.basePosition = { x: 0, y: 0, z: 1.55 };
    frontDoor.position.set(0, 0, 1.55);
    ovenPartsRef.current.frontDoor = frontDoor;
    group.add(frontDoor);

    // Burner tower
    const towerGeometry = new THREE.BoxGeometry(1.2, 1.5, 1.2);
    const towerMaterial = new THREE.MeshStandardMaterial({
      color: 0x606060,
      metalness: 0.7,
      roughness: 0.4
    });
    const tower = new THREE.Mesh(towerGeometry, towerMaterial);
    tower.userData.basePosition = { x: 0, y: 3.1, z: 0 };
    tower.position.set(0, 3.1, 0);
    ovenPartsRef.current.tower = tower;
    group.add(tower);

    // Burner box (orange glow)
    const burnerGeometry = new THREE.BoxGeometry(0.8, 0.6, 0.8);
    const burnerMaterial = new THREE.MeshStandardMaterial({
      color: 0xFF6600,
      emissive: 0xFF6600,
      emissiveIntensity: 0.6
    });
    const burner = new THREE.Mesh(burnerGeometry, burnerMaterial);
    burner.userData.basePosition = { x: 0, y: 2.3, z: 0 };
    burner.position.set(0, 2.3, 0);
    ovenPartsRef.current.burner = burner;
    group.add(burner);

    // Industrial floor
    const floorGeometry = new THREE.BoxGeometry(8, 0.2, 3);
    const floorMaterial = new THREE.MeshStandardMaterial({
      color: 0x2A2A2A,
      metalness: 0.9,
      roughness: 0.3
    });
    const floor = new THREE.Mesh(floorGeometry, floorMaterial);
    floor.position.set(0, -2.2, 0);
    ovenPartsRef.current.floor = floor;
    group.add(floor);

    // Add orange point lights
    const pointLight1 = new THREE.PointLight(0xFF6600, 2, 5);
    pointLight1.position.set(-3.3, 0, 0);
    leftPlenum.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xFF6600, 2, 5);
    pointLight2.position.set(3.3, 0, 0);
    rightPlenum.add(pointLight2);

    const pointLight3 = new THREE.PointLight(0xFF6600, 1.5, 4);
    pointLight3.position.set(0, 2.8, 0);
    tower.add(pointLight3);

    scene.add(group);
  };

  return (
    <div className="relative w-full h-screen">
      <canvas ref={canvasRef} className="w-full h-full" />
      
      {/* Exploded View Toggle Button */}
      <motion.button
        data-testid="exploded-view-toggle"
        onClick={() => setExploded(!exploded)}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 btn-outline-orange z-10"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {exploded ? 'Normal View' : 'Exploded View'}
      </motion.button>
      
      {/* 3D Controls Info */}
      <div className="absolute top-8 left-8 text-sm font-mono font-semibold" style={{ color: "#000000" }} data-testid="3d-controls-info">
        <p>Interactive 3D Model</p>
        <p>Auto-rotating view</p>
      </div>
    </div>
  );
}

export default OvenScene;